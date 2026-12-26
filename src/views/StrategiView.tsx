import type { Dispatch, SetStateAction } from 'react';
import { OFFICIAL_INFO } from '../data/official';
import type { Alloc, FormasiOption, ThemeTokens } from '../types';

interface StrategiViewProps {
  c: ThemeTokens;
  formasiObj: FormasiOption;
  alloc: Alloc;
  setAlloc: Dispatch<SetStateAction<Alloc>>;
  totalAlloc: number;
}

export default function StrategiView({
  c,
  formasiObj,
  alloc,
  setAlloc,
  totalAlloc,
}: StrategiViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            Kalkulator Strategi Waktu
          </h1>
          <p className={`text-sm mt-0.5 ${c.muted}`}>
            Sesuaikan ritme pengerjaan 110 soal untuk Formasi {formasiObj.label} (
            {formasiObj.durationMinutes} menit).
          </p>
        </div>
        <div className="flex gap-1.5">
          {[
            {
              label: 'Seimbang',
              val:
                formasiObj.durationMinutes === 130
                  ? { TWK: 28, TIU: 52, TKP: 38, Review: 12 }
                  : { TWK: 22, TIU: 38, TKP: 30, Review: 10 },
            },
            {
              label: 'Fokus TIU',
              val:
                formasiObj.durationMinutes === 130
                  ? { TWK: 24, TIU: 60, TKP: 36, Review: 10 }
                  : { TWK: 20, TIU: 45, TKP: 28, Review: 7 },
            },
            {
              label: 'Fokus TKP',
              val:
                formasiObj.durationMinutes === 130
                  ? { TWK: 26, TIU: 48, TKP: 46, Review: 10 }
                  : { TWK: 20, TIU: 35, TKP: 38, Review: 7 },
            },
          ].map((preset) => (
            <button
              key={preset.label}
              onClick={() => setAlloc(preset.val)}
              className={`px-3 py-1.5 rounded-md border text-xs font-medium ${c.surface}`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`border rounded-lg p-6 space-y-5 max-w-3xl ${c.surface}`}>
        <div className="flex items-center justify-between border-b pb-3 border-[#E4E4E0] dark:border-[#2A2A27]">
          <span className="font-semibold text-sm">Alokasi Total</span>
          <span
            className={`font-mono text-sm font-bold tabular-nums ${
              totalAlloc === formasiObj.durationMinutes
                ? 'text-[#14533C] dark:text-[#34D399]'
                : 'text-[#991B1B] dark:text-[#F87171]'
            }`}
          >
            {totalAlloc} / {formasiObj.durationMinutes} mnt
          </span>
        </div>

        {(
          [
            { key: 'TWK', label: 'TWK (30 soal)', max: 60 },
            { key: 'TIU', label: 'TIU (35 soal)', max: 75 },
            { key: 'TKP', label: 'TKP (45 soal)', max: 60 },
            { key: 'Review', label: 'Buffer Cek Ragu-ragu', max: 30 },
          ] as { key: keyof Alloc; label: string; max: number }[]
        ).map((s) => (
          <div key={s.key} className="space-y-1.5">
            <div className="flex justify-between text-sm">
              <span className="font-medium">{s.label}</span>
              <span className="font-mono tabular-nums text-xs">
                <strong>{alloc[s.key]} mnt</strong>
                {s.key !== 'Review' && (
                  <span className={c.muted}>
                    {' '}
                    ·{' '}
                    {Math.round(
                      (alloc[s.key] * 60) / OFFICIAL_INFO.counts[s.key as 'TWK' | 'TIU' | 'TKP'],
                    )}{' '}
                    dtk/soal
                  </span>
                )}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max={s.max}
              value={alloc[s.key]}
              onChange={(e) => setAlloc((p) => ({ ...p, [s.key]: Number(e.target.value) }))}
              className="w-full accent-[#14533C] dark:accent-[#34D399] cursor-pointer"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
