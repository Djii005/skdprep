import { useEffect, useState } from 'react';
import { Crown, Loader2, Trophy } from 'lucide-react';
import { fetchLeaderboard } from '../lib/sync';
import type { ThemeTokens } from '../types';

interface LeaderboardRow {
  nickname: string;
  best_score: number;
  attempts_count: number;
  last_at: string;
}

type PaketMode = 'full110' | 'paket2' | 'paket3';

const TABS: { mode: PaketMode; label: string }[] = [
  { mode: 'full110', label: 'Paket 1' },
  { mode: 'paket2', label: 'Paket 2' },
  { mode: 'paket3', label: 'Paket 3' },
];

type Status = 'loading' | 'ready' | 'empty' | 'unconfigured' | 'error';

export default function Leaderboard({
  c,
  darkMode = false,
}: {
  c: ThemeTokens;
  darkMode?: boolean;
}) {
  const [mode, setMode] = useState<PaketMode>('full110');
  const [rows, setRows] = useState<LeaderboardRow[]>([]);
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    (async () => {
      try {
        const result = await fetchLeaderboard(mode, 20);
        if (cancelled) return;
        if (result === null || result === undefined) {
          setStatus('unconfigured');
          setRows([]);
          return;
        }
        const clean = (Array.isArray(result) ? result : [])
          .filter(
            (r): r is LeaderboardRow =>
              !!r && typeof r.best_score === 'number' && typeof r.nickname === 'string',
          )
          .sort((a, b) => b.best_score - a.best_score);
        setRows(clean);
        setStatus(clean.length ? 'ready' : 'empty');
      } catch {
        if (!cancelled) setStatus('error');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [mode]);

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
        <div className="flex gap-1" role="tablist" aria-label="Pilih paket">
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
        <p className={`py-6 text-center text-sm ${c.muted}`}>
          Gagal memuat peringkat. Coba lagi nanti.
        </p>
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
            return (
              <li
                key={`${row.nickname}-${i}`}
                className={`flex items-center gap-3 py-2.5 px-2 rounded-md ${top ? accentBg : ''}`}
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

      <p className={`mt-3 text-xs ${c.muted}`}>
        Skor terbaik per pengguna, simulasi penuh 110 soal. Masuk akun agar skormu tercatat.
      </p>
    </section>
  );
}
