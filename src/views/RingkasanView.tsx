import { useEffect, useMemo, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import {
  ArrowRight,
  CalendarRange,
  CheckCircle2,
  Compass,
  NotebookPen,
  ChevronLeft,
  ChevronRight,
  Flame,
} from 'lucide-react';
import { COMPARISON_2024_2026 } from '../data/official';
import { QUESTION_BANK } from '../data/questions';
import {
  DAILY_COUNT,
  dailyEarned,
  dateKey,
  effectiveStreak,
  loadDailyState,
  loadStreak,
  recordDailyCompletion,
  saveDailyState,
  selectDailyQuestions,
  skdCountdown,
} from '../lib/daily';
import type { Diagnostics } from '../lib/diagnostics';
import {
  STUDY_PHASES,
  activePhase,
  daysUntilSkd,
  loadStudyPlan,
  loadWrongbookCount,
  planProgressPct,
  todayFocus,
  togglePlanDay,
  type StudyPlanState,
} from '../lib/studyPlan';
import { openOnboardingTour } from '../components/Onboarding';
import MatrixGridSVG from '../components/MatrixGrid';
import QuestionFigure, { FigureOption } from '../components/QuestionFigure';
import QuestionVisual from '../components/QuestionVisual';
import type { Attempt, ExamMode, FormasiOption, TabId, ThemeTokens } from '../types';

interface RingkasanViewProps {
  c: ThemeTokens;
  darkMode: boolean;
  setTab: Dispatch<SetStateAction<TabId>>;
  history: Attempt[];
  bookmarks: string[];
  formasiObj: FormasiOption;
  startExam: (mode: ExamMode) => void;
  jumpToDrillSubtopic: (category: string, subtopic: string) => void;
  activeAttempt: Attempt | null;
  diagnostics: Diagnostics | null;
  isSupabaseSynced: boolean;
  syncLabel: string;
}

export default function RingkasanView({
  c,
  darkMode,
  setTab,
  history,
  bookmarks,
  formasiObj,
  startExam,
  jumpToDrillSubtopic,
  activeAttempt,
  diagnostics,
  isSupabaseSynced,
  syncLabel,
}: RingkasanViewProps) {
  const today = useMemo(() => dateKey(), []);
  const countdown = useMemo(() => skdCountdown(today), [today]);
  const dailyQuestions = useMemo(
    () => selectDailyQuestions(QUESTION_BANK, today, DAILY_COUNT),
    [today],
  );
  const [dailyAnswers, setDailyAnswers] = useState<Record<string, number>>(
    () => loadDailyState(today).answers,
  );
  const [dailyIdx, setDailyIdx] = useState(() => {
    const saved = loadDailyState(today).answers;
    const firstOpen = dailyQuestions.findIndex((q) => saved[q.id] === undefined);
    return firstOpen === -1 ? 0 : firstOpen;
  });
  const [streak, setStreak] = useState(() => effectiveStreak(loadStreak(), today));

  const [plan, setPlan] = useState<StudyPlanState>(() => loadStudyPlan(today));
  const [wrongCount, setWrongCount] = useState<number>(() => loadWrongbookCount());

  // Antrean soal salah bisa berubah dari tab lain / setelah ujian.
  useEffect(() => {
    const refresh = () => setWrongCount(loadWrongbookCount());
    window.addEventListener('focus', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('focus', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const daysLeft = daysUntilSkd(today);
  const phase = activePhase(daysLeft);
  const weakestSubtopic = diagnostics?.rankedSubtopics[0]?.subtopic ?? null;
  const focusToday = todayFocus(today, weakestSubtopic);
  const planDoneToday = plan.done[today] === true;
  const planPct = planProgressPct(plan, today);

  const dailyAnswered = dailyQuestions.filter((q) => dailyAnswers[q.id] !== undefined).length;
  const dailyDone = dailyQuestions.length > 0 && dailyAnswered === dailyQuestions.length;
  const dailyPoints = dailyQuestions.reduce(
    (acc, q) => acc + dailyEarned(q, dailyAnswers[q.id]),
    0,
  );
  const dailyMax = dailyQuestions.length * 5;
  // Ringkasan berjalan Soal Harian: "benar" = poin penuh (TWK/TIU tepat,
  // TKP bernilai 5). TKP di bawah 5 bukan "salah", tapi kurang optimal.
  const dailyBenar = dailyQuestions.filter(
    (q) => dailyAnswers[q.id] !== undefined && dailyEarned(q, dailyAnswers[q.id]) === 5,
  ).length;
  const dailySalah = dailyQuestions.filter(
    (q) =>
      q.category !== 'TKP' &&
      dailyAnswers[q.id] !== undefined &&
      dailyEarned(q, dailyAnswers[q.id]) !== 5,
  ).length;
  const dailyKurangOptimal = dailyQuestions.filter(
    (q) =>
      q.category === 'TKP' &&
      dailyAnswers[q.id] !== undefined &&
      dailyEarned(q, dailyAnswers[q.id]) !== 5,
  ).length;
  const dailySisa = dailyQuestions.length - dailyAnswered;
  const currentDaily = dailyQuestions[dailyIdx];
  const currentDailyChosen = currentDaily ? dailyAnswers[currentDaily.id] : undefined;
  const currentDailyEarned = currentDaily
    ? dailyEarned(currentDaily, currentDailyChosen)
    : 0;
  const currentDailyBestIdx =
    currentDaily?.category === 'TKP' ? (currentDaily.scores?.indexOf(5) ?? -1) : -1;

  const answerDaily = (qId: string, idx: number) => {
    const next = { ...dailyAnswers, [qId]: idx };
    setDailyAnswers(next);
    saveDailyState({ date: today, answers: next });
    if (dailyQuestions.every((q) => next[q.id] !== undefined)) {
      setStreak(effectiveStreak(recordDailyCompletion(today), today));
    }
  };

  const countdownLabel =
    countdown.state === 'before'
      ? `${countdown.days} hari menuju SKD (2–21 Feb 2027)`
      : countdown.state === 'during'
        ? 'SKD sedang berlangsung (2–21 Feb 2027)'
        : 'Jendela SKD 2–21 Feb 2027 selesai';

  return (
    <div className="space-y-10">
      {/* Hero: countdown + CTA adalah fokus utama */}
      <div className={`border-b pb-8 ${c.border}`}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className={`text-xs ${c.muted}`}>
              KepmenPANRB 674/2026 · Gratis & tanpa akun ·{' '}
              <span className={isSupabaseSynced ? 'text-[#14533C] dark:text-[#34D399]' : undefined}>
                {syncLabel}
              </span>
            </p>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Ruang Latihan & Diagnostik SKD CPNS 2026
            </h1>
            <p className={`max-w-xl text-sm leading-relaxed ${c.muted}`}>
              Simulasi CAT dengan pelacak waktu per soal, bank soal HOTS dalam paket penuh termasuk
              Penalaran Matriks 3×3, dan analisis kelemahan otomatis per sub-materi begitu ujian
              berakhir.
            </p>
          </div>
          <div className="shrink-0 space-y-3 md:text-right">
            <div>
              <div className="text-4xl font-semibold tabular-nums tracking-tight">
                {countdown.state === 'before' ? countdown.days : '—'}
                <span className={`ml-1.5 text-sm font-normal ${c.muted}`}>
                  {countdown.state === 'before' ? 'hari menuju SKD' : countdownLabel}
                </span>
              </div>
              {countdown.state === 'before' && (
                <div className={`mt-0.5 text-xs ${c.muted}`}>Jendela SKD 2–21 Feb 2027</div>
              )}
            </div>
            <div className="flex flex-wrap gap-2.5 md:justify-end">
              <button
                onClick={() => startExam('full110')}
                className={`min-h-11 rounded-md px-5 text-sm font-semibold transition-colors ${c.primaryBtn}`}
              >
                Mulai Simulasi 110 Soal
              </button>
              <button
                onClick={() => setTab('bank-soal')}
                className={`min-h-11 rounded-md border px-4 text-sm font-medium transition-colors ${c.surface}`}
              >
                Bank Soal
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics Strip (Vertical Hairlines instead of 4 Floating Cards) */}
      <div
        className={`grid grid-cols-2 lg:grid-cols-4 border rounded-sm divide-y lg:divide-y-0 lg:divide-x ${c.surface} ${darkMode ? 'divide-[#2A2A27]' : 'divide-[#E4E3DE]'}`}
      >
        <div className="p-4 sm:p-5">
          <div className={`text-[11px] font-medium uppercase tracking-wider ${c.muted}`}>
            Format Resmi
          </div>
          <div className="text-2xl font-semibold tabular-nums mt-1">
            110 <span className={`text-xs font-normal ${c.muted}`}>soal</span>
          </div>
          <div className={`text-xs mt-1 tabular-nums ${c.muted}`}>
            {formasiObj.durationMinutes} mnt · Maks 550
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <div className={`text-[11px] font-medium uppercase tracking-wider ${c.muted}`}>
            Ambang Batas ({formasiObj.label})
          </div>
          <div className="text-sm font-medium tabular-nums mt-2 leading-snug">
            {formasiObj.desc}
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <div className={`text-[11px] font-medium uppercase tracking-wider ${c.muted}`}>
            Bobot Nilai Akhir
          </div>
          <div className="text-2xl font-semibold tabular-nums mt-1">
            40<span className={`text-xs font-normal ${c.muted}`}>%</span> / 60
            <span className={`text-xs font-normal ${c.muted}`}>%</span>
          </div>
          <div className={`text-xs mt-1 ${c.muted}`}>SKD 40% + SKB 60%</div>
        </div>
        <div className="p-4 sm:p-5">
          <div className={`text-[11px] font-medium uppercase tracking-wider ${c.muted}`}>
            Riwayat Simulasi
          </div>
          <div className="text-2xl font-semibold tabular-nums mt-1">{history.length}</div>
          <div className={`text-xs mt-1 tabular-nums ${c.muted}`}>
            {bookmarks.length} soal di-bookmark
          </div>
        </div>
      </div>

      {/* Soal Harian + Streak */}
      <div className={`border rounded-lg p-5 sm:p-6 ${c.surface}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3 mb-4 border-[#E4E4E0] dark:border-[#2A2A27]">
          <div>
            <div className={`text-[11px] font-semibold uppercase tracking-wider ${c.muted}`}>
              Soal harian · {dailyQuestions.length} soal · ganti tiap tengah malam
            </div>
            <h2 className="font-bold text-base mt-0.5 inline-flex flex-wrap items-center gap-x-2 gap-y-1">
              Latihan Hari Ini
              {streak > 0 ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#B45309] dark:text-[#F59E0B]">
                  <Flame className="w-4 h-4" aria-hidden="true" /> Streak: {streak} hari beruntun
                  {!dailyDone && (
                    <span className={`font-medium ${c.muted}`}>
                      · sisa {dailySisa} soal lagi hari ini
                    </span>
                  )}
                </span>
              ) : (
                <span className={`inline-flex items-center gap-1 text-xs font-medium ${c.muted}`}>
                  <Flame className="w-4 h-4 opacity-40" aria-hidden="true" /> Streak: 0 hari
                  {dailyDone
                    ? ' — soal hari ini sudah selesai'
                    : ` — selesaikan ${dailyQuestions.length} soal hari ini untuk mulai (sisa ${dailySisa} soal)`}
                </span>
              )}
            </h2>
          </div>
          <div className="text-xs font-medium tabular-nums sm:text-right" aria-live="polite">
            <div className={c.muted}>
              {dailyAnswered}/{dailyQuestions.length} terjawab
              {dailyDone && (
                <span className="ml-2 font-bold text-[#14533C] dark:text-[#34D399]">
                  Selesai hari ini
                </span>
              )}
            </div>
            <div className="mt-0.5">
              <span className="font-bold text-[#14533C] dark:text-[#34D399]">
                Benar: {dailyBenar}
              </span>
              {' · '}
              <span className="font-bold text-[#991B1B] dark:text-[#F87171]">
                Salah: {dailySalah}
              </span>
              {dailyKurangOptimal > 0 && (
                <>
                  {' · '}
                  <span className="font-bold text-[#B45309] dark:text-[#F59E0B]">
                    Kurang optimal: {dailyKurangOptimal}
                  </span>
                </>
              )}
              {' · '}
              <span className="font-bold">
                Skor: {dailyPoints}/{dailyMax}
              </span>
            </div>
          </div>
        </div>

        <div className="h-1.5 rounded-sm bg-black/10 dark:bg-white/10 overflow-hidden mb-4">
          <div
            className="h-full bg-[#14533C] dark:bg-[#34D399] transition-all duration-300"
            style={{
              width: `${dailyQuestions.length ? (dailyAnswered / dailyQuestions.length) * 100 : 0}%`,
            }}
          />
        </div>

        {currentDaily && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold uppercase tracking-wider">
                {currentDaily.category}{' '}
                <span className={`font-normal normal-case tracking-normal ${c.muted}`}>
                  · {currentDaily.subtopic}
                </span>
              </span>
              <span className={`tabular-nums ${c.muted}`}>
                {dailyIdx + 1} / {dailyQuestions.length}
              </span>
            </div>
            {!currentDaily.figure && !currentDaily.matrix && (
              <QuestionVisual question={currentDaily} darkMode={darkMode} />
            )}
            <p className="text-sm sm:text-[15px] leading-relaxed whitespace-pre-line">
              {currentDaily.question}
            </p>
            {currentDaily.matrix && (
              <div className={`border rounded-md p-2 ${c.surfaceSub}`}>
                <MatrixGridSVG
                  cells={currentDaily.matrix}
                  strokeColor={c.svgStroke}
                  accentColor={c.svgAccent}
                />
              </div>
            )}
            {currentDaily.figure && (
              <div className={`border rounded-md p-2 ${c.surfaceSub}`}>
                <QuestionFigure
                  spec={currentDaily.figure}
                  strokeColor={c.svgStroke}
                  accentColor={c.svgAccent}
                />
              </div>
            )}
            <div className="space-y-2">
              {currentDaily.options.map((opt, idx) => {
                const chosen = dailyAnswers[currentDaily.id];
                const isPicked = chosen === idx;
                const isRight =
                  currentDaily.category === 'TKP'
                    ? currentDaily.scores?.[idx] === 5
                    : currentDaily.correct === idx;
                let style = `${c.border}`;
                if (chosen !== undefined) {
                  if (isRight)
                    style =
                      'border-[#14533C] bg-[#14533C]/10 dark:border-[#34D399] dark:bg-[#34D399]/10';
                  else if (isPicked)
                    style =
                      'border-[#991B1B] bg-[#991B1B]/10 dark:border-[#F87171] dark:bg-[#F87171]/10';
                }
                return (
                  <button
                    key={idx}
                    onClick={() => answerDaily(currentDaily.id, idx)}
                    className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-md border p-3.5 text-left text-sm transition-colors ${style}`}
                  >
                    <span>
                      <strong className="mr-2">{String.fromCharCode(65 + idx)}.</strong>
                      {currentDaily.figure?.optionFigures?.[idx] ? (
                        <>
                          <FigureOption
                            cell={currentDaily.figure.optionFigures[idx] ?? {}}
                            strokeColor={c.svgStroke}
                          />
                          <span className="sr-only">{opt}</span>
                        </>
                      ) : (
                        opt
                      )}
                    </span>
                    {chosen !== undefined && currentDaily.category === 'TKP' && (
                      <span className="shrink-0 font-mono text-[11px] font-bold tabular-nums px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10">
                        {currentDaily.scores?.[idx]}p
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {currentDailyChosen !== undefined && (
              <>
                <div
                  aria-live="polite"
                  className={`rounded-md border p-3 text-sm font-bold ${
                    currentDailyEarned === 5
                      ? 'border-[#14533C] bg-[#14533C]/10 text-[#14533C] dark:border-[#34D399] dark:bg-[#34D399]/10 dark:text-[#34D399]'
                      : currentDaily.category === 'TKP'
                        ? 'border-[#B45309] bg-[#B45309]/10 text-[#B45309] dark:border-[#F59E0B] dark:bg-[#F59E0B]/10 dark:text-[#F59E0B]'
                        : 'border-[#991B1B] bg-[#991B1B]/10 text-[#991B1B] dark:border-[#F87171] dark:bg-[#F87171]/10 dark:text-[#F87171]'
                  }`}
                >
                  {currentDaily.category === 'TKP'
                    ? currentDailyEarned === 5
                      ? '✓ Benar — poin kamu: 5/5, ini jawaban terbaik.'
                      : `Poin kamu: ${currentDailyEarned}/5 — kurang optimal${
                          currentDailyBestIdx >= 0
                            ? `, jawaban terbaik adalah ${String.fromCharCode(65 + currentDailyBestIdx)} (5 poin)`
                            : ', jawaban terbaik bernilai 5 poin'
                        }.`
                    : currentDailyEarned === 5
                      ? '✓ Benar — poin 5/5.'
                      : `✗ Salah — kunci: ${
                          currentDaily.correct !== undefined
                            ? String.fromCharCode(65 + currentDaily.correct)
                            : '?'
                        } · poin 0/5.`}
                </div>
                <div className={`border rounded-md p-3 text-xs leading-relaxed ${c.surfaceSub}`}>
                  <span className="font-bold">Pembahasan: </span>
                  <span className={c.muted}>{currentDaily.explanation}</span>
                </div>
              </>
            )}
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-1">
              <button
                onClick={() => setDailyIdx((i) => Math.max(0, i - 1))}
                disabled={dailyIdx === 0}
                className={`inline-flex items-center gap-1 min-h-10 px-3.5 rounded-md border text-sm font-medium disabled:opacity-40 ${c.surfaceSub}`}
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Sebelumnya
              </button>
              <div className="order-3 flex w-full items-center justify-center gap-0.5 sm:order-none sm:w-auto">
                {dailyQuestions.map((q, i) => (
                  <button
                    key={q.id}
                    onClick={() => setDailyIdx(i)}
                    aria-label={`Soal harian ${i + 1}`}
                    className="grid h-8 w-8 place-items-center rounded-full"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 rounded-full transition-colors ${
                        i === dailyIdx
                          ? 'bg-[#14533C] dark:bg-[#34D399]'
                          : dailyAnswers[q.id] !== undefined
                            ? 'bg-[#14533C]/50 dark:bg-[#34D399]/50'
                            : 'bg-black/20 dark:bg-white/20'
                      }`}
                    />
                  </button>
                ))}
              </div>
              {dailyDone ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#14533C] dark:text-[#34D399]">
                  <CheckCircle2 className="w-4 h-4" /> Beres hari ini
                </span>
              ) : (
                <button
                  onClick={() => setDailyIdx((i) => Math.min(dailyQuestions.length - 1, i + 1))}
                  disabled={dailyIdx >= dailyQuestions.length - 1}
                  className={`inline-flex items-center gap-1 min-h-10 px-3.5 rounded-md border text-sm font-medium disabled:opacity-40 ${c.surfaceSub}`}
                >
                  Berikutnya <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Rencana Belajar + Buku Soal Salah */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className={`border rounded-lg p-5 ${c.surface}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3 mb-4 border-[#E4E4E0] dark:border-[#2A2A27]">
            <div>
              <div className={`text-[11px] font-semibold uppercase tracking-wider ${c.muted}`}>
                Rencana belajar · {daysLeft > 0 ? `${daysLeft} hari lagi` : 'jendela SKD'}
              </div>
              <h2 className="font-bold text-base mt-0.5 inline-flex items-center gap-2">
                <CalendarRange className="w-4 h-4" /> Fase: {phase.title}
              </h2>
            </div>
            <span className={`text-xs font-bold tabular-nums ${c.muted}`}>{planPct}%</span>
          </div>

          <div className="h-1.5 rounded-sm bg-black/10 dark:bg-white/10 overflow-hidden mb-4">
            <div
              className="h-full bg-[#14533C] dark:bg-[#34D399] transition-all duration-300"
              style={{ width: `${planPct}%` }}
            />
          </div>

          <ol className="space-y-2 mb-4">
            {STUDY_PHASES.map((ph) => {
              const isActive = ph.id === phase.id;
              return (
                <li key={ph.id} className="flex items-start gap-2.5 text-xs leading-relaxed">
                  <span
                    aria-hidden="true"
                    className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                      isActive ? 'bg-[#14533C] dark:bg-[#34D399]' : 'bg-black/20 dark:bg-white/20'
                    }`}
                  />
                  <span>
                    <strong className={isActive ? '' : c.muted}>{ph.title}</strong>
                    {isActive && <span className={c.muted}> — {ph.desc}</span>}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className={`border rounded-md p-3 text-xs leading-relaxed ${c.surfaceSub}`}>
            <span className="font-bold">Fokus hari ini: </span>
            <span className={c.muted}>{focusToday}</span>
          </div>

          <label className="mt-3 flex cursor-pointer items-center gap-2.5 text-sm font-medium">
            <input
              type="checkbox"
              checked={planDoneToday}
              onChange={() => setPlan((s) => togglePlanDay(s, today))}
              className="h-4 w-4 accent-[#14533C] dark:accent-[#34D399]"
            />
            Selesai hari ini
            {planDoneToday && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#14533C] dark:text-[#34D399]">
                <CheckCircle2 className="w-3.5 h-3.5" /> Tercatat
              </span>
            )}
          </label>
        </div>

        <div className={`border rounded-lg p-5 ${c.surface}`}>
          <div className="border-b pb-3 mb-4 border-[#E4E4E0] dark:border-[#2A2A27]">
            <div className={`text-[11px] font-semibold uppercase tracking-wider ${c.muted}`}>
              Buku Soal Salah
            </div>
            <h2 className="font-bold text-base mt-0.5 inline-flex items-center gap-2">
              <NotebookPen className="w-4 h-4" /> Antrean Review
            </h2>
          </div>

          {wrongCount > 0 ? (
            <>
              <p className={`text-sm leading-relaxed ${c.muted}`}>
                Ada{' '}
                <strong className="text-[#991B1B] dark:text-[#F87171]">{wrongCount} soal</strong>{' '}
                yang pernah kamu jawab salah atau belum optimal. Ulangi sampai antreannya kosong —
                soal yang sudah benar akan keluar dari daftar.
              </p>
              <button
                onClick={() => startExam('wrongbook')}
                className={`mt-4 min-h-11 rounded-md px-4 text-sm font-semibold transition-colors ${c.primaryBtn}`}
              >
                Ulangi Soal Salah ({wrongCount})
              </button>
              <p className={`mt-2 text-xs leading-relaxed ${c.muted}`}>
                Antrean terisi dari soal yang dijawab salah/kurang optimal di ujian; soal kosong
                tidak masuk antrean.
              </p>
            </>
          ) : (
            <>
              <p className={`text-sm leading-relaxed ${c.muted}`}>
                Antrean kosong. Soal yang kamu jawab salah atau kurang optimal saat ujian
                (simulasi/drill) akan terkumpul di sini untuk diulang — untuk sekarang,
                pertahankan bersihnya.
              </p>
              <button
                disabled
                aria-describedby="wrongbook-helper"
                className={`mt-4 min-h-11 cursor-not-allowed rounded-md px-4 text-sm font-medium opacity-40 ${c.primaryBtn}`}
              >
                Ulangi Soal Salah (0)
              </button>
              <p id="wrongbook-helper" className={`mt-2 text-xs leading-relaxed ${c.muted}`}>
                Tombol ini aktif setelah ada soal yang masuk antrean. Soal yang kosong/tidak
                dijawab tidak masuk antrean — hanya yang dijawab salah atau kurang optimal.
              </p>
            </>
          )}

          <div className={`mt-5 border-t pt-3 ${c.border}`}>
            <button
              onClick={openOnboardingTour}
              className={`inline-flex items-center gap-1.5 text-xs font-medium hover:underline ${c.muted}`}
            >
              <Compass className="w-3.5 h-3.5" /> Putar ulang tur pengenalan
            </button>
          </div>
        </div>
      </div>

      {/* Highlight Latest Diagnostic Weakness (if user has completed at least 1 test) */}
      {diagnostics && activeAttempt && (
        <div className={`border rounded-lg p-5 ${c.surface}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3 mb-4 border-[#E4E4E0] dark:border-[#2A2A27]">
            <div>
              <div className={`text-[11px] font-semibold uppercase tracking-wider ${c.muted}`}>
                Diagnostik Terakhir · {activeAttempt.date}
              </div>
              <h2 className="font-bold text-base mt-0.5">{activeAttempt.title}</h2>
            </div>
            <button
              onClick={() => setTab('evaluasi')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14533C] dark:text-[#34D399] hover:underline"
            >
              Lihat Laporan Lengkap <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {diagnostics.rankedSubtopics.slice(0, 3).map((s) => (
              <div key={s.subtopic} className={`border rounded-md p-3.5 ${c.surfaceSub}`}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold">{s.subtopic}</span>
                  <span
                    className={`font-bold tabular-nums ${
                      s.pct < 60
                        ? 'text-[#991B1B] dark:text-[#F87171]'
                        : s.pct < 80
                          ? 'text-[#B45309] dark:text-[#F59E0B]'
                          : 'text-[#14533C] dark:text-[#34D399]'
                    }`}
                  >
                    {s.pct}% · {s.status}
                  </span>
                </div>
                <div className="h-1.5 rounded-sm bg-black/10 dark:bg-white/10 overflow-hidden mb-3">
                  <div
                    className={`h-full ${
                      s.pct < 60
                        ? 'bg-[#991B1B] dark:bg-[#F87171]'
                        : s.pct < 80
                          ? 'bg-[#B45309] dark:bg-[#F59E0B]'
                          : 'bg-[#14533C] dark:bg-[#34D399]'
                    }`}
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
                <button
                  onClick={() => jumpToDrillSubtopic(s.category, s.subtopic)}
                  className={`text-xs font-medium inline-flex items-center gap-1 hover:underline ${c.muted}`}
                >
                  Latih {s.subtopic} <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2024 vs 2026 Comparison Table */}
      <div className={`border rounded-lg overflow-hidden ${c.surface}`}>
        <div className={`px-5 py-3.5 border-b font-semibold text-sm ${c.border}`}>
          Perubahan Kisi-Kisi SKD: 2024 vs 2026
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr
                className={`border-b text-[11px] uppercase tracking-wider ${c.surfaceSub} ${c.muted}`}
              >
                <th className="py-2.5 px-5 font-semibold">Aspek</th>
                <th className="py-2.5 px-5 font-semibold">2024 (Lama)</th>
                <th className="py-2.5 px-5 font-semibold">2026 (KepmenPANRB 674/2026)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4E0] dark:divide-[#2A2A27]">
              {COMPARISON_2024_2026.map((row) => (
                <tr key={row.aspect}>
                  <td className="py-3 px-5 font-medium whitespace-nowrap">{row.aspect}</td>
                  <td className={`py-3 px-5 ${c.muted}`}>{row.old}</td>
                  <td className="py-3 px-5 font-medium">{row.now}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={`px-5 py-3 text-[11px] leading-relaxed border-t ${c.border} ${c.muted}`}>
            Sumber:{' '}
            <a
              href="https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              KepmenPANRB 674/2026 (JDIH KemenPANRB)
            </a>{' '}
            · terakhir diperiksa 23 Des 2026. SKDPrep adalah alat latihan mandiri, bukan situs resmi
            BKN/KemenPANRB. Format matriks pada soal latihan adalah interpretasi pola, belum ada
            contoh soal resmi.
          </p>
        </div>
      </div>
    </div>
  );
}
