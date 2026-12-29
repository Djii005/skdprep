// Renderer SVG untuk soal figural (serial/analogi/matriks bentuk).
// Bentuk digambar dari kode: tajam di semua ukuran, mengikuti warna tema
// lewat currentColor / token stroke, tanpa gambar raster.
import type { ReactNode } from 'react';
import type { FigureCell, FigureGlyph, FigureShape, QuestionFigureSpec } from '../types';

const GLYPH_R = 10; // jari-jari standar satu bentuk
const GLYPH_STEP = 26; // jarak antar bentuk dalam satu sel
const CELL_H = 58;

function polygonPoints(cx: number, cy: number, r: number, sides: number, startDeg: number) {
  return Array.from({ length: sides }, (_, i) => {
    const a = ((startDeg + (360 / sides) * i) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(' ');
}

function starPoints(cx: number, cy: number, r: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = ((-90 + 36 * i) * Math.PI) / 180;
    return `${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`;
  }).join(' ');
}

/** Satu bentuk di titik (cx, cy). */
function renderGlyph(
  glyph: FigureGlyph,
  cx: number,
  cy: number,
  color: string,
  key: string,
): ReactNode {
  const r = GLYPH_R * (glyph.size ?? 1);
  const filled = glyph.filled === true;
  const common = {
    fill: filled ? color : 'none',
    stroke: color,
    strokeWidth: 2,
    strokeLinejoin: 'round' as const,
    strokeLinecap: 'round' as const,
  };
  let body: ReactNode;
  switch (glyph.shape as FigureShape) {
    case 'triangle':
      body = <polygon points={polygonPoints(cx, cy + 1, r + 1, 3, -90)} {...common} />;
      break;
    case 'square':
      body = (
        <rect x={cx - r * 0.85} y={cy - r * 0.85} width={r * 1.7} height={r * 1.7} {...common} />
      );
      break;
    case 'circle':
      body =
        glyph.filled === 'half' ? (
          <g>
            <circle cx={cx} cy={cy} r={r * 0.9} {...common} />
            <path
              d={`M ${cx} ${cy - r * 0.9} A ${r * 0.9} ${r * 0.9} 0 0 1 ${cx} ${cy + r * 0.9} Z`}
              fill={color}
            />
          </g>
        ) : (
          <circle cx={cx} cy={cy} r={r * 0.9} {...common} />
        );
      break;
    case 'star':
      body = <polygon points={starPoints(cx, cy, r + 1)} {...common} />;
      break;
    case 'diamond':
      body = <polygon points={polygonPoints(cx, cy, r, 4, -90)} {...common} />;
      break;
    case 'pentagon':
      body = <polygon points={polygonPoints(cx, cy, r, 5, -90)} {...common} />;
      break;
    case 'hexagon':
      body = <polygon points={polygonPoints(cx, cy, r, 6, 0)} {...common} />;
      break;
    case 'arrow':
      body = (
        <g stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          <line x1={cx} y1={cy + r} x2={cx} y2={cy - r + 2} />
          <polyline
            points={`${cx - r * 0.55},${cy - r * 0.35} ${cx},${cy - r} ${cx + r * 0.55},${cy - r * 0.35}`}
            fill="none"
          />
        </g>
      );
      break;
    case 'cross':
      body = (
        <g stroke={color} strokeWidth={2.4} strokeLinecap="round">
          <line x1={cx - r * 0.75} y1={cy - r * 0.75} x2={cx + r * 0.75} y2={cy + r * 0.75} />
          <line x1={cx + r * 0.75} y1={cy - r * 0.75} x2={cx - r * 0.75} y2={cy + r * 0.75} />
        </g>
      );
      break;
    case 'dot':
      body = <circle cx={cx} cy={cy} r={r * 0.42} fill={color} />;
      break;
    default:
      body = null;
  }
  if (glyph.rotate) {
    return (
      <g key={key} transform={`rotate(${glyph.rotate} ${cx} ${cy})`}>
        {body}
      </g>
    );
  }
  return <g key={key}>{body}</g>;
}

/** Daftar glyph hasil ekspansi count, untuk hitung lebar & render. */
function expandGlyphs(cell: FigureCell): FigureGlyph[] {
  const out: FigureGlyph[] = [];
  for (const g of cell.shapes ?? []) {
    for (let i = 0; i < (g.count ?? 1); i++) out.push(g);
  }
  return out;
}

function cellGlyphCount(cell: FigureCell): number {
  return Math.max(1, expandGlyphs(cell).length);
}

function cellWidth(cell: FigureCell): number {
  return Math.max(52, cellGlyphCount(cell) * GLYPH_STEP + 18);
}

/** Isi satu sel (bentuk-bentuk atau teks) di dalam kotak x..x+w, y..y+h. */
function renderCellContent(
  cell: FigureCell,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  keyPrefix: string,
): ReactNode {
  if (cell.text) {
    return (
      <text
        key={keyPrefix}
        x={x + w / 2}
        y={y + h / 2 + 7}
        textAnchor="middle"
        fill={color}
        fontSize="20"
        fontWeight="700"
        fontFamily="inherit"
      >
        {cell.text}
      </text>
    );
  }
  const glyphs = expandGlyphs(cell);
  const totalW = (glyphs.length - 1) * GLYPH_STEP;
  const startX = x + w / 2 - totalW / 2;
  return glyphs.map((g, i) =>
    renderGlyph(g, startX + i * GLYPH_STEP, y + h / 2, color, `${keyPrefix}-${i}`),
  );
}

interface QuestionFigureProps {
  spec: QuestionFigureSpec;
  strokeColor?: string;
  accentColor?: string;
}

/** Gambar pola soal: deret/analogi berbaris, atau matriks 3x3. */
export default function QuestionFigure({
  spec,
  strokeColor = 'currentColor',
  accentColor = '#14533C',
}: QuestionFigureProps) {
  const color = strokeColor;

  if (spec.kind === 'matrix') {
    const cells = spec.cells.slice(0, 9);
    const w = Math.max(...cells.map((c) => (typeof c === 'object' ? cellWidth(c) : 52)), 64);
    const gap = 8;
    const totalW = w * 3 + gap * 2;
    const totalH = CELL_H * 3 + gap * 2;
    return (
      <svg
        viewBox={`0 0 ${totalW} ${totalH}`}
        className="mx-auto block h-auto w-full max-w-[300px]"
        role="img"
        aria-label={spec.label}
      >
        {cells.map((cell, i) => {
          const x = (i % 3) * (w + gap);
          const y = Math.floor(i / 3) * (CELL_H + gap);
          if (cell === '?') {
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={CELL_H}
                  rx={6}
                  fill={accentColor}
                  fillOpacity={0.1}
                  stroke={accentColor}
                  strokeDasharray="5 4"
                  strokeWidth={1.5}
                />
                <text
                  x={x + w / 2}
                  y={y + CELL_H / 2 + 9}
                  textAnchor="middle"
                  fill={accentColor}
                  fontSize="26"
                  fontWeight="700"
                >
                  ?
                </text>
              </g>
            );
          }
          if (typeof cell !== 'object') return null;
          return (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width={w}
                height={CELL_H}
                rx={6}
                fill="none"
                stroke={color}
                strokeOpacity={0.25}
                strokeWidth={1}
              />
              {renderCellContent(cell, x, y, w, CELL_H, color, `m${i}`)}
            </g>
          );
        })}
      </svg>
    );
  }

  // sequence | analogy: satu baris sel + pemisah.
  // Data analogy menyertakan sel ':'/'=' eksplisit; pemisah digambar
  // renderer, jadi sel pemisah dibuang agar tidak jadi celah kosong.
  const cells = spec.cells.filter((c) => c !== ':' && c !== '=');
  const sepW = spec.kind === 'analogy' ? 30 : 18;
  const widths = cells.map((c) => (typeof c === 'object' ? cellWidth(c) : 52));
  const totalW = widths.reduce((a, b) => a + b, 0) + sepW * Math.max(0, cells.length - 1);
  let cursor = 0;
  const nodes: ReactNode[] = [];
  cells.forEach((cell, i) => {
    const w = widths[i];
    const x = cursor;
    cursor += w;
    if (i < cells.length - 1) {
      const sep = spec.kind === 'analogy' ? (i === 1 ? '=' : ':') : ',';
      nodes.push(
        <text
          key={`sep-${i}`}
          x={cursor + sepW / 2}
          y={CELL_H / 2 + 7}
          textAnchor="middle"
          fill={color}
          fillOpacity={0.55}
          fontSize={spec.kind === 'analogy' ? 20 : 16}
          fontWeight="600"
        >
          {sep}
        </text>,
      );
      cursor += sepW;
    }
    if (cell === '?') {
      nodes.push(
        <g key={i}>
          <rect
            x={x}
            y={0}
            width={w}
            height={CELL_H}
            rx={6}
            fill={accentColor}
            fillOpacity={0.1}
            stroke={accentColor}
            strokeDasharray="5 4"
            strokeWidth={1.5}
          />
          <text
            x={x + w / 2}
            y={CELL_H / 2 + 9}
            textAnchor="middle"
            fill={accentColor}
            fontSize="26"
            fontWeight="700"
          >
            ?
          </text>
        </g>,
      );
      return;
    }
    if (typeof cell !== 'object') return;
    nodes.push(
      <g key={i}>
        <rect
          x={x}
          y={0}
          width={w}
          height={CELL_H}
          rx={6}
          fill="none"
          stroke={color}
          strokeOpacity={0.25}
          strokeWidth={1}
        />
        {renderCellContent(cell, x, 0, w, CELL_H, color, `s${i}`)}
      </g>,
    );
  });

  return (
    <svg
      viewBox={`0 0 ${totalW} ${CELL_H}`}
      className="mx-auto block h-auto w-full"
      style={{ maxWidth: Math.min(totalW, 640) }}
      role="img"
      aria-label={spec.label}
    >
      {nodes}
    </svg>
  );
}

/** Bentuk opsi jawaban, inline di dalam tombol opsi (tanpa kotak). */
export function FigureOption({
  cell,
  strokeColor = 'currentColor',
}: {
  cell: FigureCell;
  strokeColor?: string;
}) {
  const h = 30;
  const w = Math.max(30, cellGlyphCount(cell) * GLYPH_STEP + 6);
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="inline-block align-middle"
      style={{ width: w, height: h, maxWidth: '100%' }}
      aria-hidden="true"
    >
      {renderCellContent(cell, 0, 0, w, h, strokeColor, 'opt')}
    </svg>
  );
}
