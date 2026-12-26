-- SKDPrep — skema awal Supabase (Postgres)
-- Cara pakai: buat proyek di supabase.com (region Singapore), buka
-- SQL Editor, paste seluruh file ini, Run. Atau via CLI: supabase db push.
--
-- Prinsip: soal & materi tetap di kode (src/data). Database hanya untuk
-- data per-pengguna: profil, riwayat ujian, bookmark. Semua tabel memakai
-- Row Level Security — pengguna hanya bisa mengakses baris miliknya sendiri,
-- karena anon key memang terekspos di browser (itu normal & aman dengan RLS).

-- ---------------------------------------------------------------- profiles
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  formasi_id text not null default 'umum',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- attempts
-- Satu baris per ujian selesai. `details` JSONB ramping per soal:
-- { question_id, category, subtopic, userAns, isFlagged, timeSpentSec,
--   earned, isPerfect } — BUKAN objek soal utuh, supaya hemat dan
-- diagnostik lama tetap valid setelah soal diedit.
-- `client_id` = id lokal lama (Date.now()) untuk deduplikasi migrasi
-- localStorage -> cloud: menjalankan migrasi dua kali tidak menggandakan data.
create table public.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  client_id bigint not null,
  title text not null,
  formasi_id text not null default 'umum',
  total_score int not null,
  total_max int not null,
  total_time_sec int not null default 0,
  details jsonb not null default '[]'::jsonb,
  bank_version int not null default 1,
  created_at timestamptz not null default now(),
  unique (user_id, client_id)
);

create index attempts_user_created_idx
  on public.attempts (user_id, created_at desc);

-- --------------------------------------------------------------- bookmarks
create table public.bookmarks (
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

-- ------------------------------------------------------ Row Level Security
alter table public.profiles enable row level security;
alter table public.attempts enable row level security;
alter table public.bookmarks enable row level security;

create policy "profiles: baca milik sendiri"
  on public.profiles for select using (auth.uid() = id);
create policy "profiles: buat milik sendiri"
  on public.profiles for insert with check (auth.uid() = id);
create policy "profiles: ubah milik sendiri"
  on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "attempts: baca milik sendiri"
  on public.attempts for select using (auth.uid() = user_id);
create policy "attempts: buat milik sendiri"
  on public.attempts for insert with check (auth.uid() = user_id);
create policy "attempts: hapus milik sendiri"
  on public.attempts for delete using (auth.uid() = user_id);

create policy "bookmarks: baca milik sendiri"
  on public.bookmarks for select using (auth.uid() = user_id);
create policy "bookmarks: buat milik sendiri"
  on public.bookmarks for insert with check (auth.uid() = user_id);
create policy "bookmarks: hapus milik sendiri"
  on public.bookmarks for delete using (auth.uid() = user_id);

-- ------------------------------------------- profil otomatis saat daftar
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ------------------------------------------------------------- updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();
