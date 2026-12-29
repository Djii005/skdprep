import { useEffect, useRef, useState } from 'react';
import type { Dispatch, PointerEvent, SetStateAction } from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Eraser,
  Flag,
  HelpCircle,
  LogOut,
  Pencil,
  Timer,
  X,
} from 'lucide-react';
import MatrixGridSVG from '../components/MatrixGrid';
import QuestionFigure, { FigureOption } from '../components/QuestionFigure';
import QuestionVisual from '../components/QuestionVisual';
import { fmtClock } from '../lib/format';
import type { Question, ThemeTokens } from '../types';

interface CatExamViewProps {
  c: ThemeTokens;
  darkMode: boolean;
  examTitle: string;
  examQuestions: Question[];
  currentIdx: number;
  currentQ: Question;
  answers: Record<string, number>;
  setAnswers: Dispatch<SetStateAction<Record<string, number>>>;
  flagged: Record<string, boolean>;
  setFlagged: Dispatch<SetStateAction<Record<string, boolean>>>;
  timeLeft: number;
  showConfirmModal: boolean;
  setShowConfirmModal: Dispatch<SetStateAction<boolean>>;
  navigateExamQuestion: (nextIdx: number) => void;
  submitExam: () => void;
  /** Keluar ujian: save=true simpan draft untuk dilanjutkan, false buang sesi. */
  onExitExam: (save: boolean) => void;
}

