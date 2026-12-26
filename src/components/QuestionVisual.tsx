// Banner ilustrasi SVG generatif untuk tiap soal (lihat lib/questionVisual).
// Motif digambar dari kode sebagai bentuk flat duotone: tajam di semua
// ukuran, mengikuti tema terang/gelap, tanpa aset/emoji/teks dekoratif
// selain huruf hantu subtopik.
import type { ReactNode } from 'react';
import type { Question } from '../types';
import {
  VISUAL_PALETTES,
  VISUAL_PALETTES_DARK,
  questionVisualSpec,
  visualRandom,
  type BgPattern,
  type Motif,
} from '../lib/questionVisual';

interface Colors {
  p: string; // primer
  s: string; // sekunder
  soft: string; // latar lembut
  ink: string; // garis/teks
  bg: string;
}

function star(cx: number, cy: number, r: number, fill: string): ReactNode {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = ((-90 + 36 * i) * Math.PI) / 180;
    return `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  return <polygon points={pts} fill={fill} />;
}

function person(cx: number, cy: number, scale: number, fill: string): ReactNode {
  return (
    <g fill={fill}>
      <circle cx={cx} cy={cy - 16 * scale} r={9 * scale} />
      <path
        d={`M ${cx - 13 * scale} ${cy + 22 * scale} a ${13 * scale} ${13 * scale} 0 0 1 ${26 * scale} 0 z`}
      />
    </g>
  );
}

function shield(c: Colors, inner: ReactNode): ReactNode {
  return (
    <g>
      <path d="M0 -48 L38 -36 V4 C38 30 22 44 0 52 C-22 44 -38 30 -38 4 V-36 Z" fill={c.p} />
      <path d="M0 -40 L31 -30 V4 C31 25 18 37 0 44 C-18 37 -31 25 -31 4 V-30 Z" fill={c.soft} />
      {inner}
    </g>
  );
}

function scaleIcon(c: Colors, x: number, y: number, scale: number): ReactNode {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={c.p} strokeWidth={4} fill="none">
      <line x1={0} y1={-30} x2={0} y2={26} />
      <line x1={-30} y1={-22} x2={30} y2={-22} />
      <path d="M-30 -22 L-42 2 A13 7 0 0 0 -18 2 Z" fill={c.s} stroke="none" />
      <path d="M30 -22 L18 2 A13 7 0 0 0 42 2 Z" fill={c.s} stroke="none" />
      <line x1={-16} y1={32} x2={16} y2={32} />
      <circle cx={0} cy={-34} r={5} fill={c.p} stroke="none" />
    </g>
  );
}

/** Motif utama, digambar dalam kotak -60..60 di sekitar titik asal. */
function renderMotif(motif: Motif, c: Colors): ReactNode {
  switch (motif) {
    case 'flag':
      return (
        <g>
          <rect x={-34} y={-52} width={5} height={104} rx={2} fill={c.ink} />
          <path d="M-29 -52 H42 L32 -34 L42 -16 H-29 Z" fill={c.p} />
          <path d="M-29 -34 H32 L42 -16 H-29 Z" fill={c.s} opacity={0.85} />
          <ellipse cx={-6} cy={52} rx={34} ry={6} fill={c.soft} />
        </g>
      );
    case 'shield-scale':
      return shield(c, scaleIcon(c, 0, 2, 0.78));
    case 'shield-star':
      return shield(c, star(0, 0, 24, c.p));
    case 'pillars':
      return (
        <g fill={c.p}>
          <polygon points="-48,-30 0,-52 48,-30" />
          {[-36, -12, 12, 36].map((x) => (
            <rect key={x} x={x - 6} y={-20} width={12} height={56} rx={2} fill={c.s} />
          ))}
          <rect x={-50} y={40} width={100} height={8} rx={2} />
          <circle cx={0} cy={-38} r={6} fill={c.soft} />
        </g>
      );
    case 'book':
      return (
        <g>
          <path d="M0 -38 C-16 -48 -34 -48 -46 -42 V38 C-34 32 -16 32 0 42 Z" fill={c.p} />
          <path d="M0 -38 C16 -48 34 -48 46 -42 V38 C34 32 16 32 0 42 Z" fill={c.s} />
          <g stroke={c.soft} strokeWidth={4} strokeLinecap="round">
            <line x1={-36} y1={-26} x2={-10} y2={-20} />
            <line x1={-36} y1={-12} x2={-10} y2={-6} />
            <line x1={10} y1={-20} x2={36} y2={-26} />
            <line x1={10} y1={-6} x2={36} y2={-12} />
          </g>
        </g>
      );
    case 'logic':
      return (
        <g>
          <rect x={-48} y={-40} width={38} height={30} rx={6} fill={c.p} />
          <rect x={-48} y={12} width={38} height={30} rx={6} fill={c.s} />
          <rect x={18} y={-14} width={38} height={30} rx={6} fill={c.p} />
          <path
            d="M-10 -25 H4 V1 M-10 27 H4 V15 M4 1 H18"
            stroke={c.ink}
            strokeWidth={4}
            fill="none"
            strokeLinecap="round"
          />
          <polygon points="18,1 8,-4 8,6" fill={c.ink} />
        </g>
      );
    case 'pattern-dots':
      return (
        <g>
          {[-36, -12, 12, 36].map((x, col) =>
            [-30, -6, 18].map((y, row) => (
              <circle
                key={`${col}-${row}`}
                cx={x}
                cy={y}
                r={col === row ? 9 : 6}
                fill={col === row ? c.p : c.s}
                opacity={col === row ? 1 : 0.65}
              />
            )),
          )}
          <path
            d="M-36 42 H36"
            stroke={c.ink}
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray="2 10"
          />
        </g>
      );
    case 'ordering':
      return (
        <g>
          {[64, 48, 34, 20].map((h, i) => (
            <rect
              key={h}
              x={-48 + i * 26}
              y={42 - h}
              width={18}
              height={h}
              rx={3}
              fill={i === 0 ? c.p : c.s}
              opacity={1 - i * 0.16}
            />
          ))}
          <path d="M-44 -34 L40 -34" stroke={c.ink} strokeWidth={4} strokeLinecap="round" />
          <polygon points="48,-34 36,-40 36,-28" fill={c.ink} />
        </g>
      );
    case 'calculator':
      return (
        <g>
          <rect x={-34} y={-50} width={68} height={100} rx={10} fill={c.p} />
          <rect x={-24} y={-40} width={48} height={22} rx={4} fill={c.soft} />
          {[-24, -8, 8].map((x) =>
            [-4, 14, 32].map((y) => (
              <circle key={`${x}-${y}`} cx={x + 8} cy={y} r={6} fill={c.s} />
            )),
          )}
          <path
            d="M12 -34 l10 10 M22 -34 l-10 10"
            stroke={c.p}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </g>
      );
    case 'steps':
      return (
        <g>
          <path
            d="M-50 44 H-26 V22 H-2 V0 H22 V-22 H50"
            stroke={c.p}
            strokeWidth={7}
            fill="none"
            strokeLinejoin="round"
          />
          {[
            [-38, 44],
            [-14, 22],
            [10, 0],
            [36, -22],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y - 12} r={7} fill={c.s} />
          ))}
        </g>
      );
    case 'balance':
      return (
        <g>
          <rect x={-50} y={-6} width={30} height={52} rx={4} fill={c.p} />
          <rect x={20} y={-34} width={30} height={80} rx={4} fill={c.s} />
          <path
            d="M-35 -22 V-34 M35 -50 V-62"
            stroke={c.ink}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <polygon points="-35,-44 -42,-32 -28,-32" fill={c.ink} />
          <polygon points="35,-72 28,-60 42,-60" fill={c.ink} />
          <line
            x1={-56}
            y1={50}
            x2={56}
            y2={50}
            stroke={c.ink}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </g>
      );
    case 'clock-coins':
      return (
        <g>
          <circle cx={-14} cy={-6} r={40} fill={c.p} />
          <circle cx={-14} cy={-6} r={31} fill={c.soft} />
          <path
            d="M-14 -6 V-28 M-14 -6 L4 4"
            stroke={c.p}
            strokeWidth={6}
            strokeLinecap="round"
            fill="none"
          />
          <circle cx={34} cy={30} r={20} fill={c.s} />
          <circle cx={34} cy={30} r={13} fill="none" stroke={c.soft} strokeWidth={4} />
          <circle cx={44} cy={6} r={13} fill={c.s} opacity={0.7} />
        </g>
      );
    case 'shape-sequence':
      return (
        <g>
          <polygon points="-44,-16 -28,14 -60,14" fill={c.p} transform="translate(16 0)" />
          <rect x={-14} y={-16} width={30} height={30} rx={3} fill={c.s} />
          <circle cx={38} cy={0} r={17} fill="none" stroke={c.p} strokeWidth={6} />
          <path
            d="M-52 36 H52"
            stroke={c.ink}
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray="2 10"
          />
        </g>
      );
    case 'paired-shapes':
      return (
        <g>
          <circle cx={-34} cy={-14} r={18} fill={c.p} />
          <circle cx={-34} cy={26} r={12} fill={c.s} />
          <path d="M-8 4 H8 M-8 14 H8" stroke={c.ink} strokeWidth={5} strokeLinecap="round" />
          <rect x={20} y={-32} width={34} height={34} rx={4} fill={c.p} />
          <rect x={26} y={14} width={22} height={22} rx={3} fill={c.s} />
        </g>
      );
    case 'grid':
      return (
        <g>
          {[-36, 0, 36].map((x, col) =>
            [-36, 0, 36].map((y, row) => (
              <rect
                key={`${col}-${row}`}
                x={x - 15}
                y={y - 15}
                width={30}
                height={30}
                rx={5}
                fill={(col + row) % 2 === 0 ? c.p : c.soft}
                stroke={c.s}
                strokeWidth={2}
              />
            )),
          )}
          <circle cx={0} cy={0} r={7} fill={c.soft} />
        </g>
      );
    case 'service-desk':
      return (
        <g>
          {person(-26, -18, 1, c.p)}
          <path d="M6 -38 a20 20 0 0 1 40 0 Z" fill={c.s} />
          <rect x={2} y={-38} width={48} height={6} rx={3} fill={c.p} />
          <circle cx={26} cy={-46} r={5} fill={c.p} />
          <rect x={-54} y={16} width={108} height={12} rx={4} fill={c.p} />
          <rect x={-44} y={28} width={10} height={22} fill={c.s} />
          <rect x={34} y={28} width={10} height={22} fill={c.s} />
        </g>
      );
    case 'network': {
      const nodes: [number, number, number][] = [
        [0, 0, 13],
        [-42, -30, 9],
        [42, -30, 9],
        [-42, 32, 9],
        [42, 32, 9],
        [0, -44, 8],
      ];
      return (
        <g>
          <g stroke={c.s} strokeWidth={4}>
            {nodes.slice(1).map(([x, y]) => (
              <line key={`${x}-${y}`} x1={0} y1={0} x2={x} y2={y} />
            ))}
            <line x1={-42} y1={-30} x2={0} y2={-44} />
            <line x1={42} y1={-30} x2={0} y2={-44} />
          </g>
          {nodes.map(([x, y, r], i) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={i === 0 ? c.p : c.s} />
          ))}
        </g>
      );
    }
    case 'people-houses':
      return (
        <g>
          <path d="M-52 6 L-28 -18 L-4 6 Z" fill={c.p} />
          <rect x={-46} y={6} width={36} height={36} fill={c.soft} stroke={c.p} strokeWidth={4} />
          <path d="M4 14 L26 -6 L48 14 Z" fill={c.s} />
          <rect x={10} y={14} width={32} height={28} fill={c.soft} stroke={c.s} strokeWidth={4} />
          {person(-28, 26, 0.62, c.p)}
          {person(26, 30, 0.55, c.s)}
        </g>
      );
    case 'devices':
      return (
        <g>
          <rect x={-50} y={-34} width={66} height={46} rx={6} fill={c.p} />
          <rect x={-42} y={-26} width={50} height={30} rx={3} fill={c.soft} />
          <path d="M-58 22 H24 L16 12 H-50 Z" fill={c.s} />
          <rect x={26} y={-16} width={28} height={52} rx={6} fill={c.p} />
          <rect x={32} y={-8} width={16} height={32} rx={2} fill={c.soft} />
          <path
            d="M-24 -44 a16 16 0 0 1 22 0 M-18 -52 a24 24 0 0 1 34 0"
            stroke={c.s}
            strokeWidth={5}
            fill="none"
            strokeLinecap="round"
            transform="translate(6 -2)"
          />
        </g>
      );
    case 'briefcase':
      return (
        <g>
          <rect x={-50} y={-18} width={100} height={62} rx={10} fill={c.p} />
          <path
            d="M-18 -18 V-34 a8 8 0 0 1 8 -8 h20 a8 8 0 0 1 8 8 v16"
            fill="none"
            stroke={c.ink}
            strokeWidth={6}
          />
          <rect x={-50} y={4} width={100} height={10} fill={c.s} />
          <rect
            x={-12}
            y={-2}
            width={24}
            height={20}
            rx={4}
            fill={c.soft}
            stroke={c.p}
            strokeWidth={4}
          />
        </g>
      );
    case 'dove':
      return (
        <g>
          <path
            d="M-44 22 C-30 -18 6 -38 34 -34 L48 -46 L44 -28 C52 -6 34 24 2 30 L-30 40 L-18 24 Z"
            fill={c.p}
          />
          <path d="M-16 8 C2 -12 24 -18 38 -14 C26 4 4 14 -16 8 Z" fill={c.s} />
          <circle cx={34} cy={-30} r={4} fill={c.soft} />
          <path
            d="M-44 44 C-20 34 24 34 48 44"
            stroke={c.s}
            strokeWidth={5}
            fill="none"
            strokeLinecap="round"
          />
        </g>
      );
    case 'gift':
      return (
        <g>
          <rect x={-40} y={-12} width={80} height={56} rx={6} fill={c.p} />
          <rect x={-46} y={-28} width={92} height={18} rx={5} fill={c.s} />
          <rect x={-6} y={-28} width={12} height={72} fill={c.soft} />
          <circle cx={-16} cy={-40} r={13} fill="none" stroke={c.p} strokeWidth={6} />
          <circle cx={16} cy={-40} r={13} fill="none" stroke={c.p} strokeWidth={6} />
        </g>
      );
    case 'alert':
      return (
        <g>
          <polygon points="0,-50 50,38 -50,38" fill={c.s} />
          <polygon points="0,-34 36,30 -36,30" fill={c.soft} />
          <rect x={-4} y={-18} width={8} height={30} rx={4} fill={c.p} />
          <circle cx={0} cy={22} r={5} fill={c.p} />
        </g>
      );
    case 'queue':
      return (
        <g>
          {person(-38, 6, 1.05, c.p)}
          {person(0, 10, 0.92, c.s)}
          {person(36, 14, 0.8, c.p)}
          <rect x={-56} y={44} width={112} height={6} rx={3} fill={c.soft} />
        </g>
      );
    case 'data':
      return (
        <g>
          <ellipse cx={0} cy={-36} rx={38} ry={13} fill={c.s} />
          <path d="M-38 -36 V34 a38 13 0 0 0 76 0 V-36" fill={c.p} />
          <path
            d="M-38 -12 a38 13 0 0 0 76 0 M-38 12 a38 13 0 0 0 76 0"
            stroke={c.soft}
            strokeWidth={4}
            fill="none"
          />
        </g>
      );
    case 'meeting':
      return (
        <g>
          {person(-36, -14, 0.95, c.p)}
          {person(36, -14, 0.95, c.s)}
          {person(0, -24, 1.05, c.p)}
          <ellipse cx={0} cy={30} rx={52} ry={14} fill={c.p} />
          <rect x={-8} y={18} width={16} height={10} rx={2} fill={c.soft} />
        </g>
      );
    case 'document':
      return (
        <g>
          <path
            d="M-32 -50 H18 L38 -30 V50 H-32 Z"
            fill={c.soft}
            stroke={c.p}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          <path d="M18 -50 V-30 H38" fill={c.s} />
          <g stroke={c.p} strokeWidth={5} strokeLinecap="round">
            <line x1={-18} y1={-14} x2={24} y2={-14} />
            <line x1={-18} y1={2} x2={24} y2={2} />
            <line x1={-18} y1={18} x2={8} y2={18} />
          </g>
          {star(18, 32, 11, c.s)}
        </g>
      );
    case 'money':
      return (
        <g>
          <rect x={-54} y={-28} width={108} height={56} rx={8} fill={c.p} />
          <circle cx={0} cy={0} r={19} fill={c.soft} />
          <circle cx={0} cy={0} r={11} fill={c.s} />
          <circle cx={-38} cy={0} r={7} fill={c.s} />
          <circle cx={38} cy={0} r={7} fill={c.s} />
        </g>
      );
    case 'handshake':
      return (
        <g>
          <circle cx={-30} cy={-26} r={17} fill={c.p} />
          <circle cx={30} cy={-26} r={17} fill={c.s} />
          <path
            d="M-52 40 C-40 6 -18 -2 0 10 C18 -2 40 6 52 40 L34 48 C22 28 10 24 0 32 C-10 24 -22 28 -34 48 Z"
            fill={c.p}
          />
          <path d="M0 10 L14 30 L0 40 L-14 30 Z" fill={c.soft} />
        </g>
      );
    case 'leaf':
      return (
        <g>
          <path d="M40 -48 C-6 -44 -40 -12 -42 34 C4 40 40 8 40 -48 Z" fill={c.p} />
          <path
            d="M-36 38 C-12 8 12 -18 36 -42"
            stroke={c.soft}
            strokeWidth={5}
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M-42 34 C-48 44 -52 50 -56 54"
            stroke={c.s}
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
          />
        </g>
      );
    case 'phone':
      return (
        <g>
          <rect x={-26} y={-52} width={52} height={104} rx={10} fill={c.p} />
          <rect x={-18} y={-38} width={36} height={68} rx={4} fill={c.soft} />
          <rect x={-12} y={-30} width={26} height={14} rx={7} fill={c.s} />
          <rect x={-6} y={-8} width={20} height={14} rx={7} fill={c.p} opacity={0.55} />
          <circle cx={0} cy={42} r={5} fill={c.soft} />
        </g>
      );
    case 'lock':
      return (
        <g>
          <path d="M-24 -8 V-26 a24 24 0 0 1 48 0 V-8" fill="none" stroke={c.ink} strokeWidth={9} />
          <rect x={-40} y={-10} width={80} height={58} rx={10} fill={c.p} />
          <circle cx={0} cy={12} r={9} fill={c.soft} />
          <rect x={-4} y={16} width={8} height={16} rx={4} fill={c.soft} />
        </g>
      );
    case 'map-pin':
      return (
        <g>
          <path d="M0 54 C-34 18 -42 -2 -42 -18 a42 42 0 1 1 84 0 C42 -2 34 18 0 54 Z" fill={c.p} />
          <circle cx={0} cy={-18} r={17} fill={c.soft} />
          <circle cx={0} cy={-18} r={8} fill={c.s} />
        </g>
      );
    case 'heart':
      return (
        <g>
          <path
            d="M0 46 C-52 12 -46 -34 -20 -40 C-8 -43 0 -34 0 -24 C0 -34 8 -43 20 -40 C46 -34 52 12 0 46 Z"
            fill={c.p}
          />
          <path
            d="M-30 0 H-12 L-4 -14 L6 12 L12 0 H30"
            stroke={c.soft}
            strokeWidth={5}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
    case 'megaphone':
      return (
        <g>
          <path d="M-46 -14 L28 -40 V36 L-46 12 Z" fill={c.p} />
          <rect x={-54} y={-16} width={12} height={30} rx={4} fill={c.s} />
          <path d="M-30 14 L-20 44 h16 L2 8" fill={c.s} />
          <path
            d="M40 -26 a30 30 0 0 1 0 48 M52 -38 a46 46 0 0 1 0 72"
            stroke={c.s}
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
          />
        </g>
      );
    case 'tools':
      return (
        <g strokeLinecap="round">
          <path d="M-38 42 L22 -18" stroke={c.p} strokeWidth={13} />
          <path d="M22 -18 a20 20 0 1 1 24 -24 L32 -28 L24 -40 L10 -34 Z" fill={c.s} />
          <path d="M38 42 L-6 -2" stroke={c.s} strokeWidth={11} />
          <rect
            x={-22}
            y={-26}
            width={26}
            height={14}
            rx={4}
            fill={c.p}
            transform="rotate(-45 -9 -19)"
          />
        </g>
      );
    case 'calendar':
      return (
        <g>
          <rect
            x={-44}
            y={-38}
            width={88}
            height={84}
            rx={9}
            fill={c.soft}
            stroke={c.p}
            strokeWidth={5}
          />
          <path d="M-44 -14 H44" stroke={c.p} strokeWidth={5} />
          <rect x={-44} y={-38} width={88} height={24} rx={9} fill={c.p} />
          {[-24, 24].map((x) => (
            <rect key={x} x={x - 4} y={-50} width={8} height={20} rx={4} fill={c.ink} />
          ))}
          {[-24, 0, 24].map((x) =>
            [8, 28].map((y) => (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r={6}
                fill={x === 0 && y === 8 ? c.s : c.p}
                opacity={x === 0 && y === 8 ? 1 : 0.45}
              />
            )),
          )}
        </g>
      );
    case 'landmark':
      return renderMotif('pillars', c);
    case 'puzzle':
      return (
        <g fill={c.p}>
          <path d="M-44 -44 H-8 a12 12 0 1 1 24 0 H44 V-8 a12 12 0 1 0 0 24 V44 H8 a12 12 0 1 0 -24 0 H-44 V8 a12 12 0 1 1 0 -24 Z" />
          <circle cx={0} cy={0} r={11} fill={c.soft} />
        </g>
      );
    case 'people':
      return (
        <g>
          {person(-32, 8, 1, c.s)}
          {person(32, 8, 1, c.s)}
          {person(0, 0, 1.2, c.p)}
        </g>
      );
  }
}

function renderBackground(
  pattern: BgPattern,
  c: Colors,
  seed: number,
  w: number,
  h: number,
): ReactNode {
  const rand = visualRandom(seed ^ 0x9e3779b9);
  switch (pattern) {
    case 'circles':
      return (
        <g fill={c.s} opacity={0.16}>
          {Array.from({ length: 7 }, (_, i) => (
            <circle key={i} cx={rand() * w} cy={rand() * h} r={18 + rand() * 54} />
          ))}
        </g>
      );
    case 'arcs':
      return (
        <g fill="none" stroke={c.s} strokeWidth={10} opacity={0.18}>
          {Array.from({ length: 5 }, (_, i) => {
            const r = 40 + i * 42;
            return <circle key={i} cx={w * 0.92} cy={h * 1.05} r={r} />;
          })}
        </g>
      );
    case 'dots': {
      const dots: ReactNode[] = [];
      for (let x = 24; x < w; x += 42) {
        for (let y = 22; y < h; y += 42) {
          dots.push(<circle key={`${x}-${y}`} cx={x} cy={y} r={3.2} fill={c.s} opacity={0.35} />);
        }
      }
      return <g>{dots}</g>;
    }
    case 'diagonals':
      return (
        <g stroke={c.s} strokeWidth={9} opacity={0.14}>
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1={i * 110 - 120} y1={h + 20} x2={i * 110 + 40} y2={-20} />
          ))}
        </g>
      );
    case 'rings':
      return (
        <g fill="none" stroke={c.s} opacity={0.22}>
          {Array.from({ length: 6 }, (_, i) => (
            <circle key={i} cx={rand() * w} cy={rand() * h} r={16 + rand() * 38} strokeWidth={5} />
          ))}
        </g>
      );
  }
}

export interface QuestionVisualProps {
  question: Question;
  darkMode?: boolean;
  className?: string;
  /** banner 800x220 untuk soal, thumb 160x100 untuk kartu daftar. */
  size?: 'banner' | 'thumb';
}

export default function QuestionVisual({
  question,
  darkMode = false,
  className,
  size = 'banner',
}: QuestionVisualProps) {
  const spec = questionVisualSpec(question);
  const palette = (darkMode ? VISUAL_PALETTES_DARK : VISUAL_PALETTES)[spec.accentIndex];
  const c: Colors = {
    p: palette.primary,
    s: palette.secondary,
    soft: palette.soft,
    ink: darkMode ? '#EDEDE8' : '#1A1A18',
    bg: darkMode ? '#151514' : '#F2F2EE',
  };
  const thumb = size === 'thumb';
  const w = thumb ? 160 : 800;
  const h = thumb ? 100 : 220;
  const motifX = thumb ? 80 : spec.layout === 'left' ? 170 : spec.layout === 'right' ? 630 : 400;
  const motifScale = thumb ? 0.62 : 1.28;
  const ghostX = thumb ? 132 : spec.layout === 'right' ? 150 : 650;
  const rand = visualRandom(spec.seed ^ 0x51ab);
  const deco = Array.from({ length: 5 }, (_, i) => ({
    x: 40 + rand() * (w - 80),
    y: 24 + rand() * (h - 48),
    r: 4 + rand() * 7,
    key: i,
  }));

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={{ width: '100%', height: 'auto', display: 'block', borderRadius: thumb ? 8 : 12 }}
      role="img"
      aria-label={`Ilustrasi soal ${question.category} — ${question.subtopic}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect x={0} y={0} width={w} height={h} fill={c.bg} />
      <rect x={0} y={0} width={w} height={h} fill={c.soft} opacity={0.45} />
      {renderBackground(spec.bgPattern, c, spec.seed, w, h)}
      {!thumb && (
        <text
          x={ghostX}
          y={h / 2 + 62}
          textAnchor="middle"
          fontSize={190}
          fontWeight={800}
          fill={c.p}
          opacity={0.1}
          fontFamily="inherit"
        >
          {spec.ghost}
        </text>
      )}
      <g fill={c.s} opacity={0.5}>
        {deco.map((d) => (
          <circle key={d.key} cx={d.x} cy={d.y} r={d.r} />
        ))}
      </g>
      <ellipse
        cx={motifX}
        cy={h / 2 + (thumb ? 38 : 78)}
        rx={thumb ? 46 : 104}
        ry={thumb ? 7 : 13}
        fill={c.p}
        opacity={0.14}
      />
      <g transform={`translate(${motifX} ${h / 2}) scale(${motifScale})`}>
        {renderMotif(spec.motif, c)}
      </g>
      {!thumb && (
        <g>
          <rect x={28} y={h - 44} width={118} height={24} rx={12} fill={c.p} />
          <text
            x={87}
            y={h - 28}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill={darkMode ? '#0B1F17' : '#FFFFFF'}
            fontFamily="inherit"
            letterSpacing={1.5}
          >
            {question.category}
          </text>
        </g>
      )}
    </svg>
  );
}
