// Proyeksi skor SATU-SATUNYA yang dipakai header hasil & tren Evaluasi.
//
// Setiap kategori diekstrapolasi ke maksimum resminya sendiri
// (TWK 150, TIU 175, TKP 225), lalu dijumlahkan. JANGAN menormalisasi
// totalScore/totalMax*550: itu memberi bobot kategori yang salah untuk
// paket campuran kecil (mis. Tantang 5/5/5) dan menggelembungkan paket
// parsial (Mini TO tanpa TKP seolah berskala 550).
//
// Percobaan yang tidak memuat semua kategori (Mini TO, drill satu
// subtes) adalah proyeksi PARSIAL: projTotal hanya sebanding dengan
// projectedMax (jumlah maksimum resmi kategori yang hadir), bukan 550.
// UI wajib menampilkan isPartial/missingCategories, bukan label "/550".
import { OFFICIAL_INFO } from '../data/official';
import type { Attempt, Category } from '../types';

export const CATEGORIES: Category[] = ['TWK', 'TIU', 'TKP'];

export interface CategoryScoreInput {
  score: number;
  /** Maksimum mentah kategori ini pada percobaan (5 x jumlah soal). */
  max: number;
  total: number;
}

export interface Projection {
  /** Proyeksi per kategori ke maksimum resminya (0 bila kategori absen). */
  proj: Record<Category, number>;
  projTotal: number;
  /** 550 untuk percobaan lengkap; lebih kecil bila ada kategori absen. */
  projectedMax: number;
  presentCategories: Category[];
  missingCategories: Category[];
  isPartial: boolean;
}

export function projectCategoryScores(
  catStats: Record<Category, CategoryScoreInput>,
): Projection {
  const proj = { TWK: 0, TIU: 0, TKP: 0 } as Record<Category, number>;
  const presentCategories: Category[] = [];
  const missingCategories: Category[] = [];
  let projectedMax = 0;

  for (const cat of CATEGORIES) {
    const s = catStats[cat];
    if (s && s.total > 0 && s.max > 0) {
      presentCategories.push(cat);
      projectedMax += OFFICIAL_INFO.maxPerCat[cat];
      // Paket penuh 110 soal: max == maksimum resmi, jadi ini identitas
      // (skor mentah kategori kembali apa adanya).
      proj[cat] = Math.round((s.score / s.max) * OFFICIAL_INFO.maxPerCat[cat]);
    } else {
      missingCategories.push(cat);
    }
  }

  return {
    proj,
    projTotal: proj.TWK + proj.TIU + proj.TKP,
    projectedMax,
    presentCategories,
    missingCategories,
    isPartial: missingCategories.length > 0,
  };
}

/** Proyeksi langsung dari detail percobaan (dipakai tren antar-percobaan). */
export function projectAttempt(attempt: Pick<Attempt, 'details'>): Projection {
  const catStats: Record<Category, CategoryScoreInput> = {
    TWK: { score: 0, max: 0, total: 0 },
    TIU: { score: 0, max: 0, total: 0 },
    TKP: { score: 0, max: 0, total: 0 },
  };
  for (const d of attempt.details) {
    const s = catStats[d.question.category];
    s.score += d.earned;
    s.max += 5;
    s.total += 1;
  }
  return projectCategoryScores(catStats);
}
