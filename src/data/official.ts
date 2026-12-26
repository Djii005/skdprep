// Konstanta resmi KepmenPANRB Nomor 674 Tahun 2026.
import type { ComparisonRow, FormasiOption, OfficialInfo } from '../types';

export const OFFICIAL_INFO: OfficialInfo = {
  totalQuestions: 110,
  maxScore: 550,
  counts: { TWK: 30, TIU: 35, TKP: 45 },
  maxPerCat: { TWK: 150, TIU: 175, TKP: 225 },
  bobot: 'SKD 40% + SKB 60%',
  // Awal jendela pelaksanaan SKD; jadwal pasti per peserta mengikuti kartu ujian.
  examDate: '2027-02-02T08:00:00+07:00',
};

export const FORMASI_OPTIONS: FormasiOption[] = [
  {
    id: 'umum',
    label: 'Umum',
    durationMinutes: 100,
    pg: { TWK: 65, TIU: 80, TKP: 166, total: null },
    desc: 'TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166 (100 mnt)',
  },
  {
    id: 'cumlaude',
    label: 'Cum Laude & Diaspora',
    durationMinutes: 100,
    pg: { TWK: null, TIU: 85, TKP: null, total: 311 },
    desc: 'TIU ≥ 85 · Total ≥ 311 (100 mnt)',
  },
  {
    // Ambang kategori disabilitas berlaku umum; durasi 100 menit kecuali
    // sensorik netra (lihat opsi berikutnya).
    id: 'disabilitas-umum',
    label: 'Disabilitas',
    durationMinutes: 100,
    pg: { TWK: null, TIU: 60, TKP: null, total: 286 },
    desc: 'Disabilitas — TIU ≥ 60 · Total ≥ 286 (100 mnt)',
  },
  {
    // 130 menit hanya untuk penyandang disabilitas sensorik netra pada
    // kebutuhan khusus disabilitas (KepmenPANRB 674/2026 Lampiran I.F.2).
    // id tetap 'disabilitas' karena App/CatSetup memakai id ini untuk 130 mnt.
    id: 'disabilitas',
    label: 'Disabilitas Sensorik Netra',
    durationMinutes: 130,
    pg: { TWK: null, TIU: 60, TKP: null, total: 286 },
    desc: 'Disabilitas Sensorik Netra — TIU ≥ 60 · Total ≥ 286 (130 mnt)',
  },
  {
    id: 'papua',
    label: 'Putra/Putri Papua',
    durationMinutes: 100,
    pg: { TWK: null, TIU: 60, TKP: null, total: 286 },
    desc: 'TIU ≥ 60 · Total ≥ 286 (100 mnt)',
  },
  {
    // Tidak ada angka ambang tetap: ambang = nilai terendah pelamar pada
    // kebutuhan khusus olahragawan berprestasi (Lampiran II.C.3), Kemenpora.
    id: 'olahragawan',
    label: 'Olahragawan Berprestasi',
    durationMinutes: 100,
    pg: { TWK: null, TIU: null, TKP: null, total: null },
    desc: 'Ambang = nilai terendah pelamar pada kebutuhan khusus olahragawan berprestasi · Kemenpora (100 mnt)',
  },
];

export const COMPARISON_2024_2026: ComparisonRow[] = [
  { aspect: 'Dasar Hukum', old: 'KepmenPANRB 321/2024', now: 'KepmenPANRB 674/2026' },
  {
    aspect: 'Jumlah Soal & Waktu',
    old: '110 soal · 100 mnt (130 sensorik netra)',
    now: '110 soal · 100 mnt (130 sensorik netra)',
  },
  {
    aspect: 'TIU Verbal',
    old: 'Analogi Kata, Silogisme, Analitis',
    now: 'Penalaran Induktif [Baru], Silogisme, Analitis',
  },
  {
    aspect: 'TIU Figural',
    old: 'Analogi, Ketidaksamaan, Serial',
    now: 'Analogi, Serial, Penalaran Matriks [Baru, ganti Ketidaksamaan]',
  },
  {
    aspect: 'TIU Numerik',
    old: 'Berhitung, Deret, Perbandingan P–Q, Cerita',
    now: 'Berhitung, Deret Angka, Perbandingan Kuantitatif 2–3 Data, Soal Cerita',
  },
  {
    aspect: 'TKP TIK',
    old: 'Penggunaan TIK dasar',
    now: 'Adaptasi terhadap Perkembangan TIK',
  },
];
