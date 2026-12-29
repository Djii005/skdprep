import { useState } from 'react';
import { fmtClock } from '../lib/format';
import { loadWrongIds } from '../lib/wrongbook';
import type { ExamMode, FormasiOption, ThemeTokens } from '../types';

interface CatSetupViewProps {
  c: ThemeTokens;
  formasiObj: FormasiOption;
  startExam: (mode: ExamMode) => void;
  draftSummary?: { title: string; answered: number; total: number; timeLeftSec: number } | null;
  onResumeDraft?: () => void;
  onDiscardDraft?: () => void;
  challengeSeed?: string | null;
}

export default function CatSetupView({
  c,
  formasiObj,
  startExam,
  draftSummary,
  onResumeDraft,
  onDiscardDraft,
  challengeSeed,
}: CatSetupViewProps) {
  const fullMinutes = formasiObj.id === 'disabilitas' ? 130 : 100;
  const [wrongCount] = useState(() => loadWrongIds().length);
  const [challengeLink, setChallengeLink] = useState('');
  const [linkCopied, setLinkCopied] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);

  const createChallenge = async () => {
    const seed = Math.random().toString(36).slice(2, 10);
    const link = `${window.location.origin}${window.location.pathname}?tantang=${seed}`;
    setChallengeLink(link);
    setLinkCopied(false);
    try {
      await navigator.clipboard.writeText(link);
      setLinkCopied(true);
    } catch {
      // Clipboard ditolak browser: link tetap ditampilkan untuk disalin manual.
    }
  };
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Simulasi CAT</h1>
        <p className={`text-sm mt-1 leading-relaxed max-w-2xl ${c.muted}`}>
          Pilih paket ujian. Waktu pengerjaan tiap soal direkam otomatis untuk analisis kelemahan &
          perilaku di halaman Evaluasi. Seperti CAT asli, benar/salah, jumlah benar, dan skor baru
          muncul setelah kamu mengumpulkan jawaban — selama ujian hanya jumlah terjawab yang
          ditampilkan.
        </p>
      </div>

      {challengeSeed && (
        <div
          className={`border border-[#B45309]/50 rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${c.surface}`}
        >
          <div className="space-y-1">
            <div className="font-bold text-base">Kamu ditantang!</div>
            <p className={`text-sm ${c.muted}`}>
              15 soal yang sama persis dengan penantangmu (5 TWK · 5 TIU · 5 TKP) dalam 15 menit.
              Bandingkan skor akhir kalian.
            </p>
          </div>
          <button
            onClick={() => startExam('tantang')}
            className={`min-h-11 px-4 py-2 rounded-md text-sm font-semibold transition-colors shrink-0 ${c.primaryBtn}`}
          >
            Mulai Tantangan
          </button>
        </div>
      )}

      {draftSummary && (
        <div
          className={`border rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${c.surface}`}
        >
          <div className="space-y-1">
            <div className="font-bold text-base">Ujian belum selesai</div>
            <p className={`text-sm ${c.muted}`}>
              {draftSummary.title} · terjawab {draftSummary.answered} dari {draftSummary.total} soal
              · sisa waktu {fmtClock(draftSummary.timeLeftSec)}
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={onResumeDraft}
              className={`min-h-11 px-4 py-2 rounded-md text-sm font-semibold transition-colors ${c.primaryBtn}`}
            >
              Lanjutkan Ujian
            </button>
            {confirmDiscard ? (
              <>
                <button
                  onClick={() => {
                    setConfirmDiscard(false);
                    onDiscardDraft?.();
                  }}
                  className="min-h-11 px-4 py-2 rounded-md border border-[#991B1B]/50 text-sm font-semibold text-[#991B1B] transition-colors hover:bg-[#991B1B]/10 dark:border-[#F87171]/50 dark:text-[#F87171]"
                >
                  Ya, Buang Sesi
                </button>
                <button
                  onClick={() => setConfirmDiscard(false)}
                  className={`min-h-11 px-4 py-2 rounded-md border text-sm font-semibold transition-colors ${c.surfaceSub}`}
                >
                  Batal
                </button>
              </>
            ) : (
              <button
                onClick={() => setConfirmDiscard(true)}
                aria-label={`Buang sesi belum selesai ${draftSummary.title}`}
                className={`min-h-11 px-4 py-2 rounded-md border text-sm font-semibold transition-colors ${c.surfaceSub}`}
              >
                Buang
              </button>
            )}
          </div>
        </div>
      )}

      {/* --- Simulasi penuh: lima paket hero --- */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-bold tracking-tight">Simulasi Penuh</h2>
          <p className={`text-sm mt-0.5 ${c.muted}`}>
            Format resmi CAT BKN, 110 soal sekali duduk. Mulai dari Paket 1.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              mode: 'full110' as ExamMode,
              title: 'Paket 1',
              desc: 'Skor langsung per subtes vs ambang batas, plus analisis kelemahan.',
            },
            {
              mode: 'paket2' as ExamMode,
              title: 'Paket 2',
              desc: '110 soal yang sepenuhnya berbeda. Ukur konsistensi, bukan hafalan.',
            },
            {
              mode: 'paket3' as ExamMode,
              title: 'Paket 3',
              desc: 'Paket ketiga, soal baru semua. Jaga ritme di tengah persiapan.',
            },
            {
              mode: 'paket4' as ExamMode,
              title: 'Paket 4',
              desc: 'Soal baru dengan opsi seimbang — tidak bisa ditebak dari panjang jawaban.',
            },
            {
              mode: 'paket5' as ExamMode,
              title: 'Paket 5',
              desc: 'Paket kelima, konteks lapangan & krisis. Simulasi terakhir sebelum hari-H.',
            },
          ].map((pack) => (
            <div
              key={pack.mode}
              className={`border rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6 ${c.surface}`}
            >
              <div className="space-y-2">
                <h3 className="font-bold text-2xl tracking-tight">{pack.title}</h3>
                <div className="text-sm font-mono tabular-nums text-[#14533C] dark:text-[#34D399]">
                  30 TWK · 35 TIU · 45 TKP · {fullMinutes} menit
                </div>
                <p className={`text-sm leading-relaxed max-w-md ${c.muted}`}>{pack.desc}</p>
              </div>
              <button
                onClick={() => startExam(pack.mode)}
                className={`w-full min-h-11 py-3 rounded-md text-sm font-semibold transition-colors ${c.primaryBtn}`}
              >
                Mulai {pack.title}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* --- Drill per subtes --- */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-bold tracking-tight">Drill per Subtes</h2>
          <p className={`text-sm mt-0.5 ${c.muted}`}>Soal acak dari bank 550, fokus satu subtes.</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          {[
            { mode: 'TWK' as ExamMode, title: 'TWK', meta: '30 soal · 27 menit' },
            { mode: 'TIU' as ExamMode, title: 'TIU', meta: '35 soal · 40 menit' },
            { mode: 'TKP' as ExamMode, title: 'TKP', meta: '45 soal · 33 menit' },
          ].map((pack) => (
            <button
              key={pack.mode}
              onClick={() => startExam(pack.mode)}
              className={`border rounded-lg p-5 text-left transition-colors hover:border-[#14533C] dark:hover:border-[#34D399] ${c.surface}`}
            >
              <div className="font-bold text-lg">{pack.title}</div>
              <div className={`text-xs font-mono tabular-nums mt-1 ${c.muted}`}>{pack.meta}</div>
              <div className="text-sm font-semibold mt-4 text-[#14533C] dark:text-[#34D399]">
                Mulai drill →
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* --- Mode cepat & sosial --- */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-bold tracking-tight">Mode Cepat & Sosial</h2>
          <p className={`text-sm mt-0.5 ${c.muted}`}>Sesi singkat, variasi, dan tantangan teman.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            {
              mode: 'mini' as ExamMode,
              title: 'Mini TO 20 Soal',
              meta: '20 soal TWK + TIU · 18 menit',
              desc: 'Sesi kilat saat waktu sempit, tetap dengan diagnostik penuh.',
            },
            {
              mode: 'acak' as ExamMode,
              title: 'Paket Acak 110 Soal',
              meta: `110 soal teracak · ${fullMinutes} menit`,
              desc: 'Dari bank 550 soal, urutan tidak berkelompok per subtes.',
            },
            {
              mode: 'wrongbook' as ExamMode,
              title: 'Ulangi Soal Salah',
              meta:
                wrongCount > 0
                  ? `${wrongCount} soal · ${Math.max(5, wrongCount)} menit`
                  : 'Belum ada soal salah tercatat',
              desc: 'Jawab sempurna untuk mengeluarkannya dari daftar.',
              disabled: wrongCount === 0,
            },
          ].map((pack) => (
            <div
              key={pack.mode}
              className={`border rounded-lg p-5 flex items-center justify-between gap-4 ${c.surface}`}
            >
              <div className="space-y-1 min-w-0">
                <h3 className="font-semibold">{pack.title}</h3>
                <div className={`text-xs font-mono tabular-nums ${c.muted}`}>{pack.meta}</div>
                <p className={`text-sm leading-relaxed ${c.muted}`}>{pack.desc}</p>
              </div>
              <button
                disabled={pack.disabled}
                onClick={() => startExam(pack.mode)}
                className={`shrink-0 min-h-11 px-4 py-2.5 rounded-md border text-sm font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${c.surfaceSub} hover:border-[#14533C] dark:hover:border-[#34D399]`}
              >
                Mulai
              </button>
            </div>
          ))}

          <div className={`border rounded-lg p-5 space-y-3 ${c.surface}`}>
            <div className="space-y-1">
              <h3 className="font-semibold">Tantang Teman 15 Soal</h3>
              <div className={`text-xs font-mono tabular-nums ${c.muted}`}>
                15 soal · 15 menit · link tantangan
              </div>
              <p className={`text-sm leading-relaxed ${c.muted}`}>
                Kalian mengerjakan 15 soal yang sama persis, lalu bandingkan skornya.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={createChallenge}
                className={`flex-1 min-h-11 py-2.5 rounded-md text-sm font-semibold transition-colors ${c.primaryBtn}`}
              >
                Buat Tantangan
              </button>
              <button
                onClick={() => startExam('tantang')}
                className={`flex-1 min-h-11 py-2.5 rounded-md border text-sm font-semibold transition-colors ${c.surfaceSub} hover:border-[#14533C] dark:hover:border-[#34D399]`}
              >
                Main Acak
              </button>
            </div>
            {challengeLink && (
              <p className={`text-xs break-all ${c.muted}`}>
                {linkCopied ? 'Link tersalin, kirim ke temanmu: ' : 'Salin link ini: '}
                <span className="font-mono">{challengeLink}</span>
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
