import type { Dispatch, SetStateAction } from 'react';
import { Bookmark, BookmarkCheck, ChevronDown, Search } from 'lucide-react';
import MatrixGridSVG from '../components/MatrixGrid';
import QuestionFigure, { FigureOption } from '../components/QuestionFigure';
import QuestionVisual from '../components/QuestionVisual';
import { QUESTION_BANK } from '../data/questions';
import { filterByQuery } from '../lib/search';
import type { Question, ThemeTokens } from '../types';

interface BankSoalViewProps {
  c: ThemeTokens;
  bookmarks: string[];
  bankCat: string;
  setBankCat: Dispatch<SetStateAction<string>>;
  bankSubtopic: string;
  setBankSubtopic: Dispatch<SetStateAction<string>>;
  bankSearch: string;
  setBankSearch: Dispatch<SetStateAction<string>>;
  bankOnlyBookmark: boolean;
  setBankOnlyBookmark: Dispatch<SetStateAction<boolean>>;
  practiceAnswers: Record<string, number>;
  setPracticeAnswers: Dispatch<SetStateAction<Record<string, number>>>;
  openExplain: Record<string, boolean>;
  setOpenExplain: Dispatch<SetStateAction<Record<string, boolean>>>;
  toggleBookmark: (qId: string) => void;
  allSubtopics: string[];
  filteredBank: Question[];
}

