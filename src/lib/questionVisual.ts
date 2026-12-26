// Sistem visual generatif untuk banner ilustrasi tiap soal.
// Setiap soal (330) mendapat gambar SVG sederhana: motif utama dari
// subtopiknya, diganti aksennya bila kata kunci di teks soal cocok,
// dengan variasi komposisi/warna/latar yang di-seed dari id soal
// supaya soal sesubtopik tidak terlihat identik. Tanpa aset eksternal.
import type { Category, Question } from '../types';

export type Motif =
  // TWK
  | 'flag'
  | 'shield-scale'
  | 'shield-star'
  | 'pillars'
  | 'book'
  // TIU
  | 'logic'
  | 'pattern-dots'
  | 'ordering'
  | 'calculator'
  | 'steps'
  | 'balance'
  | 'clock-coins'
  | 'shape-sequence'
  | 'paired-shapes'
  | 'grid'
  // TKP
  | 'service-desk'
  | 'network'
  | 'people-houses'
  | 'devices'
  | 'briefcase'
  | 'dove'
  // Aksen kata kunci
  | 'gift'
  | 'alert'
  | 'queue'
  | 'data'
  | 'meeting'
  | 'document'
  | 'money'
  | 'handshake'
  | 'leaf'
  | 'phone'
  | 'lock'
  | 'map-pin'
  | 'heart'
  | 'megaphone'
  | 'tools'
  | 'calendar'
  // Fallback kategori
  | 'landmark'
  | 'puzzle'
  | 'people';

export type VisualLayout = 'left' | 'center' | 'right';
export type BgPattern = 'circles' | 'arcs' | 'dots' | 'diagonals' | 'rings';

export interface QuestionVisualSpec {
  motif: Motif;
  /** Motif dasar subtopik (untuk label aksesibilitas). */
  baseMotif: Motif;
  /** true bila motif diganti oleh aturan kata kunci. */
  keywordOverride: boolean;
  layout: VisualLayout;
  bgPattern: BgPattern;
  /** Indeks palet aksen 0..5. */
  accentIndex: number;
  /** Seed deterministik dari id soal. */
  seed: number;
  /** Huruf hantu besar di latar (inisial subtopik). */
  ghost: string;
}

const SUBTOPIC_MOTIF: Record<string, Motif> = {
  // TWK
  Nasionalisme: 'flag',
  Integritas: 'shield-scale',
  'Bela Negara': 'shield-star',
  'Empat Konsensus Kebangsaan': 'pillars',
  'Bahasa Indonesia': 'book',
  // TIU
  Silogisme: 'logic',
  'Penalaran Induktif': 'pattern-dots',
  'Penalaran Analitis': 'ordering',
  Berhitung: 'calculator',
  'Deret Angka': 'steps',
  'Perbandingan Kuantitatif': 'balance',
  'Soal Cerita': 'clock-coins',
  Serial: 'shape-sequence',
  Analogi: 'paired-shapes',
  'Penalaran Matriks': 'grid',
  // TKP
  'Pelayanan Publik': 'service-desk',
  'Jejaring Kerja': 'network',
  'Sosial Budaya': 'people-houses',
  'Adaptasi TIK': 'devices',
  Profesionalisme: 'briefcase',
  'Anti-Radikalisme': 'dove',
};

const CATEGORY_MOTIF: Record<Category, Motif> = {
  TWK: 'landmark',
  TIU: 'puzzle',
  TKP: 'people',
};

/**
 * Aturan kata kunci: bila teks soal memuat salah satu kata, motif aksen
 * menggantikan motif subtopik. Urutan = prioritas (yang pertama cocok menang).
 */
