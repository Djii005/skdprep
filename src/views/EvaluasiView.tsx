import { useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import {
  Activity,
  AlertTriangle,
  Award,
  BarChart3,
  Check,
  Copy,
  Database,
  Gauge,
  Printer,
  Radar,
  Share2,
  ShieldCheck,
  Target,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { OFFICIAL_INFO } from '../data/official';
import { speedAnalysis, subtopicAccuracy, trendSummary } from '../lib/analytics';
import type { SubtopicAccuracy, TrendPoint } from '../lib/analytics';
import { downloadCertificate } from '../lib/certificate';
import '../lib/print.css';
import type { Diagnostics } from '../lib/diagnostics';
import { fmtDur } from '../lib/format';
import { copyShareText, downloadShareCard } from '../lib/shareCard';
import type { ShareCardData } from '../lib/shareCard';
import { STORAGE } from '../lib/storage';
import type { Attempt, AttemptDetail, ExamMode, FormasiOption, ThemeTokens } from '../types';

interface EvaluasiViewProps {
  c: ThemeTokens;
  history: Attempt[];
  setHistory: Dispatch<SetStateAction<Attempt[]>>;
  setSelectedAttemptId: Dispatch<SetStateAction<number | null>>;
  reviewFilter: string;
  setReviewFilter: Dispatch<SetStateAction<string>>;
  formasiObj: FormasiOption;
  startExam: (mode: ExamMode) => void;
  jumpToDrillSubtopic: (category: string, subtopic: string) => void;
  activeAttempt: Attempt | null;
  diagnostics: Diagnostics | null;
  filteredReview: AttemptDetail[];
  isSupabaseSynced: boolean;
  syncLabel: string;
}

/**
 * Tanggal percobaan lokal sudah terformat id-ID ("29 Des 2026, 09.11"),
 * tetapi hasil pull dari cloud berupa string ISO ("2026-12-29T02:11:11.765Z").
 * Format ulang yang ISO agar tidak tampil mentah; selain itu kembalikan apa adanya.
 */
function formatAttemptDate(date: string): string {
  if (!date.includes('T')) return date;
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/** Versi pendek untuk sumbu grafik tren, mis. "29 Des". */
function formatAttemptDateShort(date: string): string {
  if (date.includes('T')) {
    const parsed = new Date(date);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });
    }
  }
  // Format lokal "29 Des 2026, 09.11" -> cukup bagian tanggalnya.
  const beforeComma = date.split(',')[0].trim();
  return beforeComma.length > 12 ? beforeComma.slice(0, 12) : beforeComma;
}

