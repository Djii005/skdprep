// Diagnostik mendalam dari satu percobaan ujian: proyeksi skor ke skala
// 110 soal, evaluasi passing grade per formasi, dan ranking kelemahan sub-materi.
import type { Attempt, Category, FormasiOption } from '../types';
import { projectCategoryScores } from './projection';

interface SubtopicStat {
  subtopic: string;
  category: Category;
  score: number;
  max: number;
  total: number;
  /** Soal yang benar-benar dijawab (total - kosong); 0 = belum dicoba. */
  answered: number;
  perfect: number;
}

export function computeDiagnostics(attempt: Attempt, formasiObj: FormasiOption) {
  const { details } = attempt;
  const subStats: Record<string, SubtopicStat> = {};
  const catStats = {
    TWK: { score: 0, max: 0, correct: 0, total: 0 },
    TIU: { score: 0, max: 0, correct: 0, total: 0 },
    TKP: { score: 0, max: 0, correct: 0, total: 0 },
  };

  let tkpLostPoints = 0;
  let tkpSuboptimalCount = 0;
  let tkpSuboptimalLostPoints = 0;
  let tkpBlankCount = 0;
  let tkpBlankLostPoints = 0;
  let blankCount = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let answeredCount = 0;
  let flaggedTotal = 0;
  let flaggedPerfect = 0;
  let confidentTotal = 0;
  let confidentPerfect = 0;
  let rightTimeSum = 0;
  let rightTimeCount = 0;
  let wrongTimeSum = 0;
  let wrongTimeCount = 0;
  const rushedWrong: string[] = [];
  const stuckWrong: string[] = [];

  details.forEach((d) => {
    const q = d.question;
    catStats[q.category].score += d.earned;
    catStats[q.category].max += 5;
    catStats[q.category].total += 1;
    if (d.isPerfect) catStats[q.category].correct += 1;

    if (!subStats[q.subtopic]) {
      subStats[q.subtopic] = {
        subtopic: q.subtopic,
        category: q.category,
        score: 0,
        max: 0,
        total: 0,
        answered: 0,
        perfect: 0,
      };
    }
    subStats[q.subtopic].score += d.earned;
    subStats[q.subtopic].max += 5;
    subStats[q.subtopic].total += 1;
    if (d.userAns !== undefined) subStats[q.subtopic].answered += 1;
    if (d.isPerfect) subStats[q.subtopic].perfect += 1;

    if (d.userAns === undefined) blankCount += 1;
    else answeredCount += 1;
    if (d.isPerfect) correctCount += 1;
    // Terjawab tapi tidak sempurna: TWK/TIU salah, atau TKP bernilai 1-4.
    else if (d.userAns !== undefined) wrongCount += 1;

    if (q.category === 'TKP' && d.earned < 5) {
      tkpLostPoints += 5 - d.earned;
      if (d.userAns === undefined) {
        // Kosong (0 poin) BUKAN "mendapat skor 1-4" — pisahkan hitungannya.
        tkpBlankCount += 1;
        tkpBlankLostPoints += 5 - d.earned;
      } else {
        tkpSuboptimalCount += 1;
        tkpSuboptimalLostPoints += 5 - d.earned;
      }
    }

    if (d.isFlagged) {
      flaggedTotal += 1;
      if (d.isPerfect) flaggedPerfect += 1;
    } else if (d.userAns !== undefined) {
      confidentTotal += 1;
      if (d.isPerfect) confidentPerfect += 1;
    }

    const t = d.timeSpentSec || 0;
    // Entri 0 detik = waktu tidak tercatat, bukan jawaban instan;
    // jangan masukkan ke rata-rata (mengencerkan jadi "0d/soal").
    if (d.isPerfect) {
      if (t > 0) {
        rightTimeSum += t;
        rightTimeCount += 1;
      }
    } else if (d.userAns !== undefined) {
      if (t > 0) {
        wrongTimeSum += t;
        wrongTimeCount += 1;
      }
      if (t > 0 && t < 15) rushedWrong.push(q.subtopic);
      if (t > 90) stuckWrong.push(q.subtopic);
    }
  });

  // Proyeksi bersama (lib/projection) — formula yang sama dengan tren,
  // supaya header hasil dan grafik tren tidak pernah berbeda angka.
  // Kategori absen (Mini TO tanpa TKP, drill satu subtes) membuat
  // proyeksi parsial: projTotal sebanding dengan projectedMax, bukan 550.
  const projection = projectCategoryScores(catStats);
  const { proj, projTotal, projectedMax, presentCategories, missingCategories, isPartial } =
    projection;

  // Evaluasi lulus per formasi
  const pg = formasiObj.pg;
  const passTWK = pg.TWK === null ? true : catStats.TWK.total === 0 ? true : proj.TWK >= pg.TWK;
  const passTIU = pg.TIU === null ? true : catStats.TIU.total === 0 ? true : proj.TIU >= pg.TIU;
  const passTKP = pg.TKP === null ? true : catStats.TKP.total === 0 ? true : proj.TKP >= pg.TKP;
  const passTotal = pg.total === null ? true : projTotal >= pg.total;
  const passedAll = passTWK && passTIU && passTKP && passTotal;

  // Ranking kelemahan sub-materi dari terlemah -> terkuat
  const rankedSubtopics = Object.values(subStats)
    .map((s) => {
      const pct = Math.round((s.score / s.max) * 100);
      // Semua kosong bukan kelemahan terbukti — tandai belum dicoba.
      const status =
        s.answered === 0
          ? 'Belum Dicoba'
          : pct < 60
            ? 'Kritis'
            : pct < 80
              ? 'Perlu Latihan'
              : 'Kuat';
      return { ...s, pct, status };
    })
    .sort((a, b) => a.pct - b.pct);

  return {
    catStats,
    proj,
    projTotal,
    projectedMax,
    presentCategories,
    missingCategories,
    isPartial,
    passTWK,
    passTIU,
    passTKP,
    passTotal,
    passedAll,
    rankedSubtopics,
    tkpLostPoints,
    tkpSuboptimalCount,
    tkpSuboptimalLostPoints,
    tkpBlankCount,
    tkpBlankLostPoints,
    correctCount,
    wrongCount,
    answeredCount,
    blankCount,
    flaggedTotal,
    flaggedAcc: flaggedTotal > 0 ? Math.round((flaggedPerfect / flaggedTotal) * 100) : null,
    confidentAcc: confidentTotal > 0 ? Math.round((confidentPerfect / confidentTotal) * 100) : null,
    avgRightSec: rightTimeCount > 0 ? Math.round(rightTimeSum / rightTimeCount) : 0,
    avgWrongSec: wrongTimeCount > 0 ? Math.round(wrongTimeSum / wrongTimeCount) : 0,
    rushedWrongCount: rushedWrong.length,
    stuckWrongCount: stuckWrong.length,
  };
}

export type Diagnostics = ReturnType<typeof computeDiagnostics>;