const KEYWORD_RULES: { motif: Motif; words: string[] }[] = [
  { motif: 'gift', words: ['gratifikasi', 'parsel', 'hadiah', 'suap', 'pungli', 'amplop'] },
  { motif: 'alert', words: ['hoaks', 'hoax', 'provokasi', 'radikal', 'teror', 'disinformasi'] },
  {
    motif: 'leaf',
    words: ['bencana', 'banjir', 'gempa', 'lingkungan', 'sampah', 'hutan', 'iklim'],
  },
  { motif: 'queue', words: ['antre', 'antri', 'loket', 'giliran', 'nomor urut'] },
  { motif: 'lock', words: ['kata sandi', 'password', 'otp', 'keamanan', 'phishing', 'enkripsi'] },
  { motif: 'data', words: ['data', 'basis data', 'database', 'statistik', 'laporan', 'arsip'] },
  { motif: 'meeting', words: ['rapat', 'musyawarah', 'diskusi', 'forum', 'koordinasi'] },
  { motif: 'document', words: ['dokumen', 'berkas', 'surat', 'formulir', 'tanda tangan', 'ktp'] },
  {
    motif: 'money',
    words: ['anggaran', 'uang', 'biaya', 'tarif', 'gaji', 'dana', 'rupiah', 'harga'],
  },
  {
    motif: 'handshake',
    words: ['kerja sama', 'kolaborasi', 'mitra', 'kesepakatan', 'gotong royong'],
  },
  { motif: 'phone', words: ['telepon', 'whatsapp', 'media sosial', 'grup chat', 'pesan singkat'] },
  { motif: 'map-pin', words: ['daerah', 'wilayah', 'desa', 'kecamatan', 'perbatasan', 'pulau'] },
  { motif: 'heart', words: ['kesehatan', 'sakit', 'disabilitas', 'lansia', 'ibu hamil', 'peduli'] },
  { motif: 'megaphone', words: ['pengumuman', 'sosialisasi', 'kampanye', 'informasi publik'] },
  { motif: 'tools', words: ['perbaikan', 'rusak', 'pemeliharaan', 'teknis', 'alat'] },
  { motif: 'calendar', words: ['jadwal', 'tenggat', 'deadline', 'hari kerja', 'kalender'] },
  { motif: 'flag', words: ['upacara', 'bendera', 'lagu kebangsaan', 'sumpah pemuda', 'pahlawan'] },
  { motif: 'book', words: ['ejaan', 'kalimat', 'paragraf', 'kata baku', 'huruf kapital'] },
  { motif: 'clock-coins', words: ['waktu', 'jam', 'menit', 'kecepatan', 'jarak'] },
  { motif: 'people-houses', words: ['warga', 'masyarakat', 'tetangga', 'komunitas', 'budaya'] },
  {
    motif: 'devices',
    words: ['aplikasi', 'sistem informasi', 'online', 'digital', 'komputer', 'internet'],
  },
  {
    motif: 'shield-scale',
    words: ['korupsi', 'konflik kepentingan', 'nepotisme', 'jujur', 'etika'],
  },
  { motif: 'network', words: ['jaringan', 'instansi lain', 'lintas', 'stakeholder', 'pemangku'] },
  { motif: 'briefcase', words: ['tugas', 'kinerja', 'disiplin', 'profesional', 'target'] },
];

/** Palet aksen editorial, harmonis dengan hijau brand #14533C/emerald. */
export const VISUAL_PALETTES = [
  { primary: '#14533C', secondary: '#34D399', soft: '#DCEEE4' },
  { primary: '#0F766E', secondary: '#2DD4BF', soft: '#D7F0EC' },
  { primary: '#166534', secondary: '#84CC16', soft: '#E4F0D8' },
  { primary: '#1E5A46', secondary: '#F59E0B', soft: '#F3EAD3' },
  { primary: '#14532D', secondary: '#38BDF8', soft: '#DCEBF3' },
  { primary: '#3F6212', secondary: '#EAB308', soft: '#F0EBCB' },
] as const;

export const VISUAL_PALETTES_DARK = [
  { primary: '#34D399', secondary: '#14533C', soft: '#17352A' },
  { primary: '#2DD4BF', secondary: '#0F766E', soft: '#14332F' },
  { primary: '#A3E635', secondary: '#166534', soft: '#22331A' },
  { primary: '#FBBF24', secondary: '#1E5A46', soft: '#33301C' },
  { primary: '#38BDF8', secondary: '#14532D', soft: '#1B2E38' },
  { primary: '#EAB308', secondary: '#3F6212', soft: '#2F2E18' },
] as const;

function hashSeed(text: string): number {
  // FNV-1a, sama seperti pola di daily.ts.
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** PRNG kecil deterministik untuk variasi dekorasi. */
export function visualRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LAYOUTS: VisualLayout[] = ['left', 'center', 'right'];
const PATTERNS: BgPattern[] = ['circles', 'arcs', 'dots', 'diagonals', 'rings'];

/** Spesifikasi visual deterministik untuk satu soal. */
export function questionVisualSpec(question: Question): QuestionVisualSpec {
  const seed = hashSeed(question.id);
  const rand = visualRandom(seed);
  const baseMotif = SUBTOPIC_MOTIF[question.subtopic] ?? CATEGORY_MOTIF[question.category];

  const text = question.question.toLowerCase();
  let motif = baseMotif;
  let keywordOverride = false;
  for (const rule of KEYWORD_RULES) {
    if (rule.motif === baseMotif) continue;
    if (rule.words.some((w) => text.includes(w))) {
      motif = rule.motif;
      keywordOverride = true;
      break;
    }
  }

  return {
    motif,
    baseMotif,
    keywordOverride,
    layout: LAYOUTS[Math.floor(rand() * LAYOUTS.length)],
    bgPattern: PATTERNS[Math.floor(rand() * PATTERNS.length)],
    accentIndex: Math.floor(rand() * VISUAL_PALETTES.length),
    seed,
    ghost: (question.subtopic.trim()[0] ?? question.category[0]).toUpperCase(),
  };
}