export default function CatExamView({
  c,
  darkMode,
  examTitle,
  examQuestions,
  currentIdx,
  currentQ,
  answers,
  setAnswers,
  flagged,
  setFlagged,
  timeLeft,
  showConfirmModal,
  setShowConfirmModal,
  navigateExamQuestion,
  submitExam,
  onExitExam,
}: CatExamViewProps) {
  // Anti-cheat ringan: hitung perpindahan tab selama ujian (peringatan saja,
  // tanpa auto-submit — ini aplikasi belajar mandiri).
  const [tabSwitches, setTabSwitches] = useState(0);
  const [warningDismissedAt, setWarningDismissedAt] = useState(0);
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) setTabSwitches((n) => n + 1);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Scratchpad/coretan: canvas overlay semi-transparan untuk hitung-hitungan.
  // Tetap terpasang saat tertutup agar coretan tidak hilang.
  const [scratchOpen, setScratchOpen] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  useEffect(() => {
    if (!showExitModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowExitModal(false);
      // Cegah shortcut A-E/1-5/R/panah mengubah jawaban di balik modal.
      if (e.key !== 'Tab') e.stopPropagation();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [showExitModal]);
  const [navOpen, setNavOpen] = useState(false);
  // Kelompok navigator per subtes (run kategori berurutan).
  const navGroups: { category: string; start: number; end: number }[] = [];
  examQuestions.forEach((q, idx) => {
    const last = navGroups[navGroups.length - 1];
    if (last && last.category === q.category) last.end = idx;
    else navGroups.push({ category: q.category, start: idx, end: idx });
  });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const scratchPos = (e: PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };
  const scratchDown = (e: PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    lastPosRef.current = scratchPos(e);
  };
  const scratchMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPosRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const pos = scratchPos(e);
    ctx.strokeStyle = darkMode ? '#34D399' : '#14533C';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    lastPosRef.current = pos;
  };
  const scratchUp = () => {
    drawingRef.current = false;
    lastPosRef.current = null;
  };
  const clearScratch = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Slim CAT Header */}
      <header
        className={`sticky top-0 z-30 h-14 px-4 sm:px-6 border-b flex items-center justify-between ${c.surface}`}
      >
        <div className="flex flex-1 items-center gap-2 sm:gap-3 min-w-0">
          <span
            className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider border ${
              currentQ.category === 'TWK'
                ? 'border-[#14533C]/40 text-[#14533C] dark:text-[#34D399]'
                : currentQ.category === 'TIU'
                  ? 'border-[#1E3A5F]/40 text-[#1E3A5F] dark:text-[#60A5FA]'
                  : 'border-[#B45309]/40 text-[#B45309] dark:text-[#F59E0B]'
            }`}
          >
            {currentQ.category}
          </span>
          <span className="hidden truncate text-sm font-semibold sm:inline">{examTitle}</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            onClick={() => setShowExitModal(true)}
            aria-label="Keluar dari ujian"
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-md border px-2.5 text-xs font-semibold transition-colors ${c.surfaceSub}`}
          >
            <LogOut className="w-3.5 h-3.5" /> Keluar
          </button>
          <button
            onClick={() => setScratchOpen((v) => !v)}
            aria-pressed={scratchOpen}
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors ${
              scratchOpen
                ? 'bg-[#14533C] border-[#14533C] text-white dark:bg-[#34D399] dark:border-[#34D399] dark:text-[#0B1F17]'
                : c.surfaceSub
            }`}
          >
            <Pencil className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Coretan</span>
          </button>
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-mono text-sm font-bold tabular-nums ${
              timeLeft <= 300
                ? 'border-[#991B1B] text-[#991B1B] bg-[#991B1B]/10 dark:border-[#F87171] dark:text-[#F87171]'
                : `${c.surfaceSub}`
            }`}
          >
            <Timer className="w-3.5 h-3.5" />
            {fmtClock(timeLeft)}
          </div>
          <button
            onClick={() => setShowConfirmModal(true)}
            className="min-h-10 rounded-md border border-[#991B1B]/50 px-3.5 text-xs font-semibold text-[#991B1B] transition-colors hover:bg-[#991B1B]/10 dark:border-[#F87171]/50 dark:text-[#F87171]"
          >
            Selesai
          </button>
        </div>
      </header>

      {/* Hairline Progress Bar */}
      <div className="w-full h-1 bg-black/5 dark:bg-white/5">
        <div
          className="h-full bg-[#14533C] dark:bg-[#34D399] transition-all"
          style={{
            width: `${Math.round((Object.keys(answers).length / examQuestions.length) * 100)}%`,
          }}
        />
      </div>

      <p
        className={`border-b px-4 sm:px-6 py-1.5 text-center text-[11px] leading-relaxed ${c.muted}`}
      >
        Mode ujian seperti CAT asli: benar/salah, jumlah benar &amp; skor baru muncul setelah Kirim
        Jawaban (tombol Selesai).
      </p>

      {tabSwitches > warningDismissedAt && (
        <div className="border-b border-[#B45309]/50 bg-[#B45309]/10 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium text-[#92400E] dark:text-[#F59E0B] inline-flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            Peringatan: berpindah tab terdeteksi ({Math.min(tabSwitches, 3)}/3).
            {tabSwitches >= 3
              ? ' Di CAT BKN asli ini bisa menggugurkan ujian — tetap fokus di halaman ini.'
              : ' Di CAT BKN asli, berpindah tab dibatasi.'}
          </p>
          <button
            onClick={() => setWarningDismissedAt(tabSwitches)}
            aria-label="Tutup peringatan"
            className="shrink-0 p-1 rounded hover:bg-[#B45309]/20 transition-colors"
          >
            <X className="w-4 h-4 text-[#92400E] dark:text-[#F59E0B]" />
          </button>
        </div>
      )}

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid lg:grid-cols-4 gap-6">
        {/* Question Column */}
        <div className="lg:col-span-3 space-y-4">
          <div className={`border rounded-lg p-5 sm:p-7 ${c.surface}`}>
            <div className={`flex items-center justify-between border-b pb-3 mb-5 ${c.border}`}>
              <div className="font-bold text-sm tabular-nums">
                Soal {currentIdx + 1}{' '}
                <span className={`font-normal ${c.muted}`}>/ {examQuestions.length}</span>
              </div>
              <span className={`text-xs font-medium ${c.muted}`}>{currentQ.subtopic}</span>
            </div>

            {!currentQ.figure && !currentQ.matrix && (
              <QuestionVisual
                question={currentQ}
                darkMode={darkMode}
                className="mb-5 [&>svg]:max-h-36 [&>svg]:w-full"
              />
            )}

            <p className="mb-5 max-w-3xl whitespace-pre-line text-base leading-relaxed">
              {currentQ.question}
            </p>

            {currentQ.matrix && (
              <div className={`border rounded-md p-3 mb-5 ${c.surfaceSub}`}>
                <MatrixGridSVG
                  cells={currentQ.matrix}
                  strokeColor={c.svgStroke}
                  accentColor={c.svgAccent}
                />
              </div>
            )}

            {currentQ.figure && (
              <div className={`border rounded-md p-3 mb-5 ${c.surfaceSub}`}>
                <QuestionFigure
                  spec={currentQ.figure}
                  strokeColor={c.svgStroke}
                  accentColor={c.svgAccent}
                />
              </div>
            )}

            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const letter = String.fromCharCode(65 + idx);
                const selected = answers[currentQ.id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setAnswers((p) => ({ ...p, [currentQ.id]: idx }))}
                    className={`flex min-h-14 w-full items-center gap-3 rounded-md border p-4 text-left transition-colors ${
                      selected
                        ? darkMode
                          ? 'border-[#34D399] bg-[#34D399]/10'
                          : 'border-[#14533C] bg-[#14533C]/5'
                        : `${c.border} hover:border-black/30 dark:hover:border-white/30`
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded text-xs font-bold flex items-center justify-center shrink-0 tabular-nums ${
                        selected
                          ? darkMode
                            ? 'bg-[#34D399] text-[#0B1F17]'
                            : 'bg-[#14533C] text-white'
                          : c.surfaceSub
                      }`}
                    >
                      {letter}
                    </span>
                    {currentQ.figure?.optionFigures?.[idx] ? (
                      <span className="text-[15px] leading-relaxed">
                        <FigureOption
                          cell={currentQ.figure.optionFigures[idx] ?? {}}
                          strokeColor={c.svgStroke}
                        />
                        <span className="sr-only">{opt}</span>
                      </span>
                    ) : (
                      <span className="text-[15px] leading-relaxed">{opt}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2">
              <button
                disabled={currentIdx === 0}
                onClick={() => navigateExamQuestion(currentIdx - 1)}
                className={`inline-flex items-center gap-1 min-h-11 px-4 rounded-md border text-sm font-medium disabled:opacity-40 ${c.surface}`}
              >
                <ChevronLeft className="w-4 h-4" /> Sebelumnya
              </button>
              <button
                onClick={() => setFlagged((p) => ({ ...p, [currentQ.id]: !p[currentQ.id] }))}
                className={`inline-flex items-center gap-1.5 min-h-11 px-4 rounded-md border text-sm font-medium ${
                  flagged[currentQ.id]
                    ? 'bg-[#B45309] border-[#B45309] text-white'
                    : 'border-[#B45309]/50 text-[#B45309] dark:text-[#F59E0B]'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {flagged[currentQ.id] ? 'Ditandai Ragu' : 'Ragu-ragu (R)'}
              </button>
            </div>

            <button
              onClick={() => {
                if (currentIdx < examQuestions.length - 1) navigateExamQuestion(currentIdx + 1);
                else setShowConfirmModal(true);
              }}
              className={`inline-flex items-center gap-1 min-h-11 px-5 rounded-md text-sm font-semibold ${c.primaryBtn}`}
            >
              {currentIdx < examQuestions.length - 1 ? 'Simpan & Lanjut' : 'Kumpulkan Ujian'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className={`text-[11px] ${c.muted}`}>
            Shortcut keyboard: <code className="font-mono">A–E</code> /{' '}
            <code className="font-mono">1–5</code> pilih jawaban ·{' '}
            <code className="font-mono">←/→</code> pindah soal ·{' '}
            <code className="font-mono">R</code> ragu-ragu.
          </div>
        </div>

        {/* Navigation Sidebar: berkelompok per subtes, collapsible di mobile */}
        <aside className={`h-fit rounded-lg border p-4 ${c.surface}`}>
          <button
            type="button"
            onClick={() => setNavOpen((v) => !v)}
            aria-expanded={navOpen}
            className="flex min-h-10 w-full items-center justify-between text-left lg:cursor-default"
          >
            <span className="text-sm font-semibold">Navigasi Nomor</span>
            <span className={`text-xs tabular-nums ${c.muted}`}>
              {Object.keys(answers).length}/{examQuestions.length} terjawab
              <span className="ml-2 lg:hidden">{navOpen ? 'Tutup' : 'Buka'}</span>
            </span>
          </button>
          <div className={`${navOpen ? 'block' : 'hidden'} lg:block`}>
            {navGroups.map((g) => (
              <div key={`${g.category}-${g.start}`} className="mt-4">
                <div
                  className={`mb-2 flex items-center justify-between border-t pt-3 text-xs font-semibold ${c.border}`}
                >
                  <span>
                    {g.category}{' '}
                    <span className={`font-normal tabular-nums ${c.muted}`}>
                      {g.start + 1}–{g.end + 1}
                    </span>
                  </span>
                  <span className={`font-normal tabular-nums ${c.muted}`}>
                    {
                      examQuestions
                        .slice(g.start, g.end + 1)
                        .filter((q) => answers[q.id] !== undefined).length
                    }
                    /{g.end - g.start + 1}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {examQuestions.slice(g.start, g.end + 1).map((q, i) => {
                    const idx = g.start + i;
                    const isAns = answers[q.id] !== undefined;
                    const isFlag = !!flagged[q.id];
                    const isAct = idx === currentIdx;
                    let cls = `${c.surfaceSub}`;
                    if (isFlag) cls = 'bg-[#B45309] border-[#B45309] text-white font-bold';
                    else if (isAns)
                      cls = darkMode
                        ? 'bg-[#34D399] border-[#34D399] text-[#0B1F17] font-bold'
                        : 'bg-[#14533C] border-[#14533C] text-white font-bold';
                    return (
                      <button
                        key={q.id}
                        onClick={() => navigateExamQuestion(idx)}
                        aria-label={`Soal ${idx + 1}`}
                        aria-current={isAct ? 'true' : undefined}
                        className={`h-10 rounded border text-xs tabular-nums transition-all ${cls} ${
                          isAct ? 'ring-2 ring-offset-1 ring-[#1E3A5F] dark:ring-[#60A5FA]' : ''
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <div
              className={`mt-4 space-y-1.5 border-t pt-3 text-xs tabular-nums ${c.border} ${c.muted}`}
            >
              <div className="flex justify-between">
                <span>Ragu-ragu</span>
                <span className="font-semibold text-[#B45309] dark:text-[#F59E0B]">
                  {Object.values(flagged).filter(Boolean).length}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Belum dijawab</span>
                <span className="font-semibold">
                  {examQuestions.length - Object.keys(answers).length}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Scratchpad Overlay */}
      <div
        className={`fixed inset-0 z-40 transition-opacity ${
          scratchOpen ? 'opacity-100' : 'invisible opacity-0 pointer-events-none'
        }`}
        aria-hidden={!scratchOpen}
      >
        <canvas
          ref={canvasRef}
          onPointerDown={scratchDown}
          onPointerMove={scratchMove}
          onPointerUp={scratchUp}
          onPointerCancel={scratchUp}
          className="absolute inset-0 w-full h-full touch-none cursor-crosshair bg-white/40 dark:bg-black/40"
        />
        <div
          className={`absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 border rounded-full px-3 py-2 shadow-lg ${c.surface}`}
        >
          <span className={`text-xs font-semibold px-1 ${c.muted}`}>Coretan</span>
          <button
            onClick={clearScratch}
            className={`inline-flex min-h-10 items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold ${c.surfaceSub}`}
          >
            <Eraser className="w-3.5 h-3.5" /> Hapus
          </button>
          <button
            onClick={() => setScratchOpen(false)}
            className={`inline-flex min-h-10 items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${c.primaryBtn}`}
          >
            <X className="w-3.5 h-3.5" /> Tutup
          </button>
        </div>
      </div>

      {/* Confirm Submit Modal */}
      {showConfirmModal && (
        <div className="backdrop-enter fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Konfirmasi kumpulkan ujian"
            className={`modal-enter max-w-sm w-full border rounded-lg p-5 space-y-4 ${c.surface}`}
          >
            <div className="flex items-center gap-2 font-bold text-base">
              <HelpCircle className="w-5 h-5 text-[#B45309] dark:text-[#F59E0B]" />
              Kirim Jawaban?
            </div>
            <p className={`text-sm leading-relaxed ${c.muted}`}>
              Terjawab <strong className="tabular-nums">{Object.keys(answers).length}</strong> dari{' '}
              <strong className="tabular-nums">{examQuestions.length}</strong> soal · belum dijawab{' '}
              <strong className="tabular-nums">
                {examQuestions.length - Object.keys(answers).length}
              </strong>
              {Object.values(flagged).filter(Boolean).length > 0 &&
                ` · ${Object.values(flagged).filter(Boolean).length} ditandai ragu-ragu`}
              . Setelah dikirim, jumlah benar, skor, dan pembahasan akan ditampilkan.
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className={`min-h-11 px-4 rounded-md border text-sm font-semibold ${c.surfaceSub}`}
              >
                Batal
              </button>
              <button
                onClick={submitExam}
                className={`min-h-11 px-4 rounded-md text-sm font-semibold ${c.primaryBtn}`}
              >
                Ya, Kirim &amp; Lihat Hasil
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Exit Modal */}
      {showExitModal && (
        <div className="backdrop-enter fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Konfirmasi keluar ujian"
            className={`modal-enter max-w-sm w-full border rounded-lg p-5 space-y-4 ${c.surface}`}
          >
            <div className="flex items-center gap-2 font-bold text-base">
              <LogOut className="w-5 h-5 text-[#B45309] dark:text-[#F59E0B]" />
              Keluar dari ujian?
            </div>
            <p className={`text-sm leading-relaxed ${c.muted}`}>
              Terjawab <strong className="tabular-nums">{Object.keys(answers).length}</strong> dari{' '}
              <strong className="tabular-nums">{examQuestions.length}</strong> soal · sisa waktu{' '}
              <strong className="tabular-nums">{fmtClock(timeLeft)}</strong>. Timer berhenti selama
              kamu keluar.
            </p>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => onExitExam(true)}
                className={`min-h-11 w-full rounded-md px-4 text-sm font-semibold ${c.primaryBtn}`}
              >
                Simpan &amp; Keluar (bisa dilanjutkan)
              </button>
              <button
                onClick={() => onExitExam(false)}
                className="min-h-11 w-full rounded-md border border-[#991B1B]/50 px-4 text-sm font-semibold text-[#991B1B] transition-colors hover:bg-[#991B1B]/10 dark:border-[#F87171]/50 dark:text-[#F87171]"
              >
                Buang Sesi Ini
              </button>
              <button
                onClick={() => setShowExitModal(false)}
                className={`min-h-11 w-full rounded-md border px-4 text-sm font-semibold ${c.surfaceSub}`}
              >
                Batal, Lanjut Mengerjakan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
