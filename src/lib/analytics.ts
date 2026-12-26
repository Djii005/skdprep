// Analitik turunan untuk Evaluasi: akurasi per sub-materi (radar),
// tren skor antar-percobaan, dan analisis kecepatan/kesalahan.
// Fungsi murni dari Attempt — tanpa dependensi eksternal.
import type { Attempt, Category } from '../types';

export interface SubtopicAccuracy {
  subtopic: string;
  category: Category;
  earned: number;
  max: number;
  total: number;
  /** 0-100, earned/max (TKP: poin diperoleh dari maks 5 per soal). */
  pct: number;
}

/** Akurasi per sub-materi, terlemah -> terkuat. */
export function subtopicAccuracy(attempt: Attempt): SubtopicAccuracy[] {
  const map = new Map<string, SubtopicAccuracy>();
  for (const d of attempt.details) {
    const q = d.question;
    const key = `${q.category}:${q.subtopic}`;
    const cur =
      map.get(key) ??
      ({
        subtopic: q.subtopic,
        category: q.category,
        earned: 0,
        max: 0,
        total: 0,
        pct: 0,
      } as SubtopicAccuracy);
    cur.earned += d.earned;
    cur.max += 5;
    cur.total += 1;
    map.set(key, cur);
  }
  return [...map.values()]
    .map((s) => ({ ...s, pct: s.max > 0 ? Math.round((s.earned / s.max) * 100) : 0 }))
    .sort((a, b) => a.pct - b.pct || a.subtopic.localeCompare(b.subtopic));
}

export interface TrendPoint {
  id: number;
  date: string;
  title: string;
  /** Skor dinormalisasi ke skala 550 agar antar-paket sebanding. */
  projTotal: number;
}

export interface TrendSummary {
  points: TrendPoint[];
  best: number;
  average: number;
  latest: number;
}

/** Tren kronologis (id percobaan menaik = urutan pengerjaan). */
export function trendSummary(history: Attempt[]): TrendSummary {
  const points = [...history]
    .sort((a, b) => a.id - b.id)
    .map((h) => ({
      id: h.id,
      date: h.date,
      title: h.title,
      projTotal: h.totalMax > 0 ? Math.round((h.totalScore / h.totalMax) * 550) : 0,
    }));
  const best = points.reduce((m, p) => Math.max(m, p.projTotal), 0);
  const average =
    points.length > 0
      ? Math.round(points.reduce((sum, p) => sum + p.projTotal, 0) / points.length)
      : 0;
  return { points, best, average, latest: points[points.length - 1]?.projTotal ?? 0 };
}

export interface SpeedAnalysis {
  /** Rata-rata detik per soal terjawab, per kategori (0 bila tidak ada). */
  avgSecByCategory: Record<Category, number>;
  answeredByCategory: Record<Category, number>;
  /** Salah dan dijawab <10 detik (terburu-buru). */
  rushedWrong: number;
  /** Salah setelah >90 detik (terjebak). */
  trappedWrong: number;
  unanswered: number;
}

export function speedAnalysis(attempt: Attempt): SpeedAnalysis {
  const timeSum: Record<Category, number> = { TWK: 0, TIU: 0, TKP: 0 };
  const answered: Record<Category, number> = { TWK: 0, TIU: 0, TKP: 0 };
  let rushedWrong = 0;
  let trappedWrong = 0;
  let unanswered = 0;

  for (const d of attempt.details) {
    const cat = d.question.category;
    if (d.userAns === undefined) {
      unanswered += 1;
      continue;
    }
    answered[cat] += 1;
    timeSum[cat] += d.timeSpentSec || 0;
    if (!d.isPerfect) {
      const t = d.timeSpentSec || 0;
      if (t > 0 && t < 10) rushedWrong += 1;
      if (t > 90) trappedWrong += 1;
    }
  }

  const avg = (cat: Category) => (answered[cat] > 0 ? Math.round(timeSum[cat] / answered[cat]) : 0);
  return {
    avgSecByCategory: { TWK: avg('TWK'), TIU: avg('TIU'), TKP: avg('TKP') },
    answeredByCategory: answered,
    rushedWrong,
    trappedWrong,
    unanswered,
  };
}
