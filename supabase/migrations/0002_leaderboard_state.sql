-- SKDPrep — migrasi 0002: leaderboard opt-in + sinkronisasi state pengguna
-- Cara pakai: jalankan SETELAH 0001_init.sql (SQL Editor Supabase / supabase db push).
-- Aman dijalankan ulang (idempotent-ish): kolom/tabel/index memakai IF NOT EXISTS,
-- policy & trigger di-drop dulu sebelum dibuat ulang.
--
-- PRIVASI (opt-in, default privat):
--   * profiles.is_public default FALSE — pengguna TIDAK muncul di leaderboard
--     sampai ia sendiri mengaktifkannya di pengaturan.
--   * Leaderboard hanya menampilkan nickname + skor terbaik + jumlah percobaan.
--     Email, nama asli, detail jawaban, dan riwayat lengkap TIDAK pernah
--     terekspos — fungsi leaderboard() di bawah adalah satu-satunya jalur
--     baca lintas-pengguna, dan ia hanya mengembalikan agregat tersebut.
--   * Semua tabel tetap RLS own-row: pengguna hanya bisa membaca/menulis
--     baris miliknya sendiri dengan anon/authenticated key dari browser.

-- ------------------------------------------------- profiles: opt-in publik
alter table public.profiles
  add column if not exists is_public boolean not null default false;

alter table public.profiles
  add column if not exists nickname text;

-- Nickname unik (case-insensitive) hanya untuk yang mengisinya.
create unique index if not exists profiles_nickname_unique_idx
  on public.profiles (lower(nickname))
  where nickname is not null;

-- Nickname: 3-24 karakter, huruf/angka/underscore/titik/strip saja.
-- (DO block supaya constraint tidak error saat migrasi dijalankan ulang.)
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'profiles_nickname_format'
  ) then
    alter table public.profiles
      add constraint profiles_nickname_format
      check (nickname is null or nickname ~ '^[A-Za-z0-9_.-]{3,24}$');
  end if;
end $$;

comment on column public.profiles.is_public is
  'Opt-in leaderboard. Default false = privat, tidak tampil di peringkat.';
comment on column public.profiles.nickname is
  'Nama tampil di leaderboard (unik). Bukan nama asli/email.';

-- ------------------------------------------------------ attempts: mode ujian
-- Mode: full110 (Paket 1), paket2, paket3, mini, acak, drill.
-- Nullable: baris lama dari sebelum migrasi ini tidak punya mode.
alter table public.attempts
  add column if not exists mode text;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'attempts_mode_check'
  ) then
    alter table public.attempts
      add constraint attempts_mode_check
      check (mode is null or mode in
        ('full110', 'paket2', 'paket3', 'mini', 'acak', 'drill'));
  end if;
end $$;

-- Untuk query leaderboard per mode (skor tertinggi dulu).
create index if not exists attempts_mode_score_idx
  on public.attempts (mode, total_score desc);

-- Untuk skor terbaik per pengguna per mode.
create index if not exists attempts_user_mode_score_idx
  on public.attempts (user_id, mode, total_score desc);

-- ------------------------------------------------------------- user_state
-- State ringan per pengguna yang sebelumnya hanya di localStorage, supaya
-- bisa sinkron antar-perangkat: streak harian, buku soal salah, pengaturan
-- (tema, formasi, dll). Bentuk JSON mengikuti struktur lokal aplikasi;
-- server tidak memvalidasi isinya selain harus objek JSON.
create table if not exists public.user_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  streak jsonb not null default '{}'::jsonb,
  wrongbook jsonb not null default '{}'::jsonb,
  settings jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_state enable row level security;

drop policy if exists "user_state: baca milik sendiri" on public.user_state;
create policy "user_state: baca milik sendiri"
  on public.user_state for select using (auth.uid() = user_id);

drop policy if exists "user_state: buat milik sendiri" on public.user_state;
create policy "user_state: buat milik sendiri"
  on public.user_state for insert with check (auth.uid() = user_id);

drop policy if exists "user_state: ubah milik sendiri" on public.user_state;
create policy "user_state: ubah milik sendiri"
  on public.user_state for update
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "user_state: hapus milik sendiri" on public.user_state;
create policy "user_state: hapus milik sendiri"
  on public.user_state for delete using (auth.uid() = user_id);

-- updated_at otomatis (memakai fungsi dari 0001).
drop trigger if exists user_state_set_updated_at on public.user_state;
create trigger user_state_set_updated_at
  before update on public.user_state
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------- leaderboard
-- Satu-satunya jalur baca lintas-pengguna. SECURITY DEFINER supaya bisa
-- mengagregasi attempts semua pengguna publik melewati RLS, TETAPI hanya
-- mengembalikan nickname + skor terbaik + jumlah percobaan + waktu terakhir.
-- Hanya profil is_public = true DAN punya nickname yang tampil.
-- Skor terbaik per pengguna pada mode tersebut; seri diurutkan dari yang
-- lebih dulu mencapainya.
create or replace function public.leaderboard(p_mode text, p_limit int default 50)
returns table (
  nickname text,
  best_score int,
  attempts_count bigint,
  last_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select
    p.nickname,
    max(a.total_score) as best_score,
    count(*) as attempts_count,
    max(a.created_at) as last_at
  from public.attempts a
  join public.profiles p on p.id = a.user_id
  where a.mode = p_mode
    and p.is_public = true
    and p.nickname is not null
  group by p.id, p.nickname
  order by best_score desc, last_at asc
  limit least(greatest(coalesce(p_limit, 50), 1), 100);
$$;

comment on function public.leaderboard(text, int) is
  'Peringkat opt-in per mode: hanya nickname + skor terbaik pengguna publik.';

-- Persentil: berapa persen pengguna publik (pada mode tsb) yang skor
-- terbaiknya di bawah p_score. NULL bila belum ada pengguna publik.
create or replace function public.score_percentile(p_mode text, p_score int)
returns numeric
language sql
stable
security definer
set search_path = public
as $$
  with best as (
    select a.user_id, max(a.total_score) as best_score
    from public.attempts a
    join public.profiles p on p.id = a.user_id
    where a.mode = p_mode
      and p.is_public = true
      and p.nickname is not null
    group by a.user_id
  )
  select case
    when count(*) = 0 then null
    else round(100.0 * count(*) filter (where best_score < p_score) / count(*), 1)
  end
  from best;
$$;

comment on function public.score_percentile(text, int) is
  'Persentil skor vs pengguna publik pada mode yang sama (agregat saja).';

-- Akses: cabut dari PUBLIC, beri eksplisit ke anon (pengunjung tanpa login
-- boleh melihat peringkat) dan authenticated.
revoke execute on function public.leaderboard(text, int) from public;
grant execute on function public.leaderboard(text, int) to anon, authenticated;

revoke execute on function public.score_percentile(text, int) from public;
grant execute on function public.score_percentile(text, int) to anon, authenticated;