export default function BankSoalView({
  c,
  bookmarks,
  bankCat,
  setBankCat,
  bankSubtopic,
  setBankSubtopic,
  bankSearch,
  setBankSearch,
  bankOnlyBookmark,
  setBankOnlyBookmark,
  practiceAnswers,
  setPracticeAnswers,
  openExplain,
  setOpenExplain,
  toggleBookmark,
  allSubtopics,
  filteredBank,
}: BankSoalViewProps) {
  const searching = bankSearch.trim().length > 0;
  const displayed = searching
    ? filterByQuery(
        QUESTION_BANK.filter(
          (q) =>
            (bankCat === 'ALL' || q.category === bankCat) &&
            (bankSubtopic === 'ALL' || q.subtopic === bankSubtopic) &&
            (!bankOnlyBookmark || bookmarks.includes(q.id)),
        ),
        bankSearch,
        (q) => [q.question, q.subtopic, q.category, q.explanation, ...q.options],
      )
    : filteredBank;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Bank Soal HOTS</h1>
          <p className={`text-sm mt-0.5 ${c.muted}`}>
            330 soal orisinal, 3 paket penuh (90 TWK · 105 TIU · 135 TKP) lengkap dengan pembahasan
            instan dan bookmark lokal.
          </p>
        </div>
        <div className={`text-xs font-medium tabular-nums ${c.muted}`}>
          Menampilkan {displayed.length} / {QUESTION_BANK.length} soal
        </div>
      </div>

      {/* Filter Bar */}
      <div
        className={`sticky top-[4.25rem] z-20 flex flex-wrap items-center gap-2 rounded-lg border p-3 shadow-sm ${c.surface}`}
      >
        <div className="flex gap-1">
          {['ALL', 'TWK', 'TIU', 'TKP'].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setBankCat(cat);
                setBankSubtopic('ALL');
              }}
              className={`min-h-10 rounded-md px-3.5 text-sm font-medium transition-colors ${
                bankCat === cat ? c.primaryBtn : c.surfaceSub
              }`}
            >
              {cat === 'ALL' ? 'Semua' : cat}
            </button>
          ))}
        </div>

        <select
          value={bankSubtopic}
          onChange={(e) => setBankSubtopic(e.target.value)}
          className={`min-h-10 rounded-md border px-2.5 text-sm outline-none ${c.surfaceSub}`}
        >
          <option value="ALL">Semua Sub-materi</option>
          {allSubtopics.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>

        <div
          className={`flex min-h-10 min-w-[180px] flex-1 items-center gap-1.5 rounded-md border px-3 ${c.surfaceSub}`}
        >
          <Search className="w-3.5 h-3.5 opacity-60" />
          <input
            value={bankSearch}
            onChange={(e) => setBankSearch(e.target.value)}
            placeholder="Cari soal, subtopik, atau kata kunci..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <button
          onClick={() => setBankOnlyBookmark((v) => !v)}
          className={`inline-flex min-h-10 items-center gap-1.5 rounded-md border px-3.5 text-sm font-medium ${
            bankOnlyBookmark ? 'border-[#B45309] text-[#B45309] bg-[#B45309]/10' : c.surfaceSub
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" /> Tersimpan ({bookmarks.length})
        </button>
      </div>

      {/* Question List */}
      <div className="space-y-5">
        {displayed.length === 0 && (
          <div className={`border rounded-lg p-5 text-sm ${c.surface} ${c.muted}`}>
            Tidak ada soal yang cocok dengan filter/pencarian ini. Coba longgarkan filter atau kata
            kunci lain.
          </div>
        )}
        {displayed.map((q) => {
          const chosen = practiceAnswers[q.id];
          const isSaved = bookmarks.includes(q.id);
          const showExp = !!openExplain[q.id] || chosen !== undefined;

          return (
            <div key={q.id} className={`space-y-4 rounded-lg border p-5 sm:p-6 ${c.surface}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold uppercase tracking-wider">{q.category}</span>
                  <span className={c.muted}>· {q.subtopic}</span>
                </div>
                <button
                  onClick={() => toggleBookmark(q.id)}
                  className={`flex min-h-10 min-w-10 items-center justify-center rounded-md hover:bg-black/5 dark:hover:bg-white/5 ${isSaved ? 'text-[#B45309] dark:text-[#F59E0B]' : c.muted}`}
                  aria-label="Bookmark soal"
                >
                  {isSaved ? (
                    <BookmarkCheck className="w-4 h-4" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )}
                </button>
              </div>

              {!q.figure && !q.matrix && (
                <QuestionVisual question={q} darkMode={c.svgStroke !== '#1A1A18'} />
              )}

              <p className="max-w-3xl whitespace-pre-line text-[15px] leading-relaxed">
                {q.question}
              </p>

              {q.matrix && (
                <div className={`border rounded-md p-2 ${c.surfaceSub}`}>
                  <MatrixGridSVG
                    cells={q.matrix}
                    strokeColor={c.svgStroke}
                    accentColor={c.svgAccent}
                  />
                </div>
              )}

              {q.figure && (
                <div className={`border rounded-md p-2 ${c.surfaceSub}`}>
                  <QuestionFigure
                    spec={q.figure}
                    strokeColor={c.svgStroke}
                    accentColor={c.svgAccent}
                  />
                </div>
              )}

              <div className="space-y-2">
                {q.options.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isPicked = chosen === idx;
                  const isRight = q.category === 'TKP' ? q.scores?.[idx] === 5 : q.correct === idx;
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
                      onClick={() => setPracticeAnswers((p) => ({ ...p, [q.id]: idx }))}
                      className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-md border p-3.5 text-left text-sm transition-colors ${style}`}
                    >
                      <span>
                        <strong className="mr-2">{letter}.</strong>
                        {q.figure?.optionFigures?.[idx] ? (
                          <>
                            <FigureOption
                              cell={q.figure.optionFigures[idx] ?? {}}
                              strokeColor={c.svgStroke}
                            />
                            <span className="sr-only">{opt}</span>
                          </>
                        ) : (
                          opt
                        )}
                      </span>
                      {chosen !== undefined && q.category === 'TKP' && (
                        <span className="shrink-0 font-mono text-[11px] font-bold tabular-nums px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10">
                          {q.scores?.[idx]}p
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-1">
                <button
                  onClick={() => setOpenExplain((p) => ({ ...p, [q.id]: !p[q.id] }))}
                  className={`inline-flex min-h-10 items-center gap-1 text-sm font-medium hover:underline ${c.muted}`}
                >
                  {showExp ? 'Sembunyikan' : 'Lihat'} Pembahasan{' '}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${showExp ? 'rotate-180' : ''}`}
                  />
                </button>
                {showExp && (
                  <div
                    className={`mt-2 max-w-3xl rounded-md border p-4 text-sm leading-relaxed ${c.surfaceSub}`}
                  >
                    {q.explanation}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
