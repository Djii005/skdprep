// Tur pengenalan ringan: kartu tengah + titik langkah, tanpa library anchoring.
// Muncul sekali pada kunjungan pertama; bisa diputar ulang lewat event
// 'skdprep:open-tour' (openOnboardingTour) dari tombol "Tur" di mana pun.
import { useCallback, useEffect, useState } from 'react';
import { BarChart3, BookOpenCheck, CalendarCheck2, Timer, UserRoundX, X } from 'lucide-react';
import type { ThemeTokens } from '../types';

const ONBOARDED_KEY = 'skdprep_onboarded';
const OPEN_TOUR_EVENT = 'skdprep:open-tour';

export function openOnboardingTour(): void {
  window.dispatchEvent(new Event(OPEN_TOUR_EVENT));
}

const STEPS = [
  {
    icon: Timer,
    title: 'Simulasi Penuh 110 Soal',
    body: 'Format resmi SKD 2026: 30 TWK, 35 TIU, 45 TKP dalam 100 menit, lengkap dengan pelacak waktu per soal.',
  },
  {
    icon: CalendarCheck2,
    title: 'Soal Harian + Streak',
    body: '10 soal baru tiap tengah malam di halaman Ringkasan. Kerjakan tiap hari untuk menjaga streak dan ritme belajar.',
  },
  {
    icon: BookOpenCheck,
    title: 'Bank Soal & Pembahasan Gratis',
    body: 'Semua soal bisa dilatih per subtopik dengan pembahasan instan. Tanpa paywall, tanpa batas retake.',
  },
  {
    icon: BarChart3,
    title: 'Evaluasi & Diagnostik',
    body: 'Selesai ujian, lihat proyeksi skor, ambang batas formasimu, dan subtopik terlemah yang perlu dilatih.',
  },
  {
    icon: UserRoundX,
    title: 'Tanpa Akun, Tanpa Iklan',
    body: 'Langsung latihan. Progres tersimpan di perangkat ini saja; akun bersifat opsional, bukan gerbang.',
  },
];

interface OnboardingProps {
  c: ThemeTokens;
  darkMode: boolean;
}

export default function Onboarding({ c, darkMode }: OnboardingProps) {
  const [open, setOpen] = useState<boolean>(() => {
    try {
      return localStorage.getItem(ONBOARDED_KEY) === null;
    } catch {
      return false;
    }
  });
  const [step, setStep] = useState(0);

  const close = useCallback(() => {
    setOpen(false);
    setStep(0);
    try {
      localStorage.setItem(ONBOARDED_KEY, '1');
    } catch {
      // Abaikan: mode privat / kuota penuh.
    }
  }, []);

  useEffect(() => {
    const onOpen = () => {
      setStep(0);
      setOpen(true);
    };
    window.addEventListener(OPEN_TOUR_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_TOUR_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') setStep((s) => Math.min(STEPS.length - 1, s + 1));
      if (e.key === 'ArrowLeft') setStep((s) => Math.max(0, s - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  if (!open) return null;

  const current = STEPS[step];
  const Icon = current.icon;
  const isLast = step === STEPS.length - 1;

  return (
    <div
      className="backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Tur pengenalan SKDPrep"
      onClick={close}
    >
      <div
        className={`modal-enter w-full max-w-sm rounded-lg border p-6 ${c.surface}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <span
            aria-hidden="true"
            className={`grid h-10 w-10 place-items-center rounded-md ${
              darkMode ? 'bg-[#34D399]/15 text-[#34D399]' : 'bg-[#14533C]/10 text-[#14533C]'
            }`}
          >
            <Icon className="h-5 w-5" />
          </span>
          <button
            type="button"
            onClick={close}
            aria-label="Tutup tur"
            className={`rounded-md border p-1.5 ${c.surfaceSub} ${c.muted}`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className={`mt-4 font-mono text-[10px] uppercase tracking-widest ${c.muted}`}>
          Tur SKDPrep · {step + 1}/{STEPS.length}
        </div>
        <h2 className="mt-1 text-lg font-bold tracking-tight">{current.title}</h2>
        <p className={`mt-2 text-sm leading-relaxed ${c.muted}`}>{current.body}</p>

        <div className="mt-5 flex items-center justify-center gap-1.5" aria-hidden="true">
          {STEPS.map((s, i) => (
            <span
              key={s.title}
              className={`h-1.5 rounded-full transition-all duration-200 ${
                i === step
                  ? 'w-5 bg-[#14533C] dark:bg-[#34D399]'
                  : 'w-1.5 bg-black/20 dark:bg-white/20'
              }`}
            />
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={close}
            className={`px-3 py-2 text-xs font-medium ${c.muted} hover:underline`}
          >
            Lewati
          </button>
          <div className="flex items-center gap-2">
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className={`rounded-md border px-3 py-2 text-xs font-medium ${c.surfaceSub}`}
              >
                Kembali
              </button>
            )}
            <button
              type="button"
              onClick={() => (isLast ? close() : setStep((s) => s + 1))}
              className={`rounded-md px-4 py-2 text-xs font-semibold ${c.primaryBtn}`}
            >
              {isLast ? 'Selesai, Mulai Latihan' : 'Lanjut'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
