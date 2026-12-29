// Kartu hasil yang bisa dibagikan: gambar PNG 1080x1350 di canvas +
// teks ringkasan siap tempel ke WhatsApp. Tanpa dependensi eksternal.
// (Layout canvas diadaptasi dari konsultasi Gemini Helium: jangan skalakan
// canvas dengan devicePixelRatio untuk PNG ukuran tetap, ukur teks setelah
// ctx.font dipasang, tracking manual agar konsisten antar-browser.)

export interface ShareCategory {
  label: string;
  value: number;
  max: number;
  threshold: number | null;
}

export interface ShareCardData {
  title: string;
  dateLabel: string;
  formasiLabel: string;
  passed: boolean;
  projTotal: number;
  /** Maks proyeksi sesi ini (550 penuh; lebih kecil bila parsial). */
  projMax?: number;
  /** true bila sesi tidak memuat semua kategori (Mini TO/drill). */
  isPartial?: boolean;
  categories: ShareCategory[];
  weakestTopic: string | null;
}

const W = 1080;
const H = 1350;
const PAD = 88;
const INNER = W - PAD * 2;
const C = {
  bg: '#F7F7F5',
  accent: '#14533C',
  accentSoft: '#34D399',
  ink: '#1A1A18',
  muted: '#6B6B65',
  rule: '#E4E3DE',
  track: '#E9E9E4',
  below: '#991B1B',
} as const;
const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

function fitText(ctx: CanvasRenderingContext2D, text: string, maxW: number): string {
  if (ctx.measureText(text).width <= maxW) return text;
  let t = text;
  while (t.length > 0 && ctx.measureText(`${t}…`).width > maxW) t = t.slice(0, -1);
  return `${t}…`;
}

function tracked(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  tracking: number,
): void {
  let cursor = x;
  for (const ch of text) {
    ctx.fillText(ch, cursor, y);
    cursor += ctx.measureText(ch).width + tracking;
  }
}