/** Radar SVG akurasi per sub-materi; label hanya 3 terlemah agar terbaca. */
function WeaknessRadar({
  data,
  answeredByKey,
}: {
  data: SubtopicAccuracy[];
  /** Jumlah soal terjawab per kunci "KATEGORI:sub-materi" (0 = belum dicoba). */
  answeredByKey: Map<string, number>;
}) {
  const size = 320;
  const center = size / 2;
  const radius = 104;
  const n = data.length;
  const point = (i: number, pct: number) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const r = (radius * Math.min(100, Math.max(0, pct))) / 100;
    return [center + r * Math.cos(angle), center + r * Math.sin(angle)] as const;
  };
  const polygon = data.map((s, i) => point(i, s.pct).join(',')).join(' ');
  const weakestIdx = new Set(data.slice(0, 3).map((_, i) => i));
  return (
    <svg
      // viewBox diperluas ke kiri/kanan/atas/bawah agar label 3 terlemah
      // di luar cincin 100% tidak terpotong tepi SVG.
      viewBox={`-84 -22 ${size + 168} ${size + 44}`}
      className="w-full max-w-[400px] mx-auto"
      role="img"
      aria-label="Radar akurasi per sub-materi; rincian semua sub-materi ada di daftar di bawah radar"
    >
      <title>Radar akurasi per sub-materi</title>
      {[25, 50, 75, 100].map((ring) => (
        <polygon
          key={ring}
          points={data.map((_, i) => point(i, ring).join(',')).join(' ')}
          className="fill-none stroke-[#E4E3DE] dark:stroke-[#2A2A27]"
          strokeWidth="1"
        />
      ))}
      {data.map((s, i) => {
        const [x, y] = point(i, 100);
        return (
          <line
            key={s.subtopic}
            x1={center}
            y1={center}
            x2={x}
            y2={y}
            className="stroke-[#E4E3DE] dark:stroke-[#2A2A27]"
            strokeWidth="1"
          />
        );
      })}
      <polygon
        points={polygon}
        className="fill-[#14533C]/20 stroke-[#14533C] dark:fill-[#34D399]/20 dark:stroke-[#34D399]"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {data.map((s, i) => {
        const [x, y] = point(i, s.pct);
        const [lx, ly] = point(i, 116);
        const unattempted = (answeredByKey.get(`${s.category}:${s.subtopic}`) ?? 0) === 0;
        const shortName = s.subtopic.length > 18 ? `${s.subtopic.slice(0, 17)}…` : s.subtopic;
        return (
          <g key={s.subtopic}>
            <circle
              cx={x}
              cy={y}
              r={weakestIdx.has(i) ? 4 : 2.5}
              className={
                weakestIdx.has(i)
                  ? 'fill-[#991B1B] dark:fill-[#F87171]'
                  : 'fill-[#14533C] dark:fill-[#34D399]'
              }
            >
              <title>
                {unattempted
                  ? `${s.subtopic} (${s.category}): belum dicoba`
                  : `${s.subtopic} (${s.category}): ${s.pct}%`}
              </title>
            </circle>
            {weakestIdx.has(i) && (
              <text
                x={lx}
                y={ly}
                textAnchor={lx < center - 12 ? 'end' : lx > center + 12 ? 'start' : 'middle'}
                className="fill-[#991B1B] dark:fill-[#F87171] text-[10px] font-semibold"
              >
                {shortName} {unattempted ? '· belum dicoba' : `${s.pct}%`}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Tren proyeksi skor /550 antar-percobaan + garis ambang total formasi. */
function TrendChart({ points, pgTotal }: { points: TrendPoint[]; pgTotal: number | null }) {
  const w = 560;
  const h = 230;
  const padL = 38;
  const padR = 14;
  const padT = 18;
  const padB = 30;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const x = (i: number) =>
    padL + (points.length === 1 ? innerW / 2 : (innerW * i) / (points.length - 1));
  const y = (v: number) => padT + innerH - (innerH * Math.min(550, Math.max(0, v))) / 550;
  const barW = Math.min(34, innerW / Math.max(points.length, 1) / 2);
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="w-full"
      role="img"
      aria-label="Tren skor antar-percobaan"
    >
      {[0, 275, 550].map((v) => (
        <g key={v}>
          <line
            x1={padL}
            y1={y(v)}
            x2={w - padR}
            y2={y(v)}
            className="stroke-[#E4E3DE] dark:stroke-[#2A2A27]"
            strokeWidth="1"
          />
          <text
            x={padL - 6}
            y={y(v) + 3}
            textAnchor="end"
            className="fill-current opacity-50 text-[10px]"
          >
            {v}
          </text>
        </g>
      ))}
      {pgTotal !== null && (
        <g>
          <line
            x1={padL}
            y1={y(pgTotal)}
            x2={w - padR}
            y2={y(pgTotal)}
            className="stroke-[#991B1B] dark:stroke-[#F87171]"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <text
            x={w - padR}
            y={y(pgTotal) - 5}
            textAnchor="end"
            className="fill-[#991B1B] dark:fill-[#F87171] text-[10px] font-semibold"
          >
            Ambang total {pgTotal}
          </text>
        </g>
      )}
      {points.map((pt, i) => (
        <rect
          key={pt.id}
          x={x(i) - barW / 2}
          y={y(pt.projTotal)}
          width={barW}
          height={Math.max(2, padT + innerH - y(pt.projTotal))}
          rx="2"
          className="fill-[#14533C]/25 dark:fill-[#34D399]/25"
        >
          <title>{`${formatAttemptDate(pt.date)} — ${pt.title}: ${pt.projTotal}/${pt.projectedMax}${pt.isPartial ? ' (parsial)' : ''}`}</title>
        </rect>
      ))}
      <polyline
        points={points.map((pt, i) => `${x(i)},${y(pt.projTotal)}`).join(' ')}
        className="fill-none stroke-[#14533C] dark:stroke-[#34D399]"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {points.map((pt, i) => (
        <g key={pt.id}>
          <circle
            cx={x(i)}
            cy={y(pt.projTotal)}
            r="4"
            className="fill-[#14533C] dark:fill-[#34D399]"
          >
            <title>{`${formatAttemptDate(pt.date)} — ${pt.title}: ${pt.projTotal}/${pt.projectedMax}${pt.isPartial ? ' (parsial)' : ''}`}</title>
          </circle>
          <text
            x={x(i)}
            y={y(pt.projTotal) - 10}
            textAnchor="middle"
            className="fill-current text-[11px] font-bold"
          >
            {pt.projTotal}
          </text>
          <text
            x={x(i)}
            y={h - 8}
            textAnchor="middle"
            className="fill-current opacity-50 text-[9px]"
          >
            {formatAttemptDateShort(pt.date)}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function EvaluasiView({
  c,
  history,
  setHistory,
  setSelectedAttemptId,
  reviewFilter,
  setReviewFilter,
  formasiObj,
  startExam,
  jumpToDrillSubtopic,
  activeAttempt,
  diagnostics,
  filteredReview,
  isSupabaseSynced,
  syncLabel,
}: EvaluasiViewProps) {
  const [shareMsg, setShareMsg] = useState('');
  const [copied, setCopied] = useState(false);

  // Hitungan lokal dari details (tidak bergantung field diagnostics baru).
  // Benar/Sempurna + Salah/Kurang optimal + Kosong selalu = total soal.
  const details = activeAttempt?.details ?? [];
  const totalSoal = details.length;
  const benarCount = details.filter((d) => d.isPerfect).length;
  const kosongCount = details.filter((d) => d.userAns === undefined).length;
  const salahCount = totalSoal - benarCount - kosongCount;
  const raguCount = details.filter((d) => d.isFlagged).length;
  // TKP terjawab tapi 1-4 poin (kurang optimal) vs TKP kosong (0 poin) —
  // diagnostics.tkpSuboptimalCount mencampur keduanya, jadi pisahkan di sini.
  const tkpSuboptimalAnswered = details.filter(
    (d) => d.question.category === 'TKP' && d.userAns !== undefined && !d.isPerfect,
  ).length;
  const tkpBlankCount = details.filter(
    (d) => d.question.category === 'TKP' && d.userAns === undefined,
  ).length;

  // Kategori yang benar-benar ada di sesi ini. Mini TO/drill tidak memuat
  // semua kategori, jadi proyeksinya parsial, bukan skala SKD penuh /550.
  const presentCats = diagnostics
    ? (['TWK', 'TIU', 'TKP'] as const).filter((cat) => diagnostics.catStats[cat].total > 0)
    : [];
  const missingCats = diagnostics
    ? (['TWK', 'TIU', 'TKP'] as const).filter((cat) => diagnostics.catStats[cat].total === 0)
    : [];
  const isPartialProjection = missingCats.length > 0;
  const projMax = presentCats.reduce((sum, cat) => sum + OFFICIAL_INFO.maxPerCat[cat], 0);

  // Soal terjawab per sub-materi, untuk menandai "belum dicoba" (bukan 0% Kritis).
  const answeredByCatSubtopic = new Map<string, number>();
  const answeredBySubtopic = new Map<string, number>();
  for (const d of details) {
    if (d.userAns === undefined) continue;
    const key = `${d.question.category}:${d.question.subtopic}`;
    answeredByCatSubtopic.set(key, (answeredByCatSubtopic.get(key) ?? 0) + 1);
    answeredBySubtopic.set(
      d.question.subtopic,
      (answeredBySubtopic.get(d.question.subtopic) ?? 0) + 1,
    );
  }

  const shareData: ShareCardData | null =
    activeAttempt && diagnostics
      ? {
          title: isPartialProjection
            ? `${activeAttempt.title} (proyeksi parsial, tanpa ${missingCats.join(', ')})`
            : activeAttempt.title,
          dateLabel: formatAttemptDate(activeAttempt.date),
          formasiLabel: formasiObj.label,
          passed: diagnostics.passedAll,
          projTotal: diagnostics.projTotal,
          projMax,
          isPartial: isPartialProjection,
          categories: presentCats.map((cat) => ({
            label: cat,
            value: diagnostics.proj[cat],
            max: OFFICIAL_INFO.maxPerCat[cat],
            threshold: formasiObj.pg[cat],
          })),
          weakestTopic: diagnostics.rankedSubtopics[0]?.subtopic ?? null,
        }
      : null;

  const handleShareImage = async () => {
    if (!shareData) return;
    setShareMsg('');
    try {
      await downloadShareCard(shareData);
      setShareMsg('Gambar kartu hasil terunduh — siap dibagikan.');
    } catch {
      setShareMsg('Gagal membuat gambar di browser ini. Coba tombol Salin Teks.');
    }
  };

  const handleCopyText = async () => {
    if (!shareData) return;
    const ok = await copyShareText(shareData);
    setCopied(ok);
    setShareMsg(
      ok
        ? 'Teks hasil tersalin — tempel ke WhatsApp/Telegram.'
        : 'Gagal menyalin otomatis. Coba tombol Bagikan Hasil untuk gambar.',
    );
    if (ok) setTimeout(() => setCopied(false), 2500);
  };

  const radarData = activeAttempt ? subtopicAccuracy(activeAttempt) : [];
  const trend = trendSummary(history);
  const speed = activeAttempt ? speedAnalysis(activeAttempt) : null;
  const pgTotal =
    formasiObj.pg.total ??
    (formasiObj.pg.TWK !== null && formasiObj.pg.TIU !== null && formasiObj.pg.TKP !== null
      ? formasiObj.pg.TWK + formasiObj.pg.TIU + formasiObj.pg.TKP
      : null);

  const handleCertificate = async () => {
    if (!shareData) return;
    setShareMsg('');
    try {
      await downloadCertificate(shareData);
      setShareMsg('Sertifikat latihan terunduh (PNG).');
    } catch {
      setShareMsg('Gagal membuat sertifikat di browser ini.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              Evaluasi & Analisis Kelemahan
            </h1>
            <span
              className={`inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-sm border ${
                isSupabaseSynced
                  ? 'border-[#14533C]/40 text-[#14533C] dark:border-[#34D399]/40 dark:text-[#34D399]'
                  : `${c.surfaceSub} ${c.muted}`
              }`}
            >
              <Database className="w-3 h-3" /> {syncLabel}
            </span>
          </div>
          <p className={`text-sm mt-0.5 ${c.muted}`}>
            Diagnostik otomatis akurasi per sub-materi, pola kesalahan waktu, dan rekomendasi drill
            terarah.
          </p>
        </div>
        {history.length > 0 && (
          <div className="flex w-full min-w-0 items-center gap-2 sm:w-auto">
            <select
              value={activeAttempt?.id || ''}
              onChange={(e) => {
                setSelectedAttemptId(Number(e.target.value));
                setReviewFilter('ALL');
              }}
              className={`min-h-11 min-w-0 flex-1 truncate text-sm px-3 py-2 rounded-md border outline-none sm:flex-none ${c.surface}`}
            >
              {history.map((h) => (
                <option key={h.id} value={h.id}>
                  {formatAttemptDate(h.date)} — {h.title} ({h.totalScore}/{h.totalMax})
                </option>
              ))}
            </select>
            <button
              onClick={() => {
                setHistory([]);
                setSelectedAttemptId(null);
                try {
                  localStorage.removeItem(STORAGE.history);
                } catch {}
              }}
              className={`grid min-h-11 min-w-11 shrink-0 place-items-center rounded-md border text-[#991B1B] dark:text-[#F87171] ${c.surface}`}
              title="Hapus semua riwayat"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {!activeAttempt || !diagnostics ? (
        <div className={`border border-dashed rounded-lg p-10 text-center space-y-3 ${c.surface}`}>
          <BarChart3 className={`w-8 h-8 mx-auto opacity-40`} />
          <div className="font-semibold text-sm">Belum ada hasil simulasi untuk dianalisis</div>
          <p className={`text-xs max-w-md mx-auto ${c.muted}`}>
            Selesaikan satu sesi Simulasi CAT terlebih dahulu untuk membuka peta kelemahan
            sub-materi dan analisis perilaku pengerjaan.
          </p>
          <button
            onClick={() => startExam('full110')}
            className={`px-4 py-2 rounded-md text-xs font-semibold ${c.primaryBtn}`}
          >
            Mulai Simulasi 110 Soal
          </button>
        </div>
      ) : (
        <>
          {/* 1. VERDICT HEADER */}
          <div className={`border rounded-lg p-5 sm:p-6 ${c.surface}`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-4 mb-5 border-[#E4E4E0] dark:border-[#2A2A27]">
              <div className="space-y-1">
                <div
                  className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
                    isPartialProjection
                      ? 'text-[#92400E] dark:text-[#F59E0B]'
                      : diagnostics.passedAll
                        ? 'text-[#14533C] dark:text-[#34D399]'
                        : 'text-[#991B1B] dark:text-[#F87171]'
                  }`}
                >
                  {!isPartialProjection && diagnostics.passedAll ? (
                    <ShieldCheck className="w-4 h-4" />
                  ) : (
                    <AlertTriangle className="w-4 h-4" />
                  )}
                  {isPartialProjection
                    ? 'Sesi Parsial — Bukan Vonis SKD Penuh'
                    : diagnostics.passedAll
                      ? 'Lulus Ambang Batas (Proyeksi)'
                      : 'Belum Lulus Ambang Batas (Proyeksi)'}
                  <span className={`font-normal ${c.muted}`}>· Formasi {formasiObj.label}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold">{activeAttempt.title}</h2>
                <div className={`text-xs tabular-nums ${c.muted}`}>
                  {formatAttemptDate(activeAttempt.date)} · Skor mentah {activeAttempt.totalScore}/
                  {activeAttempt.totalMax} · Total waktu {fmtDur(activeAttempt.totalTimeSec)}
                </div>
                {/* Ringkasan jumlah benar/salah/kosong — angka yang dicari
                    pengguna sejak menjawab soal pertama. */}
                <div className="flex flex-wrap items-center gap-2 pt-1.5 text-xs font-semibold tabular-nums">
                  <span className="rounded border border-[#14533C]/40 bg-[#14533C]/10 px-2.5 py-1 text-[#14533C] dark:border-[#34D399]/40 dark:bg-[#34D399]/10 dark:text-[#34D399]">
                    Benar/Sempurna: {benarCount}
                  </span>
                  <span className="rounded border border-[#991B1B]/40 bg-[#991B1B]/10 px-2.5 py-1 text-[#991B1B] dark:border-[#F87171]/40 dark:bg-[#F87171]/10 dark:text-[#F87171]">
                    Salah/Kurang optimal: {salahCount}
                  </span>
                  <span className={`rounded border px-2.5 py-1 ${c.surfaceSub}`}>
                    Kosong: {kosongCount}
                  </span>
                  {raguCount > 0 && (
                    <span className="rounded border border-[#B45309]/40 bg-[#B45309]/10 px-2.5 py-1 text-[#B45309] dark:border-[#F59E0B]/40 dark:bg-[#F59E0B]/10 dark:text-[#F59E0B]">
                      Ragu-ragu: {raguCount}
                    </span>
                  )}
                  <span className={`font-normal ${c.muted}`}>dari {totalSoal} soal</span>
                </div>
                {tkpSuboptimalAnswered > 0 && (
                  <div className={`text-[11px] ${c.muted}`}>
                    Salah/Kurang optimal termasuk {tkpSuboptimalAnswered} soal TKP bernilai 1–4 poin
                    (bukan 5).
                  </div>
                )}
                {isPartialProjection && (
                  <div className={`text-[11px] ${c.muted}`}>
                    Sesi ini tidak memuat {missingCats.join(', ')}, jadi vonis ambang batas di atas
                    hanya untuk kategori yang dikerjakan — bukan vonis SKD penuh.
                  </div>
                )}
              </div>

              <div className="text-left md:text-right">
                <div className={`text-[11px] font-semibold uppercase tracking-wider ${c.muted}`}>
                  {isPartialProjection
                    ? `Proyeksi Parsial (tanpa ${missingCats.join(', ')})`
                    : 'Proyeksi Skala 550'}
                </div>
                <div className="text-3xl font-bold tabular-nums leading-tight">
                  {diagnostics.projTotal}{' '}
                  <span className={`text-sm font-normal ${c.muted}`}>/ {projMax}</span>
                </div>
                {isPartialProjection && (
                  <div className={`text-[11px] ${c.muted}`}>Bukan proyeksi SKD penuh /550.</div>
                )}
                <div className="flex flex-wrap gap-2 mt-3 md:justify-end">
                  <button
                    onClick={handleShareImage}
                    className={`inline-flex min-h-10 items-center gap-1.5 px-4 py-2 rounded-md text-sm font-semibold transition-colors ${c.primaryBtn}`}
                  >
                    <Share2 className="w-3.5 h-3.5" /> Bagikan Hasil
                  </button>
                  <button
                    onClick={handleCopyText}
                    className={`inline-flex min-h-10 items-center gap-1.5 px-3.5 py-2 rounded-md border text-sm font-semibold transition-colors ${c.surfaceSub}`}
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Tersalin' : 'Salin Teks'}
                  </button>
                  <button
                    onClick={handleCertificate}
                    className={`inline-flex min-h-10 items-center gap-1.5 px-2.5 py-2 rounded-md text-sm font-medium underline-offset-4 hover:underline ${c.muted}`}
                  >
                    <Award className="w-3.5 h-3.5" /> Unduh Sertifikat
                  </button>
                  <button
                    onClick={() => {
                      // Area cetak (.print-area) sudah ada di bawah; beri umpan
                      // balik dulu agar klik tidak terasa tanpa efek sebelum
                      // dialog cetak bawaan browser muncul.
                      setShareMsg('Menyiapkan cetakan pembahasan…');
                      setTimeout(() => window.print(), 60);
                    }}
                    className={`inline-flex min-h-10 items-center gap-1.5 px-2.5 py-2 rounded-md text-sm font-medium underline-offset-4 hover:underline ${c.muted}`}
                  >
                    <Printer className="w-3.5 h-3.5" /> Cetak Pembahasan
                  </button>
                </div>
                {shareMsg && <div className={`text-[11px] mt-2 ${c.muted}`}>{shareMsg}</div>}
              </div>
            </div>

            {/* Per-category Margins vs Passing Grade (kategori kosong disembunyikan) */}
            <div
              className={`grid gap-4 ${
                presentCats.length === 1
                  ? 'sm:grid-cols-1'
                  : presentCats.length === 2
                    ? 'sm:grid-cols-2'
                    : 'sm:grid-cols-3'
              }`}
            >
              {(['TWK', 'TIU', 'TKP'] as const).map((cat) => {
                const cs = diagnostics.catStats[cat];
                if (cs.total === 0) return null;
                const val = diagnostics.proj[cat];
                const pgVal = formasiObj.pg[cat];
                const diff = pgVal !== null ? val - pgVal : null;
                const maxC = OFFICIAL_INFO.maxPerCat[cat];
                const pct = Math.min(100, Math.round((val / maxC) * 100));
                const barColor =
                  cat === 'TWK'
                    ? 'bg-[#14533C] dark:bg-[#34D399]'
                    : cat === 'TIU'
                      ? 'bg-[#1E3A5F] dark:bg-[#60A5FA]'
                      : 'bg-[#B45309] dark:bg-[#F59E0B]';

                return (
                  <div key={cat} className={`border rounded-md p-4 ${c.surfaceSub}`}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold">{cat}</span>
                      {diff !== null && (
                        <span
                          className={`font-mono font-bold tabular-nums ${
                            diff >= 0
                              ? 'text-[#14533C] dark:text-[#34D399]'
                              : 'text-[#991B1B] dark:text-[#F87171]'
                          }`}
                        >
                          {diff >= 0 ? `+${diff}` : diff} vs PG {pgVal}
                        </span>
                      )}
                    </div>
                    <div className="text-xl font-bold tabular-nums mb-2">
                      {val} <span className={`text-xs font-normal ${c.muted}`}>/ {maxC}</span>
                    </div>
                    <div className="h-1.5 rounded-sm bg-black/10 dark:bg-white/10 overflow-hidden">
                      <div className={`h-full ${barColor}`} style={{ width: `${pct}%` }} />
                    </div>
                    <div className={`text-[11px] tabular-nums mt-1.5 ${c.muted}`}>
                      Mentah: {cs.score}/{cs.max} ({cs.correct}/{cs.total}{' '}
                      {cat === 'TKP' ? 'poin 5' : 'benar'})
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 1b. RADAR KELEMAHAN + TREN SKOR */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className={`border rounded-lg p-5 space-y-3 ${c.surface}`}>
              <h3 className="font-bold text-sm sm:text-base flex items-center gap-2">
                <Radar className="w-4 h-4 text-[#14533C] dark:text-[#34D399]" />
                Radar Akurasi Sub-materi
              </h3>
              {radarData.length >= 3 ? (
                <>
                  <WeaknessRadar data={radarData} answeredByKey={answeredByCatSubtopic} />
                  <div className="space-y-1.5">
                    <div
                      className={`text-[11px] font-semibold uppercase tracking-wider ${c.muted}`}
                    >
                      Semua sub-materi (terlemah → terkuat)
                    </div>
                    <ul className="grid gap-x-5 gap-y-1 sm:grid-cols-2">
                      {radarData.map((s, i) => {
                        const unattempted =
                          (answeredByCatSubtopic.get(`${s.category}:${s.subtopic}`) ?? 0) === 0;
                        return (
                          <li
                            key={`${s.category}:${s.subtopic}`}
                            className="flex items-center justify-between gap-2 text-xs"
                          >
                            <span className="truncate">
                              {s.subtopic} <span className={c.muted}>({s.category})</span>
                            </span>
                            <span className="flex items-center gap-2 shrink-0">
                              {unattempted ? (
                                <span className={`italic ${c.muted}`}>belum dicoba</span>
                              ) : (
                                <span
                                  className={`font-bold tabular-nums ${
                                    i < 3 ? 'text-[#991B1B] dark:text-[#F87171]' : ''
                                  }`}
                                >
                                  {s.pct}%
                                </span>
                              )}
                              {i < 3 && (
                                <button
                                  onClick={() => jumpToDrillSubtopic(s.category, s.subtopic)}
                                  className={`min-h-9 px-3 py-1.5 rounded border text-xs font-semibold ${c.surfaceSub}`}
                                >
                                  Latih
                                </button>
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </>
              ) : (
                <p className={`text-xs leading-relaxed ${c.muted}`}>
                  Radar butuh minimal 3 sub-materi dalam satu sesi. Selesaikan simulasi yang lebih
                  lengkap untuk melihat peta akurasimu.
                </p>
              )}
            </div>

            <div className={`border rounded-lg p-5 space-y-3 ${c.surface}`}>
              <h3 className="font-bold text-sm sm:text-base flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#14533C] dark:text-[#34D399]" />
                Tren Skor Antar-percobaan
              </h3>
              {trend.points.length >= 2 ? (
                <>
                  <TrendChart points={trend.points} pgTotal={pgTotal} />
                  <div className={`flex flex-wrap gap-x-5 gap-y-1 text-xs tabular-nums ${c.muted}`}>
                    <span>
                      Terbaik{' '}
                      <strong className="text-[#14533C] dark:text-[#34D399]">{trend.best}</strong>
                    </span>
                    <span>
                      Rata-rata <strong>{trend.average}</strong>
                    </span>
                    <span>
                      Terakhir <strong>{trend.latest}</strong>
                    </span>
                    <span>
                      {trend.points.length} percobaan · proyeksi per kategori
                      {trend.points.some((p) => p.isPartial)
                        ? ' · sesi parsial (Mini/drill) tidak sebanding penuh dengan /550'
                        : ' /550'}
                    </span>
                  </div>
                </>
              ) : (
                <p className={`text-xs leading-relaxed ${c.muted}`}>
                  Tren muncul setelah minimal 2 percobaan tercatat. Selesaikan satu simulasi lagi
                  untuk melihat arah skormu.
                </p>
              )}
            </div>
          </div>

          {/* 2. KELEMAHAN UTAMA (SUB-MATERI RANKED) + 3. DIAGNOSIS PERILAKU */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Top Weak Spots */}
            <div className={`lg:col-span-2 border rounded-lg p-5 space-y-4 ${c.surface}`}>
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm sm:text-base flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#991B1B] dark:text-[#F87171]" />
                  Peringkat Kelemahan Sub-materi
                </h3>
                <span className={`text-[11px] ${c.muted}`}>Terlemah → Terkuat</span>
              </div>

              <div className="space-y-3">
                {diagnostics.rankedSubtopics.slice(0, 5).map((s) => (
                  <div
                    key={s.subtopic}
                    className={`border rounded-md p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${c.surfaceSub}`}
                  >
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <div className="font-semibold truncate">
                          {s.subtopic}{' '}
                          <span className={`font-normal ${c.muted}`}>({s.category})</span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 tabular-nums">
                          {(answeredBySubtopic.get(s.subtopic) ?? 0) === 0 ? (
                            <span
                              className={`text-[11px] font-bold px-1.5 py-0.5 rounded ${c.surfaceSub} ${c.muted}`}
                            >
                              Belum dicoba
                            </span>
                          ) : (
                            <>
                              <span
                                className={`text-[11px] font-bold px-1.5 py-0.5 rounded ${
                                  s.pct < 60
                                    ? 'bg-[#991B1B]/10 text-[#991B1B] dark:text-[#F87171]'
                                    : s.pct < 80
                                      ? 'bg-[#B45309]/10 text-[#B45309] dark:text-[#F59E0B]'
                                      : 'bg-[#14533C]/10 text-[#14533C] dark:text-[#34D399]'
                                }`}
                              >
                                {s.status}
                              </span>
                              <span className="font-bold">{s.pct}%</span>
                            </>
                          )}
                        </div>
                      </div>
                      <div className="h-1.5 rounded-sm bg-black/10 dark:bg-white/10 overflow-hidden">
                        <div
                          className={`h-full ${
                            s.pct < 60
                              ? 'bg-[#991B1B] dark:bg-[#F87171]'
                              : s.pct < 80
                                ? 'bg-[#B45309] dark:bg-[#F59E0B]'
                                : 'bg-[#14533C] dark:bg-[#34D399]'
                          }`}
                          style={{ width: `${s.pct}%` }}
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => jumpToDrillSubtopic(s.category, s.subtopic)}
                      className={`shrink-0 min-h-10 px-3.5 py-2 rounded border text-sm font-semibold transition-colors ${c.surface} hover:border-[#14533C] dark:hover:border-[#34D399]`}
                    >
                      Latih Sub-materi
                    </button>
                  </div>
                ))}
                {diagnostics.rankedSubtopics.length > 5 && (
                  <details className="group">
                    <summary
                      className={`cursor-pointer list-none text-sm font-semibold py-2 text-[#14533C] dark:text-[#34D399]`}
                    >
                      Lihat {diagnostics.rankedSubtopics.length - 5} sub-materi lainnya
                    </summary>
                    <div className="space-y-3 pt-2">
                      {diagnostics.rankedSubtopics.slice(5).map((s) => (
                        <div
                          key={s.subtopic}
                          className="flex items-center justify-between gap-3 text-sm py-1"
                        >
                          <span className="truncate">
                            {s.subtopic} <span className={c.muted}>({s.category})</span>
                          </span>
                          <span className="flex items-center gap-3 shrink-0 tabular-nums">
                            {(answeredBySubtopic.get(s.subtopic) ?? 0) === 0 ? (
                              <span className={`italic ${c.muted}`}>belum dicoba</span>
                            ) : (
                              <span className="font-bold">{s.pct}%</span>
                            )}
                            <button
                              onClick={() => jumpToDrillSubtopic(s.category, s.subtopic)}
                              className={`min-h-9 px-3 py-1.5 rounded border text-xs font-semibold ${c.surfaceSub}`}
                            >
                              Latih
                            </button>
                          </span>
                        </div>
                      ))}
                    </div>
                  </details>
                )}
              </div>
            </div>

            {/* Behavioral Diagnostics */}
            <div className={`border rounded-lg p-5 space-y-4 h-fit ${c.surface}`}>
              <h3 className="font-bold text-sm sm:text-base flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#B45309] dark:text-[#F59E0B]" />
                Diagnosis Perilaku Pengerjaan
              </h3>

              <div className="text-sm divide-y divide-[#E4E3DE] dark:divide-[#2A2A27]">
                <div className="py-3.5 first:pt-0 last:pb-0">
                  <div
                    className={`uppercase tracking-wider font-semibold text-[10px] mb-1 ${c.muted}`}
                  >
                    TKP Poin Hilang
                  </div>
                  {diagnostics.catStats.TKP.total === 0 ? (
                    <>
                      <div className="text-base font-bold">Tidak ada soal TKP</div>
                      <p className={`mt-1 leading-relaxed ${c.muted}`}>
                        Sesi ini tidak memuat soal TKP, jadi tidak ada diagnosis TKP untuk sesi ini.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="text-base font-bold tabular-nums text-[#B45309] dark:text-[#F59E0B]">
                        −{diagnostics.tkpLostPoints} poin optimal
                      </div>
                      <p className={`mt-1 leading-relaxed ${c.muted}`}>
                        {tkpSuboptimalAnswered > 0 && tkpBlankCount > 0
                          ? `${tkpSuboptimalAnswered} soal TKP terjawab mendapat skor 1–4, dan ${tkpBlankCount} soal TKP kosong (0 poin). Setiap opsi 5 sangat menentukan lolos PG.`
                          : tkpSuboptimalAnswered > 0
                            ? `${tkpSuboptimalAnswered} soal TKP terjawab mendapat skor 1–4. Setiap opsi 5 sangat menentukan lolos PG.`
                            : tkpBlankCount > 0
                              ? `${tkpBlankCount} soal TKP kosong (0 poin) — bukan skor 1–4. Menjawab TKP selalu memberi minimal 1 poin.`
                              : 'Seluruh soal TKP mencapai skor optimal 5.'}
                      </p>
                    </>
                  )}
                </div>

                <div className="py-3.5 first:pt-0 last:pb-0">
                  <div
                    className={`uppercase tracking-wider font-semibold text-[10px] mb-1 ${c.muted}`}
                  >
                    Jebakan Ragu-ragu
                  </div>
                  <div className="text-sm font-bold tabular-nums">
                    {diagnostics.flaggedTotal === 0
                      ? '0 soal ditandai'
                      : `Akurasi Ragu: ${diagnostics.flaggedAcc}% vs Yakin: ${diagnostics.confidentAcc ?? 0}%`}
                  </div>
                  <p className={`mt-1 leading-relaxed ${c.muted}`}>
                    {diagnostics.flaggedTotal > 0
                      ? `${diagnostics.flaggedTotal} soal ditandai ragu-ragu. Perkuat materi yang sering memicu keraguan.`
                      : 'Anda tidak menandai soal ragu-ragu pada sesi ini.'}
                  </p>
                </div>

                <div className="py-3.5 first:pt-0 last:pb-0">
                  <div
                    className={`uppercase tracking-wider font-semibold text-[10px] mb-1 ${c.muted}`}
                  >
                    Kecepatan vs Akurasi
                  </div>
                  <div className="flex justify-between font-mono tabular-nums font-semibold">
                    <span>Benar: {fmtDur(diagnostics.avgRightSec)}/soal</span>
                    <span>Salah: {fmtDur(diagnostics.avgWrongSec)}/soal</span>
                  </div>
                  <p className={`mt-1.5 leading-relaxed ${c.muted}`}>
                    {diagnostics.rushedWrongCount > 0 &&
                      `${diagnostics.rushedWrongCount} salah karena terburu-buru (<15d). `}
                    {diagnostics.stuckWrongCount > 0 &&
                      `${diagnostics.stuckWrongCount} salah setelah stuck (>90d). `}
                    {diagnostics.rushedWrongCount === 0 &&
                      diagnostics.stuckWrongCount === 0 &&
                      'Ritme waktu pengerjaan cukup terkendali.'}
                  </p>
                </div>

                {diagnostics.blankCount > 0 && (
                  <div className="p-3 rounded-md border border-[#991B1B]/40 bg-[#991B1B]/5 text-[#991B1B] dark:text-[#F87171]">
                    <div className="font-bold tabular-nums">
                      {diagnostics.blankCount} Soal Kosong
                    </div>
                    <p className="mt-0.5 text-[11px]">
                      Tidak ada penalti nilai minus di SKD. Pastikan semua soal terjawab sebelum
                      waktu habis.
                    </p>
                  </div>
                )}

                {speed && (
                  <div className="py-3.5 first:pt-0 last:pb-0">
                    <div
                      className={`uppercase tracking-wider font-semibold text-[10px] mb-1 flex items-center gap-1 ${c.muted}`}
                    >
                      <Gauge className="w-3 h-3" /> Kecepatan & Jenis Kesalahan
                    </div>
                    <div className="flex justify-between font-mono tabular-nums font-semibold">
                      {presentCats.map((cat) => (
                        <span key={cat}>
                          {cat}: {speed.avgSecByCategory[cat]}d/soal
                        </span>
                      ))}
                    </div>
                    <p className={`mt-1.5 leading-relaxed ${c.muted}`}>
                      Terburu-buru (salah &lt;10d): {speed.rushedWrong} · Terjebak (salah &gt;90d):{' '}
                      {speed.trappedWrong} · Kosong: {speed.unanswered}.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4. REVIEW SOAL MENDALAM */}
          <details className="group space-y-4">
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2 py-1">
              <h3 className="font-bold text-base">
                Review Soal Mendalam{' '}
                <span className={`text-sm font-normal tabular-nums ${c.muted}`}>
                  ({filteredReview.length} soal — ketuk untuk membuka)
                </span>
              </h3>
            </summary>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'ALL', label: 'Semua' },
                  { id: 'WEAK', label: 'Salah / Kurang Optimal' },
                  { id: 'FLAGGED', label: 'Ragu-ragu' },
                  { id: 'TWK', label: 'TWK' },
                  { id: 'TIU', label: 'TIU' },
                  { id: 'TKP', label: 'TKP' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setReviewFilter(f.id)}
                    className={`min-h-9 px-3 py-1.5 rounded text-sm font-semibold ${
                      reviewFilter === f.id ? c.primaryBtn : `border ${c.surface}`
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredReview.map((d) => {
                const q = d.question;
                return (
                  <div key={q.id} className={`border rounded-lg p-5 space-y-3 ${c.surface}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{q.category}</span>
                        <span className={c.muted}>· {q.subtopic}</span>
                        {d.isFlagged && (
                          <span className="px-1.5 py-0.5 rounded bg-[#B45309]/15 text-[#B45309] dark:text-[#F59E0B] font-semibold">
                            Ragu-ragu
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 tabular-nums">
                        <span className={`px-1.5 py-0.5 rounded border font-mono ${c.surfaceSub}`}>
                          {fmtDur(d.timeSpentSec)}
                        </span>
                        <span
                          className={`font-bold ${
                            d.isPerfect
                              ? 'text-[#14533C] dark:text-[#34D399]'
                              : 'text-[#991B1B] dark:text-[#F87171]'
                          }`}
                        >
                          +{d.earned} / 5
                        </span>
                      </div>
                    </div>

                    <p className="text-sm whitespace-pre-line">{q.question}</p>

                    <div className={`p-3 rounded-md border text-xs space-y-1 ${c.surfaceSub}`}>
                      <div>
                        <span className={c.muted}>Jawabanmu: </span>
                        <span className="font-semibold">
                          {d.userAns !== undefined
                            ? `${String.fromCharCode(65 + d.userAns)}. ${q.options[d.userAns]}`
                            : 'Tidak dijawab'}
                        </span>
                      </div>
                      <div>
                        <span className={c.muted}>Kunci Optimal: </span>
                        <span className="font-semibold text-[#14533C] dark:text-[#34D399]">
                          {(() => {
                            const bestIdx =
                              (q.category === 'TKP' ? q.scores?.indexOf(5) : q.correct) ?? 0;
                            return `${String.fromCharCode(65 + bestIdx)}. ${q.options[bestIdx]}`;
                          })()}
                        </span>
                      </div>
                      <div
                        className={`pt-1.5 mt-1.5 border-t leading-relaxed ${c.border} ${c.muted}`}
                      >
                        {q.explanation}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </details>

          {/* Area cetak: hanya tampil saat print (lihat lib/print.css) */}
          <div className="print-area" aria-hidden="true">
            <h1>Pembahasan — {activeAttempt.title}</h1>
            <div className="print-meta">
              SKDPrep · {formatAttemptDate(activeAttempt.date)} · Formasi {formasiObj.label} · Skor
              mentah {activeAttempt.totalScore}/{activeAttempt.totalMax} ·{' '}
              {isPartialProjection
                ? `Proyeksi parsial (tanpa ${missingCats.join(', ')})`
                : 'Proyeksi'}{' '}
              {diagnostics.projTotal}/{projMax} · Benar/Sempurna {benarCount} · Salah/Kurang optimal{' '}
              {salahCount} · Kosong {kosongCount}
            </div>
            {activeAttempt.details.map((d, i) => {
              const q = d.question;
              const bestIdx = (q.category === 'TKP' ? q.scores?.indexOf(5) : q.correct) ?? 0;
              return (
                <div key={q.id} className="print-item">
                  <div className="print-q-head">
                    {i + 1}. {q.category} · {q.subtopic} · +{d.earned}/5
                  </div>
                  <div className="print-question">{q.question}</div>
                  <ol type="A">
                    {q.options.map((opt, oi) => (
                      <li key={oi}>
                        {opt}
                        {q.category === 'TKP' && q.scores ? ` (${q.scores[oi]} poin)` : ''}
                        {oi === bestIdx ? ' ✓' : ''}
                      </li>
                    ))}
                  </ol>
                  <div className="print-answer">
                    Jawabanmu:{' '}
                    {d.userAns !== undefined
                      ? `${String.fromCharCode(65 + d.userAns)}. ${q.options[d.userAns]}`
                      : 'Tidak dijawab'}{' '}
                    · Kunci optimal: {String.fromCharCode(65 + bestIdx)}. {q.options[bestIdx]}
                  </div>
                  <div className="print-explanation">{q.explanation}</div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
