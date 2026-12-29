export type Category = 'TWK' | 'TIU' | 'TKP';

export type TabId =
  | 'ringkasan'
  | 'cat-setup'
  | 'cat-exam'
  | 'bank-soal'
  | 'materi'
  | 'strategi'
  | 'evaluasi'
  | 'tentang';

export type ExamMode =
  'full110' | 'paket2' | 'paket3' | 'paket4' | 'paket5' | Category | 'mini' | 'acak' | 'wrongbook' | 'tantang';

/** Ujian yang sedang berjalan, tersimpan di localStorage untuk resume. */
export interface ExamDraft {
  questionIds: string[];
  answers: Record<string, number>;
  flagged: Record<string, boolean>;
  currentIdx: number;
  timeLeft: number;
  examTitle: string;
  formasiId: string;
  savedAt: number;
  /** Mode ujian asal draft; opsional agar draft lama tetap bisa dibaca. */
  mode?: ExamMode;
}

export interface AuthorSocial {
  label: string;
  handle: string;
  url: string;
  icon: 'github' | 'instagram' | 'linkedin' | 'twitter' | 'mail';
}

export interface AuthorProfile {
  name: string;
  handle: string;
  location: string;
  role: string;
  bio: string;
  socials: AuthorSocial[];
}

export interface OfficialInfo {
  totalQuestions: number;
  maxScore: number;
  counts: Record<Category, number>;
  maxPerCat: Record<Category, number>;
  bobot: string;
  examDate: string;
}

export interface FormasiOption {
  id: string;
  label: string;
  durationMinutes: number;
  pg: { TWK: number | null; TIU: number | null; TKP: number | null; total: number | null };
  desc: string;
}

export interface ComparisonRow {
  aspect: string;
  old: string;
  now: string;
}

export interface StudyMaterial {
  id: string;
  category: Category;
  subtopic: string;
  title: string;
  tag: string;
  summary: string;
  keyPoints: string[];
  formula: string;
  /** Trik cepat mengerjakan soal subtopik ini. */
  trik?: string;
  /** Jebakan umum yang sering menjerat peserta. */
  jebakan?: string;
  isNew?: boolean;
}

export type MatrixCell =
  | '?'
  | { type: 'dots'; count: number; filled: boolean }
  | { type: 'arrow'; angle: number; bars: number };

/** Bentuk geometri figural yang digambar sebagai SVG dari kode (bukan simbol teks/gambar raster). */
export type FigureShape =
  | 'triangle'
  | 'square'
  | 'circle'
  | 'star'
  | 'diamond'
  | 'pentagon'
  | 'hexagon'
  | 'arrow'
  | 'cross'
  | 'dot';

export interface FigureGlyph {
  shape: FigureShape;
  /** true = terisi, false/undefined = outline, 'half' = separuh terisi. */
  filled?: boolean | 'half';
  /** Ulangi bentuk ini sebanyak count kali dalam satu sel. */
  count?: number;
  /** Rotasi derajat. */
  rotate?: number;
  /** Skala relatif terhadap ukuran standar (1 = normal). */
  size?: number;
}

export interface FigureCell {
  shapes?: FigureGlyph[];
  /** Teks pendek di dalam sel (huruf/angka untuk deret huruf & matriks angka). */
  text?: string;
}

/**
 * Spesifikasi gambar soal figural deklaratif.
 * - sequence: sel berurutan dipisah koma, diakhiri sel '?'
 * - analogy: sel dipisah ':' dan '=' (mis. A : B = C : ?)
 * - matrix: grid 3x3 baris demi baris
 * optionFigures sejajar dengan options (null = opsi teks biasa);
 * teks options tetap disimpan sebagai fallback/aksesibilitas.
 */
export interface QuestionFigureSpec {
  kind: 'sequence' | 'analogy' | 'matrix';
  cells: (FigureCell | '?' | ':' | '=')[];
  optionFigures?: (FigureCell | null)[];
  /** Deskripsi pola untuk screen reader. */
  label: string;
}

export interface Question {
  id: string;
  category: Category;
  subtopic: string;
  question: string;
  options: string[];
  /** Index jawaban benar (TWK/TIU). */
  correct?: number;
  /** Skor per opsi 1-5 (TKP). */
  scores?: number[];
  explanation: string;
  matrix?: MatrixCell[];
  /** Gambar figural SVG (serial/analogi/matriks bentuk). */
  figure?: QuestionFigureSpec;
}

export interface AttemptDetail {
  question: Question;
  userAns: number | undefined;
  isFlagged: boolean;
  timeSpentSec: number;
  earned: number;
  isPerfect: boolean;
}

export interface Attempt {
  id: number;
  date: string;
  title: string;
  formasiId: string;
  totalScore: number;
  totalMax: number;
  totalTimeSec: number;
  details: AttemptDetail[];
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  mode: 'local' | 'guest' | 'supabase';
}

export interface Alloc {
  TWK: number;
  TIU: number;
  TKP: number;
  Review: number;
}

export interface ThemeTokens {
  canvas: string;
  surface: string;
  surfaceSub: string;
  border: string;
  muted: string;
  primaryBtn: string;
  activeTab: string;
  inactiveTab: string;
  svgStroke: string;
  svgAccent: string;
}
