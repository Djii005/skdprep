// Sertifikat latihan mandiri: PNG landscape 1600x1131 di canvas,
// gaya editorial hijau yang sama dengan kartu hasil (shareCard.ts).
// Bukan dokumen resmi — disclaimer tercetak di gambar.
import type { ShareCardData } from './shareCard';

const W = 1600;
const H = 1131;
const PAD = 110;
const C = {
  bg: '#F7F7F5',
  accent: '#14533C',
  accentSoft: '#34D399',
  ink: '#1A1A18',
  muted: '#6B6B65',
  rule: '#E4E3DE',
  below: '#991B1B',
} as const;
const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';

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

export async function renderCertificatePng(data: ShareCardData): Promise<Blob> {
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
  // Bingkai editorial: garis hijau luar + garis tipis dalam.
  ctx.strokeStyle = C.accent;
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, W - 72, H - 72);
  ctx.strokeStyle = C.rule;
  ctx.lineWidth = 2;
  ctx.strokeRect(56, 56, W - 112, H - 112);
  ctx.textBaseline = 'alphabetic';

  // Wordmark tengah atas.
  const mark = 72;
  const markX = W / 2 - 150;
  ctx.fillStyle = C.accent;
  roundRect(ctx, markX, 110, mark, mark, 16);
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 10;
  ctx.lineCap = 'square';
  ctx.beginPath();
  ctx.moveTo(markX + 18, 148);
  ctx.lineTo(markX + 32, 162);
  ctx.lineTo(markX + 55, 130);
  ctx.stroke();
  ctx.fillStyle = C.accentSoft;
  ctx.beginPath();
  ctx.arc(markX + 59, 123, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = C.ink;
  ctx.font = `800 52px ${SANS}`;
  ctx.fillText('SKD', markX + 92, 164);
  const skdW = ctx.measureText('SKD').width;
  ctx.font = `500 52px ${SANS}`;
  ctx.fillText('Prep', markX + 92 + skdW, 164);

  ctx.textAlign = 'center';
  ctx.fillStyle = C.muted;
  ctx.font = `600 24px ${SANS}`;
  // tracked() menggambar dari kiri; hitung lebar kasar untuk menengahkan.
  const eyebrow = 'LATIHAN MANDIRI SKD CPNS · EDISI KEPMENPANRB 674/2026';
  const eyebrowW = ctx.measureText(eyebrow).width + eyebrow.length * 4;
  tracked(ctx, eyebrow, W / 2 - eyebrowW / 2, 258, 4);

  ctx.fillStyle = C.ink;
  ctx.font = `800 84px ${SANS}`;
  ctx.fillText('Sertifikat Latihan SKD', W / 2, 352);

  ctx.fillStyle = C.muted;
  ctx.font = `500 30px ${SANS}`;
  ctx.fillText(
    fitText(ctx, `${data.title} · Formasi ${data.formasiLabel} · ${data.dateLabel}`, W - PAD * 2),
    W / 2,
    412,
  );

  // Skor besar.
  ctx.fillStyle = data.passed ? C.accent : C.below;
  ctx.font = `800 190px ${SANS}`;
  const score = String(data.projTotal);
  const scoreW = ctx.measureText(score).width;
  ctx.font = `500 56px ${SANS}`;
  const suffix = ` / ${data.projMax ?? 550}`;
  const suffixW = ctx.measureText(suffix).width;
  const startX = W / 2 - (scoreW + suffixW) / 2;
  ctx.textAlign = 'left';
  ctx.fillStyle = data.passed ? C.accent : C.below;
  ctx.font = `800 190px ${SANS}`;
  ctx.fillText(score, startX, 620);
  ctx.fillStyle = C.muted;
  ctx.font = `500 56px ${SANS}`;
  ctx.fillText(suffix, startX + scoreW, 620);
  ctx.textAlign = 'center';
  ctx.font = `600 22px ${SANS}`;
  const projLabel = data.isPartial
    ? 'PROYEKSI PARSIAL — BUKAN VONIS SKD PENUH'
    : data.passed
      ? 'PROYEKSI SKALA SKD PENUH — LULUS AMBANG BATAS'
      : 'PROYEKSI SKALA SKD PENUH — BELUM LULUS AMBANG BATAS';
  const projW = ctx.measureText(projLabel).width + projLabel.length * 3;
  tracked(ctx, projLabel, W / 2 - projW / 2, 668, 3);

  // Per subtes, tiga kolom.
  const colW = (W - PAD * 2) / 3;
  data.categories.forEach((cat, i) => {
    const cx = PAD + colW * i + colW / 2;
    if (i > 0) {
      ctx.strokeStyle = C.rule;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(PAD + colW * i, 716);
      ctx.lineTo(PAD + colW * i, 852);
      ctx.stroke();
    }
    ctx.fillStyle = C.muted;
    ctx.font = `700 26px ${SANS}`;
    ctx.fillText(cat.label, cx, 756);
    const passed = cat.threshold === null || cat.value >= cat.threshold;
    ctx.fillStyle = passed ? C.accent : C.below;
    ctx.font = `800 64px ${SANS}`;
    ctx.fillText(String(cat.value), cx, 828);
    ctx.fillStyle = C.muted;
    ctx.font = `500 24px ${MONO}`;
    ctx.fillText(
      cat.threshold === null ? `dari ${cat.max}` : `dari ${cat.max} · ambang ${cat.threshold}`,
      cx,
      868,
    );
  });

  ctx.strokeStyle = C.rule;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD, 930);
  ctx.lineTo(W - PAD, 930);
  ctx.stroke();

  ctx.fillStyle = C.muted;
  ctx.font = `500 25px ${SANS}`;
  ctx.fillText('Sertifikat latihan mandiri dari SKDPrep — bukan dokumen resmi BKN.', W / 2, 992);
  ctx.font = `500 23px ${SANS}`;
  ctx.fillText('Latihan gratis, tanpa akun, tanpa paywall.', W / 2, 1032);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Gagal membuat gambar PNG.'))),
      'image/png',
    );
  });
}

export async function downloadCertificate(data: ShareCardData): Promise<void> {
  const blob = await renderCertificatePng(data);
  const url = URL.createObjectURL(blob);
  try {
    const a = document.createElement('a');
    a.href = url;
    a.download = `skdprep-sertifikat-${data.projTotal}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
