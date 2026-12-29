import { useMemo, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Layers,
  Lightbulb,
  RotateCcw,
  Search,
  Shuffle,
} from 'lucide-react';
import { GLOSSARY } from '../data/glossary';
import type { GlossaryEntry } from '../data/glossary';
import { materialExtraById } from '../data/materialExtras';
import { STUDY_MATERIALS } from '../data/materials';
import { filterByQuery, normalize } from '../lib/search';
import type { Category, ThemeTokens } from '../types';

interface MateriViewProps {
  c: ThemeTokens;
  openMateri: string | null;
  setOpenMateri: Dispatch<SetStateAction<string | null>>;
  jumpToDrillSubtopic: (category: string, subtopic: string) => void;
}

const CATEGORIES: Array<'ALL' | Category> = ['ALL', 'TWK', 'TIU', 'TKP'];

function shuffled<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function MateriView({
  c,
  openMateri,
  setOpenMateri,
  jumpToDrillSubtopic,
}: MateriViewProps) {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<'ALL' | Category>('ALL');

  const materials = useMemo(() => {
    const byCat =
      cat === 'ALL' ? STUDY_MATERIALS : STUDY_MATERIALS.filter((m) => m.category === cat);
    return filterByQuery(byCat, query, (m) => [
      m.title,
      m.subtopic,
      m.category,
      m.summary,
      m.formula,
      m.trik,
      m.jebakan,
      ...m.keyPoints,
    ]);
  }, [cat, query]);

  // --- Glosarium ---
  const [glossQuery, setGlossQuery] = useState('');
  const [letter, setLetter] = useState<string>('ALL');
  const letters = useMemo(
    () =>
      Array.from(new Set(GLOSSARY.map((g) => normalize(g.term).charAt(0).toUpperCase()))).sort(),
    [],
  );
  const glossary = useMemo(() => {
    const byLetter =
      letter === 'ALL'
        ? GLOSSARY
        : GLOSSARY.filter((g) => normalize(g.term).charAt(0).toUpperCase() === letter);
    return filterByQuery(byLetter, glossQuery, (g) => [g.term, g.category, g.definition]).sort(
      (a, b) => a.term.localeCompare(b.term, 'id'),
    );
  }, [letter, glossQuery]);

  // --- Kartu kilat (flashcard) ---
  const [deck, setDeck] = useState<GlossaryEntry[]>(() => shuffled(GLOSSARY));
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState(0);
  const card = deck[0];

  const resetDeck = (source: GlossaryEntry[]) => {
    setDeck(shuffled(source));
    setMastered(0);
    setFlipped(false);
  };
  const markMastered = () => {
    setDeck((d) => d.slice(1));
    setMastered((n) => n + 1);
    setFlipped(false);
  };
  const repeatLater = () => {
    setDeck((d) => (d.length > 1 ? [...d.slice(1), d[0]] : d));
    setFlipped(false);
  };

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            Materi & Cheat Sheet 2026
          </h1>
          <p className={`text-sm mt-0.5 ${c.muted}`}>
            21 subtopik resmi KepmenPANRB 674/2026: ringkasan, poin kunci, langkah pengerjaan,
            contoh soal terbahas, trik cepat, dan jebakan yang sering menjatuhkan.
          </p>
        </div>

        {/* Pencarian + filter kategori */}
        <div
          className={`sticky top-16 z-30 border rounded-lg p-3 flex flex-wrap items-center gap-2 shadow-sm ${c.surface}`}
        >
          <div
            className={`flex min-h-11 items-center gap-2 px-3 py-2 rounded-md border flex-1 min-w-[200px] ${c.surfaceSub}`}
          >
            <Search className="w-3.5 h-3.5 opacity-60" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari materi, subtopik, atau kata kunci..."
              className="bg-transparent text-sm outline-none w-full py-1"
            />
          </div>
          <div className="flex gap-1">
            {CATEGORIES.map((k) => (
              <button
                key={k}
                onClick={() => setCat(k)}
                className={`min-h-10 px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
                  cat === k ? c.primaryBtn : c.surfaceSub
                }`}
              >
                {k === 'ALL' ? 'Semua' : k}
              </button>
            ))}
          </div>
          <div className={`text-xs font-medium tabular-nums ${c.muted}`}>
            {materials.length} / {STUDY_MATERIALS.length} materi
          </div>
        </div>

        <div className="space-y-2.5">
          {materials.length === 0 && (
            <div className={`border rounded-lg p-5 text-sm ${c.surface} ${c.muted}`}>
              Tidak ada materi yang cocok dengan "{query}". Coba kata kunci lain.
            </div>
          )}
          {materials.map((m) => {
            const open = openMateri === m.id;
            const extra = materialExtraById.get(m.id);
            return (
              <div key={m.id} className={`border rounded-lg overflow-hidden ${c.surface}`}>
                <button
                  onClick={() => setOpenMateri(open ? null : m.id)}
                  className="w-full min-h-14 px-5 py-4 flex items-center justify-between text-left gap-4"
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${c.muted}`}>
                      {m.category}
                    </span>
                    <span className="font-semibold text-sm sm:text-base">{m.title}</span>
                    <span className={`text-xs ${c.muted}`}>{m.subtopic}</span>
                    {m.isNew && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#991B1B]/10 text-[#991B1B] dark:text-[#F87171]">
                        {m.tag}
                      </span>
                    )}
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-90' : ''} ${c.muted}`}
                  />
                </button>
                {open && (
                  <div
                    className={`px-5 pb-6 pt-4 border-t space-y-4 text-sm leading-relaxed max-w-3xl ${c.border}`}
                  >
                    <p className={c.muted}>{m.summary}</p>
                    <ul className="list-disc list-outside pl-5 space-y-1.5">
                      {m.keyPoints.map((kp, i) => (
                        <li key={i}>{kp}</li>
                      ))}
                    </ul>
                    <div className={`p-3 rounded-md border font-medium ${c.surfaceSub}`}>
                      {m.formula}
                    </div>
                    {m.trik && (
                      <div className="p-3 rounded-md border border-[#14533C]/30 bg-[#14533C]/5 dark:border-[#34D399]/30 dark:bg-[#34D399]/5 flex gap-2">
                        <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-[#14533C] dark:text-[#34D399]" />
                        <p>
                          <span className="font-bold text-[#14533C] dark:text-[#34D399]">
                            Trik:{' '}
                          </span>
                          {m.trik}
                        </p>
                      </div>
                    )}
                    {m.jebakan && (
                      <div className="p-3 rounded-md border border-[#991B1B]/30 bg-[#991B1B]/5 dark:border-[#F87171]/30 dark:bg-[#F87171]/5 flex gap-2">
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#991B1B] dark:text-[#F87171]" />
                        <p>
                          <span className="font-bold text-[#991B1B] dark:text-[#F87171]">
                            Jebakan:{' '}
                          </span>
                          {m.jebakan}
                        </p>
                      </div>
                    )}
                    {extra && (
                      <>
                        <div>
                          <h3 className="font-bold">Langkah pengerjaan</h3>
                          <ol className="list-decimal list-outside pl-5 space-y-1.5 mt-1.5">
                            {extra.langkah.map((step, i) => (
                              <li key={i}>{step}</li>
                            ))}
                          </ol>
                        </div>
                        <div className={`p-3 rounded-md border space-y-2 ${c.surfaceSub}`}>
                          <h3 className="font-bold">Contoh soal</h3>
                          <p className="whitespace-pre-wrap">{extra.contoh.soal}</p>
                          <p className={c.muted}>
                            <span className="font-bold">Pembahasan: </span>
                            {extra.contoh.pembahasan}
                          </p>
                        </div>
                      </>
                    )}
                    <button
                      onClick={() => jumpToDrillSubtopic(m.category, m.subtopic)}
                      className="text-xs font-semibold text-[#14533C] dark:text-[#34D399] inline-flex items-center gap-1 hover:underline"
                    >
                      Latih soal {m.subtopic} di Bank Soal <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* --- Glosarium + Kartu Kilat --- */}
      <div className={`space-y-5 border-t pt-10 ${c.border}`}>
        <div>
          <h2 className="text-lg sm:text-xl font-bold tracking-tight inline-flex items-center gap-2">
            <BookOpen className="w-5 h-5" /> Glosarium SKD
          </h2>
          <p className={`text-sm mt-0.5 ${c.muted}`}>
            {GLOSSARY.length} istilah TWK, TIU, TKP, dan seleksi CPNS. Cari, telusuri A–Z, atau
            hafalkan lewat kartu kilat.
          </p>
        </div>

        {/* Kartu kilat */}
        <div className={`border rounded-lg p-5 space-y-4 ${c.surface}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-semibold text-sm inline-flex items-center gap-2">
              <Layers className="w-4 h-4" /> Kartu Kilat
            </div>
            <div className={`text-xs font-medium tabular-nums ${c.muted}`}>
              Sudah paham {mastered} · tersisa {deck.length}
            </div>
          </div>
          <div className={`h-1.5 rounded-full overflow-hidden ${c.surfaceSub}`}>
            <div
              className="h-full bg-[#14533C] dark:bg-[#34D399] transition-all"
              style={{
                width: `${mastered + deck.length > 0 ? (mastered / (mastered + deck.length)) * 100 : 0}%`,
              }}
            />
          </div>
          {card ? (
            <>
              <button
                onClick={() => setFlipped((f) => !f)}
                className={`w-full min-h-[140px] rounded-lg border p-6 text-center flex flex-col items-center justify-center gap-2 ${c.surfaceSub}`}
                aria-label="Balik kartu"
              >
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${c.surface}`}
                >
                  {card.category}
                </span>
                {flipped ? (
                  <>
                    <span className="font-bold text-base">{card.term}</span>
                    <span className={`text-sm leading-relaxed max-w-xl ${c.muted}`}>
                      {card.definition}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-bold text-xl">{card.term}</span>
                    <span className={`text-xs ${c.muted}`}>Ketuk kartu untuk melihat arti</span>
                  </>
                )}
              </button>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={repeatLater}
                  className={`inline-flex min-h-11 items-center gap-1.5 px-4 py-2.5 rounded-md border text-sm font-semibold ${c.surfaceSub}`}
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Ulangi nanti
                </button>
                <button
                  onClick={markMastered}
                  className={`inline-flex min-h-11 items-center gap-1.5 px-4 py-2.5 rounded-md text-sm font-semibold ${c.primaryBtn}`}
                >
                  <Check className="w-3.5 h-3.5" /> Sudah paham
                </button>
                <button
                  onClick={() => resetDeck(GLOSSARY)}
                  className={`inline-flex min-h-11 items-center gap-1.5 px-4 py-2.5 rounded-md border text-sm font-semibold ${c.surfaceSub}`}
                >
                  <Shuffle className="w-3.5 h-3.5" /> Acak ulang
                </button>
              </div>
            </>
          ) : (
            <div className="text-center space-y-3 py-4">
              <p className="font-semibold text-sm">
                Semua {mastered} kartu sudah paham. Kerja bagus!
              </p>
              <button
                onClick={() => resetDeck(GLOSSARY)}
                className={`inline-flex min-h-11 items-center gap-1.5 px-4 py-2.5 rounded-md text-sm font-semibold ${c.primaryBtn}`}
              >
                <Shuffle className="w-3.5 h-3.5" /> Mulai lagi
              </button>
            </div>
          )}
        </div>

        {/* Cari + A-Z */}
        <div className={`border rounded-lg p-3 space-y-2 ${c.surface}`}>
          <div
            className={`flex min-h-11 items-center gap-2 px-3 py-2 rounded-md border ${c.surfaceSub}`}
          >
            <Search className="w-3.5 h-3.5 opacity-60" />
            <input
              value={glossQuery}
              onChange={(e) => setGlossQuery(e.target.value)}
              placeholder="Cari istilah atau arti..."
              className="bg-transparent text-sm outline-none w-full py-1"
            />
            <span className={`text-xs tabular-nums shrink-0 ${c.muted}`}>{glossary.length}</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {['ALL', ...letters].map((l) => (
              <button
                key={l}
                onClick={() => setLetter(l)}
                className={`min-h-9 min-w-9 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  letter === l ? c.primaryBtn : c.surfaceSub
                }`}
              >
                {l === 'ALL' ? 'Semua' : l}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {glossary.length === 0 && (
            <div className={`border rounded-lg p-5 text-sm sm:col-span-2 ${c.surface} ${c.muted}`}>
              Tidak ada istilah yang cocok. Coba kata kunci atau huruf lain.
            </div>
          )}
          {glossary.map((g) => (
            <div key={g.term} className={`border rounded-lg p-5 space-y-1.5 ${c.surface}`}>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm">{g.term}</span>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${c.surfaceSub}`}
                >
                  {g.category}
                </span>
              </div>
              <p className={`text-sm leading-relaxed ${c.muted}`}>{g.definition}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
