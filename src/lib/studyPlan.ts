// Rencana belajar menuju jendela SKD 2-21 Feb 2027: fase, fokus harian
// berotasi, dan checklist "selesai hari ini" yang tersimpan per tanggal.
import { dateKey } from './daily';

export const SKD_START_KEY = '2027-02-02';
export const SKD_END_KEY = '2027-02-21';

const PLAN_STORAGE_KEY = 'skdprep_study_plan';
const WRONGBOOK_STORAGE_KEY = 'skdprep_wrongbook';

export interface StudyPhase {
  id: string;
  title: string;
  desc: string;
  /** Fase aktif bila sisa hari <= ambang ini (dan > ambang fase berikutnya). */
  untilDaysLeft: number;
}

export const STUDY_PHASES: StudyPhase[] = [
  {
    id: 'fondasi',
    title: 'Fondasi Materi',
    desc: 'Kuasai konsep 21 subtopik resmi, kerjakan Soal Harian tiap hari.',
    untilDaysLeft: Number.POSITIVE_INFINITY,
  },
  {
    id: 'subtopik-lemah',
    title: 'Latihan Subtopik Lemah',
    desc: 'Fokus drill ke subtopik dengan skor diagnostik terendah.',
    untilDaysLeft: 28,
  },
  {
    id: 'simulasi-berkala',
    title: 'Simulasi Penuh Berkala',
    desc: 'Simulasi 110 soal / 100 menit minimal 2-3x seminggu, evaluasi tiap hasil.',
    untilDaysLeft: 14,
  },
  {
    id: 'review-salah',
    title: 'Review Soal Salah',
    desc: 'Habiskan antrean soal salah, jaga ritme, tidur cukup sebelum hari-H.',
    untilDaysLeft: 7,
  },
];

function parseKey(key: string): number {
  const [y, m, d] = key.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

/** Sisa hari menuju 2 Feb 2027 (negatif bila jendela SKD sudah lewat). */
export function daysUntilSkd(today: string = dateKey()): number {
  return Math.round((parseKey(SKD_START_KEY) - parseKey(today)) / 86_400_000);
}

export function activePhase(daysLeft: number): StudyPhase {
  // Fase paling akhir yang ambangnya masih >= sisa hari.
  let current = STUDY_PHASES[0];
  for (const phase of STUDY_PHASES) {
    if (daysLeft <= phase.untilDaysLeft) current = phase;
  }
  return current;
}

const ROTATING_FOCUS = [
  'TWK: baca ulang materi Empat Konsensus Kebangsaan + 10 soal drill',
  'TIU: latihan Deret Angka & Penalaran Matriks dengan timer',
  'TKP: 15 soal skenario, baca pembahasan opsi skor 5',
  'TWK: Bahasa Indonesia (kata baku, kalimat efektif) + drill',
  'TIU: Silogisme & Penalaran Analitis, catat pola jebakan',
  'Campuran: Soal Harian + ulangi soal yang pernah salah',
  'Simulasi mini: satu kategori penuh dengan batas waktu resmi',
];

/** Fokus hari ini: berotasi menurut tanggal; subtopik terlemah disisipkan bila ada. */
export function todayFocus(today: string, weakestSubtopic?: string | null): string {
  const dayNumber = Math.floor(parseKey(today) / 86_400_000);
  const base =
    ROTATING_FOCUS[
      ((dayNumber % ROTATING_FOCUS.length) + ROTATING_FOCUS.length) % ROTATING_FOCUS.length
    ];
  if (weakestSubtopic && dayNumber % 2 === 0) {
    return `Perbaiki titik lemah: drill ${weakestSubtopic} 15 soal, lalu baca pembahasannya`;
  }
  return base;
}

export interface StudyPlanState {
  /** Tanggal rencana pertama dibuat (untuk hitung progres). */
  start: string;
  /** Checklist selesai per tanggal (yyyy-mm-dd). */
  done: Record<string, boolean>;
}

export function loadStudyPlan(today: string = dateKey()): StudyPlanState {
  try {
    const raw = localStorage.getItem(PLAN_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StudyPlanState>;
      if (typeof parsed.start === 'string' && parsed.done && typeof parsed.done === 'object') {
        return { start: parsed.start, done: parsed.done as Record<string, boolean> };
      }
    }
  } catch {
    // localStorage tidak tersedia / data rusak: mulai rencana baru.
  }
  const fresh: StudyPlanState = { start: today, done: {} };
  saveStudyPlan(fresh);
  return fresh;
}

export function saveStudyPlan(state: StudyPlanState): void {
  try {
    localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Abaikan: mode privat / kuota penuh.
  }
}

export function togglePlanDay(state: StudyPlanState, day: string): StudyPlanState {
  const next: StudyPlanState = {
    start: state.start,
    done: { ...state.done, [day]: !state.done[day] },
  };
  saveStudyPlan(next);
  return next;
}

/** Persentase hari selesai dari awal rencana sampai 2 Feb 2027. */
export function planProgressPct(state: StudyPlanState, today: string = dateKey()): number {
  const totalDays = Math.max(
    1,
    Math.round((parseKey(SKD_START_KEY) - parseKey(state.start)) / 86_400_000),
  );
  const doneCount = Object.entries(state.done).filter(
    ([day, done]) => done && day >= state.start && day <= today,
  ).length;
  return Math.min(100, Math.round((doneCount / totalDays) * 100));
}

/** Jumlah soal salah tersimpan (track lain menulis 'skdprep_wrongbook'). */
export function loadWrongbookCount(): number {
  try {
    const raw = localStorage.getItem(WRONGBOOK_STORAGE_KEY);
    if (!raw) return 0;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return 0;
    return parsed.filter((id) => typeof id === 'string').length;
  } catch {
    return 0;
  }
}
