import { useEffect, useState } from 'react';
import { Crown, Loader2, LogIn, Trophy } from 'lucide-react';
import { fetchLeaderboardResult, getPublicProfile, setPublicProfile } from '../lib/sync';
import type { AppUser, ThemeTokens } from '../types';

interface LeaderboardRow {
  nickname: string;
  best_score: number;
  attempts_count: number;
  last_at: string;
}

type PaketMode = 'full110' | 'paket2' | 'paket3' | 'paket4' | 'paket5';

const TABS: { mode: PaketMode; label: string }[] = [
  { mode: 'full110', label: 'Paket 1' },
  { mode: 'paket2', label: 'Paket 2' },
  { mode: 'paket3', label: 'Paket 3' },
  { mode: 'paket4', label: 'Paket 4' },
  { mode: 'paket5', label: 'Paket 5' },
];

type Status = 'loading' | 'ready' | 'empty' | 'unconfigured' | 'error';

// Sama dengan constraint DB profiles_nickname_format.
const NICKNAME_RE = /^[A-Za-z0-9_.-]{3,24}$/;

export default function Leaderboard({
  c,
  darkMode = false,
  user = null,
  onLogin,
}: {
  c: ThemeTokens;
  darkMode?: boolean;
  user?: AppUser | null;
  onLogin?: () => void;
}) {
  const [mode, setMode] = useState<PaketMode>('full110');
  const [rows, setRows] = useState<LeaderboardRow[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [reloadKey, setReloadKey] = useState(0);

  // Profil publik (opt-in leaderboard) — hanya untuk akun Supabase.
  const isCloudUser = user?.mode === 'supabase';
  const [nickname, setNickname] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  const [savedProfile, setSavedProfile] = useState<{ nickname: string; isPublic: boolean } | null>(
    null,
  );
  const [profileLoading, setProfileLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; message: string } | null>(
    null,
  );

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    (async () => {
      const result = await fetchLeaderboardResult(mode, 20);
      if (cancelled) return;
      if (result.status !== 'ok') {
        setStatus(result.status);
        setRows([]);
        return;
      }
      const clean = result.entries
        .filter(
          (r): r is LeaderboardRow =>
            !!r && typeof r.best_score === 'number' && typeof r.nickname === 'string',
        )
        .sort((a, b) => b.best_score - a.best_score);
      setRows(clean);
      setStatus(clean.length ? 'ready' : 'empty');
    })();
    return () => {
      cancelled = true;
    };
  }, [mode, reloadKey]);

  const cloudUserId = isCloudUser && user ? user.id : null;

  useEffect(() => {
    if (!cloudUserId) {
      setSavedProfile(null);
      setNickname('');
      setIsPublic(false);
      return;
    }
    let cancelled = false;
    setProfileLoading(true);
    (async () => {
      const profile = await getPublicProfile(cloudUserId);
      if (cancelled) return;
      const loaded = {
        nickname: profile?.nickname ?? '',
        isPublic: profile?.isPublic ?? false,
      };
      setNickname(loaded.nickname);
      setIsPublic(loaded.isPublic);
      setSavedProfile(loaded);
      setProfileLoading(false);
      if (!profile) {
        setFeedback({
          kind: 'error',
          message: 'Profil papan peringkat belum bisa dimuat. Kamu tetap bisa mengisi dan menyimpan.',
        });
      }
    })();
    return () => {
      cancelled = true;
    };
    // Bergantung pada id saja: objek user bisa dibuat ulang oleh App dan
    // tidak boleh mengosongkan isian nickname yang sedang diketik.
  }, [cloudUserId]);

  const handleSaveProfile = async () => {
    if (!isCloudUser || !user || saving) return;
    const cleanNickname = nickname.trim();
    if (isPublic && !cleanNickname) {
      setFeedback({
        kind: 'error',
        message: 'Isi nickname dulu sebelum tampil di papan peringkat.',
      });
      return;
    }
    if (cleanNickname && !NICKNAME_RE.test(cleanNickname)) {
      setFeedback({
        kind: 'error',
        message: 'Nickname harus 3–24 karakter: huruf, angka, titik, strip, atau underscore.',
      });
      return;
    }
    setSaving(true);
    setFeedback(null);
    const result = await setPublicProfile(user.id, cleanNickname, isPublic);
    setSaving(false);
    if (result.error) {
      setFeedback({ kind: 'error', message: result.error });
      return;
    }
    setNickname(cleanNickname);
    setSavedProfile({ nickname: cleanNickname, isPublic });
    setFeedback({
      kind: 'success',
      message: isPublic
        ? `Tersimpan. Kamu tampil di papan peringkat sebagai ${cleanNickname}.`
        : 'Tersimpan. Kamu tidak tampil di papan peringkat.',
    });
    // Muat ulang peringkat agar perubahan opt-in langsung terlihat.
    setReloadKey((k) => k + 1);
  };

  const accent = darkMode ? 'text-[#34D399]' : 'text-[#14533C]';
  const accentBg = darkMode ? 'bg-[#34D399]/15' : 'bg-[#14533C]/10';

  return (
    <section
      className={`border rounded-lg p-5 ${c.surface} ${c.border}`}
      aria-label="Papan peringkat"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3 mb-4 border-[#E4E4E0] dark:border-[#2A2A27]">
        <h2 className="font-bold text-base inline-flex items-center gap-2">
          <Trophy className={`w-4 h-4 ${accent}`} /> Papan Peringkat
        </h2>
        <div className="flex flex-wrap gap-1" role="tablist" aria-label="Pilih paket">
          {TABS.map((t) => (
            <button
              key={t.mode}
              role="tab"
              aria-selected={mode === t.mode}
              onClick={() => setMode(t.mode)}
              className={`min-h-10 px-3.5 rounded-md text-sm font-medium transition-colors ${
                mode === t.mode ? c.activeTab : c.inactiveTab
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {status === 'loading' && (
        <div className={`flex items-center gap-2 py-8 justify-center text-sm ${c.muted}`}>
          <Loader2 className="w-4 h-4 animate-spin" /> Memuat peringkat…
        </div>
      )}

      {status === 'unconfigured' && (
        <p className={`py-6 text-center text-sm ${c.muted}`}>
          Ranking aktif setelah database terhubung.
        </p>
      )}

      {status === 'error' && (
        <div className="py-6 text-center">
          <p className={`text-sm ${c.muted}`}>Gagal memuat peringkat. Periksa koneksimu.</p>
          <button
            onClick={() => setReloadKey((k) => k + 1)}
            className={`mt-3 min-h-10 px-4 rounded-md text-sm font-medium ${c.inactiveTab}`}
          >
            Coba Lagi
          </button>
        </div>
      )}

      {status === 'empty' && (
        <p className={`py-6 text-center text-sm ${c.muted}`}>
          Belum ada skor tercatat untuk paket ini. Jadilah yang pertama.
        </p>
      )}

      {status === 'ready' && (
        <ol className="divide-y divide-[#E4E4E0] dark:divide-[#2A2A27]">
          {rows.map((row, i) => {
            const top = i < 3;
            const isMe =
              !!savedProfile?.isPublic &&
              !!savedProfile.nickname &&
              row.nickname.toLowerCase() === savedProfile.nickname.toLowerCase();
            return (
              <li
                key={`${row.nickname}-${i}`}
                className={`flex items-center gap-3 py-2.5 px-2 rounded-md ${top || isMe ? accentBg : ''}`}
              >
                <span
                  className={`w-8 shrink-0 text-center font-bold tabular-nums ${
                    top ? accent : c.muted
                  }`}
                >
                  {i === 0 ? <Crown className="w-4 h-4 mx-auto" aria-label="Peringkat 1" /> : i + 1}
                </span>
                <span
                  className={`flex-1 min-w-0 truncate text-sm ${top ? 'font-bold' : 'font-medium'}`}
                >
                  {row.nickname || 'Anonim'}
                  {isMe && <span className={`ml-1.5 text-xs font-normal ${accent}`}>(kamu)</span>}
                </span>
                <span className={`hidden sm:block text-xs tabular-nums ${c.muted}`}>
                  {row.attempts_count}× percobaan
                </span>
                <span className={`font-bold tabular-nums ${top ? accent : ''}`}>
                  {row.best_score}
                  <span className={`text-xs font-normal ${c.muted}`}>/550</span>
                </span>
              </li>
            );
          })}
        </ol>
      )}

      <div className="mt-4 border-t pt-4 border-[#E4E4E0] dark:border-[#2A2A27]">
        {!isCloudUser ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className={`text-sm ${c.muted}`}>
              Masuk akun agar skormu tercatat dan bisa tampil di papan peringkat.
            </p>
            {onLogin && (
              <button
                onClick={onLogin}
                className={`min-h-10 px-4 rounded-md text-sm font-semibold inline-flex items-center gap-2 ${c.primaryBtn}`}
              >
                <LogIn className="w-4 h-4" /> Masuk / Daftar
              </button>
            )}
          </div>
        ) : (
          <div>
            <p className="text-sm font-semibold">Tampil di Papan Peringkat</p>
            <p className={`mt-1 text-xs ${c.muted}`}>
              Hanya nickname dan skor terbaikmu yang ditampilkan. Email dan nama asli tidak
              pernah ditampilkan.
            </p>
            <div className="mt-3 flex flex-wrap items-end gap-3">
              <label className="block">
                <span className={`block text-xs font-medium mb-1.5 ${c.muted}`}>Nickname</span>
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="mis. pejuang_skd"
                  maxLength={24}
                  autoComplete="off"
                  disabled={profileLoading || saving}
                  aria-invalid={!!nickname.trim() && !NICKNAME_RE.test(nickname.trim())}
                  className={`min-h-10 w-56 rounded-md border bg-transparent px-3 text-sm outline-none focus:ring-2 ${
                    darkMode ? 'focus:ring-[#34D399]/50' : 'focus:ring-[#14533C]/40'
                  } ${c.border}`}
                />
              </label>
              <label className="flex min-h-10 items-center gap-2 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPublic}
                  onChange={(e) => setIsPublic(e.target.checked)}
                  disabled={profileLoading || saving}
                  className={`h-4 w-4 ${darkMode ? 'accent-[#34D399]' : 'accent-[#14533C]'}`}
                />
                Tampilkan saya di papan peringkat
              </label>
              <button
                onClick={() => void handleSaveProfile()}
                disabled={profileLoading || saving}
                className={`min-h-10 px-4 rounded-md text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-60 ${c.primaryBtn}`}
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                {profileLoading ? 'Memuat…' : 'Simpan'}
              </button>
            </div>
            <p className={`mt-2 text-xs ${c.muted}`}>
              3–24 karakter: huruf, angka, titik, strip, atau underscore. Nickname harus unik.
            </p>
            {feedback && (
              <p
                role={feedback.kind === 'error' ? 'alert' : 'status'}
                className={`mt-2 text-sm font-medium ${
                  feedback.kind === 'error' ? 'text-red-600 dark:text-red-400' : accent
                }`}
              >
                {feedback.message}
              </p>
            )}
          </div>
        )}
      </div>

      <p className={`mt-3 text-xs ${c.muted}`}>
        Skor terbaik per pengguna, simulasi penuh 110 soal.{' '}
        {!isCloudUser
          ? 'Masuk akun agar skormu tercatat.'
          : savedProfile?.isPublic
            ? `Kamu tampil sebagai ${savedProfile.nickname || 'nickname-mu'} — skor terbaikmu dari simulasi penuh akan tercatat di sini.`
            : 'Kamu sudah masuk, tetapi belum tampil di papan peringkat. Aktifkan di atas agar skormu tercatat.'}
      </p>
    </section>
  );
}