function rule(ctx: CanvasRenderingContext2D, y: number): void {
  ctx.strokeStyle = C.rule;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD, y);
  ctx.lineTo(W - PAD, y);
  ctx.stroke();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function renderShareCardPng(data: ShareCardData): Promise<Blob> {
  try {
    await document.fonts.ready;
  } catch {}
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D tidak tersedia di browser ini.');

  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = C.accent;
  ctx.fillRect(0, 0, W, 12);
  ctx.textBaseline = 'alphabetic';

  // Wordmark: kotak hijau + centang, meniru logo di header.
  ctx.fillStyle = C.accent;
  roundRect(ctx, PAD, 64, 64, 64, 14);
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 9;
  ctx.lineCap = 'square';
  ctx.beginPath();
  ctx.moveTo(PAD + 16, 97);
  ctx.lineTo(PAD + 28, 110);
  ctx.lineTo(PAD + 49, 82);
  ctx.stroke();
  ctx.fillStyle = C.accentSoft;
  ctx.beginPath();
  ctx.arc(PAD + 52, 76, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = C.ink;
  ctx.font = `800 44px ${SANS}`;
  ctx.fillText('SKD', PAD + 84, 112);
  const skdW = ctx.measureText('SKD').width;
  ctx.font = `500 44px ${SANS}`;
  ctx.fillText('Prep', PAD + 84 + skdW, 112);

  ctx.fillStyle = C.muted;
  ctx.font = `500 24px ${MONO}`;
  ctx.textAlign = 'right';
  ctx.fillText(data.dateLabel, W - PAD, 112);
  ctx.textAlign = 'left';

  rule(ctx, 168);

  // Status + judul
  ctx.fillStyle = data.passed ? C.accent : C.below;
  ctx.font = `700 22px ${SANS}`;
  tracked(
    ctx,
    data.passed ? 'LULUS AMBANG BATAS (PROYEKSI)' : 'BELUM LULUS AMBANG BATAS (PROYEKSI)',
    PAD,
    228,
    2,
  );
  ctx.fillStyle = C.muted;
  ctx.font = `500 26px ${SANS}`;
  ctx.fillText(fitText(ctx, `${data.title} · Formasi ${data.formasiLabel}`, INNER), PAD, 272);

  // Skor besar
  ctx.fillStyle = C.accent;
  ctx.font = `800 230px ${SANS}`;
  const score = String(data.projTotal);
  ctx.fillText(score, PAD - 6, 500);
  const scoreW = ctx.measureText(score).width;
  ctx.fillStyle = C.muted;
  ctx.font = `500 64px ${SANS}`;
  ctx.fillText(`/ ${data.projMax ?? 550}`, PAD + scoreW + 18, 500);
  ctx.font = `600 20px ${SANS}`;
  tracked(ctx, data.isPartial ? 'PROYEKSI PARSIAL — BUKAN SKALA SKD PENUH' : 'PROYEKSI SKALA SKD PENUH', PAD, 548, 3);

  rule(ctx, 592);

  // Bar per subtes vs ambang batas (tanda garis = ambang)
  ctx.fillStyle = C.muted;
  ctx.font = `600 20px ${SANS}`;
  tracked(ctx, 'PER SUBTES VS AMBANG BATAS', PAD, 644, 3);

  let y = 700;
  for (const cat of data.categories) {
    const ratio = cat.max > 0 ? clamp01(cat.value / cat.max) : 0;
    const passed = cat.threshold === null || cat.value >= cat.threshold;
    const metric =
      cat.threshold === null
        ? `${cat.value} / ${cat.max}`
        : `${cat.value} / ${cat.max} · ambang ${cat.threshold}`;
    ctx.font = `600 26px ${MONO}`;
    ctx.fillStyle = passed ? C.accent : C.below;
    ctx.textAlign = 'right';
    ctx.fillText(metric, W - PAD, y);
    ctx.textAlign = 'left';
    ctx.fillStyle = C.ink;
    ctx.font = `700 30px ${SANS}`;
    ctx.fillText(cat.label, PAD, y);

    const barY = y + 18;
    ctx.fillStyle = C.track;
    roundRect(ctx, PAD, barY, INNER, 16, 8);
    ctx.fill();
    if (ratio > 0) {
      ctx.fillStyle = passed ? C.accent : C.below;
      roundRect(ctx, PAD, barY, Math.max(16, INNER * ratio), 16, 8);
      ctx.fill();
    }
    if (cat.threshold !== null && cat.max > 0) {
      const tickX = PAD + INNER * clamp01(cat.threshold / cat.max);
      ctx.fillStyle = C.ink;
      ctx.fillRect(tickX - 2, barY - 7, 4, 30);
    }
    y += 112;
  }

  // Topik terlemah
  rule(ctx, 1052);
  ctx.fillStyle = C.accent;
  ctx.font = `600 20px ${SANS}`;
  tracked(ctx, 'FOKUS LATIHAN BERIKUTNYA', PAD, 1104, 3);
  ctx.fillStyle = C.ink;
  ctx.font = `600 40px ${SANS}`;
  ctx.fillText(fitText(ctx, data.weakestTopic ?? 'Pertahankan ritme latihanmu', INNER), PAD, 1160);

  // Footer
  rule(ctx, 1216);
  ctx.fillStyle = C.muted;
  ctx.font = `500 24px ${SANS}`;
  ctx.fillText('Latihan gratis di SKDPrep — tanpa akun, tanpa paywall.', PAD, 1272);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Gagal membuat gambar PNG.'))),
      'image/png',
    );
  });
}

export async function downloadShareCard(data: ShareCardData): Promise<void> {
  const blob = await renderShareCardPng(data);
  const url = URL.createObjectURL(blob);
  try {
    const a = document.createElement('a');
    a.href = url;
    a.download = `skdprep-hasil-${data.projTotal}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

export function buildShareText(data: ShareCardData): string {
  const lines = [
    `Hasil simulasi SKD saya di SKDPrep (${data.dateLabel})`,
    `Proyeksi skor: ${data.projTotal}/${data.projMax ?? 550}${
      data.isPartial
        ? ' (proyeksi parsial, bukan vonis SKD penuh)'
        : data.passed
          ? ' — lulus ambang batas ✅'
          : ' — belum lulus ambang batas'
    } (Formasi ${data.formasiLabel})`,
    ...data.categories.map(
      (cat) =>
        `${cat.label}: ${cat.value}/${cat.max}${
          cat.threshold === null ? '' : ` (ambang ${cat.threshold})`
        }`,
    ),
  ];
  if (data.weakestTopic) lines.push(`Fokus latihan berikutnya: ${data.weakestTopic}`);
  lines.push('Latihan gratis, tanpa akun & tanpa paywall di SKDPrep.');
  return lines.join('\n');
}

/** Salin teks; fallback textarea untuk browser tanpa Clipboard API. */
export async function copyShareText(data: ShareCardData): Promise<boolean> {
  const text = buildShareText(data);
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {}
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}
