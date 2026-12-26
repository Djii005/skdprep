// Soal harian deterministik + streak + countdown SKD.
// Seleksi soal: hash FNV-1a dari tanggal -> PRNG mulberry32 -> shuffle
// stabil -> round-robin antar kategori agar TWK/TIU/TKP tercampur.
// (Logika seed diadaptasi dari konsultasi Gemini Helium, diverifikasi lokal.)
import type { Question } from '../types';

export const DAILY_COUNT = 10;

const KEYS = {
  state: 'skdprep_daily_state',
  streak: 'skdprep_daily_streak',
} as const;

/** Kunci tanggal lokal YYYY-MM-DD (bukan UTC, agar pergantian hari lokal). */
export function dateKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function hashSeed(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = out[i] as T;
    out[i] = out[j] as T;
    out[j] = tmp;
  }
  return out;
}

/**
 * Pilih `count` soal untuk tanggal tertentu. Deterministik: tanggal sama
 * + bank sama = soal sama untuk semua pengguna. Bank diurutkan per id dulu
 * agar urutan sumber tidak memengaruhi hasil.
 */
export function selectDailyQuestions(
  bank: readonly Question[],
  key: string,
  count: number = DAILY_COUNT,
): Question[] {
  const rng = mulberry32(hashSeed(key));
  const canonical = [...bank].sort((a, b) => a.id.localeCompare(b.id));
  const buckets = new Map<string, Question[]>();
  for (const q of shuffle(canonical, rng)) {
    const list = buckets.get(q.category);
    if (list) list.push(q);
    else buckets.set(q.category, [q]);
  }
  const order = shuffle([...buckets.keys()].sort(), rng);
  const selected: Question[] = [];
  const target = Math.min(Math.max(0, count), bank.length);
  for (let round = 0; selected.length < target; round++) {
    let added = false;
    for (const cat of order) {
      const bucket = buckets.get(cat);
      if (bucket && round < bucket.length) {
        selected.push(bucket[round] as Question);
        added = true;
        if (selected.length === target) break;
      }
    }
    if (!added) break;
  }
  return selected;
}

/** Poin satu jawaban: TKP sesuai skor opsi (1-5), TWK/TIU benar 5 salah 0. */
export function dailyEarned(q: Question, answer: number | undefined): number {
  if (answer === undefined) return 0;
  if (q.category === 'TKP') return q.scores?.[answer] ?? 0;
  return answer === q.correct ? 5 : 0;
}

// ------------------------------------------------------------- penyimpanan
export interface DailyState {
  date: string;
  answers: Record<string, number>;
}

export interface DailyStreak {
  count: number;
  lastCompleted: string | null;
}

export function loadDailyState(today: string): DailyState {
  try {
    const raw = localStorage.getItem(KEYS.state);
    if (raw) {
      const parsed = JSON.parse(raw) as DailyState;
      if (parsed.date === today && parsed.answers) return parsed;
    }
  } catch {}
  return { date: today, answers: {} };
}

export function saveDailyState(state: DailyState): void {
  try {
    localStorage.setItem(KEYS.state, JSON.stringify(state));
  } catch {}
}

export function loadStreak(): DailyStreak {
  try {
    const raw = localStorage.getItem(KEYS.streak);
    if (raw) {
      const parsed = JSON.parse(raw) as DailyStreak;
      if (typeof parsed.count === 'number') return parsed;
    }
  } catch {}
  return { count: 0, lastCompleted: null };
}

function shiftDateKey(key: string, days: number): string {
  const [y, m, d] = key.split('-').map(Number);
  return dateKey(new Date(y as number, (m as number) - 1, (d as number) + days));
}

/** Streak yang masih hidup: selesai hari ini atau kemarin. */
export function effectiveStreak(streak: DailyStreak, today: string): number {
  if (streak.lastCompleted === today || streak.lastCompleted === shiftDateKey(today, -1)) {
    return streak.count;
  }
  return 0;
}

/** Catat penyelesaian hari ini; idempoten untuk hari yang sama. */
export function recordDailyCompletion(today: string): DailyStreak {
  const prev = loadStreak();
  if (prev.lastCompleted === today) return prev;
  const next: DailyStreak = {
    count: prev.lastCompleted === shiftDateKey(today, -1) ? prev.count + 1 : 1,
    lastCompleted: today,
  };
  try {
    localStorage.setItem(KEYS.streak, JSON.stringify(next));
  } catch {}
  return next;
}

// --------------------------------------------------------------- countdown
export interface SkdCountdown {
  state: 'before' | 'during' | 'after';
  days: number;
}

/** Jendela SKD CPNS 2026: 2-21 Februari 2027. */
export function skdCountdown(today: string = dateKey()): SkdCountdown {
  const start = '2027-02-02';
  const end = '2027-02-21';
  const toDays = (key: string) => {
    const [y, m, d] = key.split('-').map(Number);
    return Math.round(Date.UTC(y as number, (m as number) - 1, d as number) / 86_400_000);
  };
  if (today < start) return { state: 'before', days: toDays(start) - toDays(today) };
  if (today <= end) return { state: 'during', days: toDays(end) - toDays(today) };
  return { state: 'after', days: 0 };
}
