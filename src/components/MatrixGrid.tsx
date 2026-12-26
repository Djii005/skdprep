// Komponen SVG penalaran matriks 3x3 (titik dan panah).
import type { ReactNode } from 'react';
import type { MatrixCell } from '../types';

interface MatrixGridProps {
  cells: MatrixCell[];
  strokeColor?: string;
  accentColor?: string;
}

export default function MatrixGridSVG({
  cells,
  strokeColor = '#181816',
  accentColor = '#14533C',
}: MatrixGridProps) {
  const renderCell = (cell: MatrixCell, idx: number) => {
    const cx = (idx % 3) * 80 + 40;
    const cy = Math.floor(idx / 3) * 80 + 40;

    if (cell === '?') {
      return (
        <g key={idx}>
          <rect
            x={cx - 34}
            y={cy - 34}
            width="68"
            height="68"
            rx="4"
            fill={accentColor}
            fillOpacity="0.1"
            stroke={accentColor}
            strokeDasharray="4 3"
            strokeWidth="1.5"
          />
          <text
            x={cx}
            y={cy + 9}
            textAnchor="middle"
            fill={accentColor}
            fontSize="28"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            ?
          </text>
        </g>
      );
    }

    const shapes: ReactNode[] = [];
    if (cell.type === 'dots') {
      const positions: number[][][] = [
        [],
        [[0, 0]],
        [
          [-12, 0],
          [12, 0],
        ],
        [
          [-12, 10],
          [12, 10],
          [0, -10],
        ],
        [
          [-12, -12],
          [12, -12],
          [-12, 12],
          [12, 12],
        ],
        [
          [-14, -14],
          [14, -14],
          [0, 0],
          [-14, 14],
          [14, 14],
        ],
        [
          [-14, -14],
          [0, -14],
          [14, -14],
          [-14, 14],
          [0, 14],
          [14, 14],
        ],
      ];
      const pts = positions[cell.count] || [];
      pts.forEach(([dx, dy], i) => {
        shapes.push(
          <circle
            key={i}
            cx={cx + dx}
            cy={cy + dy}
            r="5"
            fill={cell.filled ? strokeColor : 'none'}
            stroke={strokeColor}
            strokeWidth="2"
          />,
        );
      });
    } else if (cell.type === 'arrow') {
      shapes.push(
        <g key="a" transform={`translate(${cx}, ${cy}) rotate(${cell.angle})`}>
          <line
            x1="0"
            y1="18"
            x2="0"
            y2="-16"
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <polyline
            points="-8,-7 0,-17 8,-7"
            fill="none"
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {cell.bars >= 1 && (
            <line x1="-10" y1="10" x2="10" y2="10" stroke={strokeColor} strokeWidth="2" />
          )}
          {cell.bars >= 2 && (
            <line x1="-10" y1="16" x2="10" y2="16" stroke={strokeColor} strokeWidth="2" />
          )}
        </g>,
      );
    }

    return (
      <g key={idx}>
        <rect
          x={cx - 34}
          y={cy - 34}
          width="68"
          height="68"
          rx="4"
          fill="none"
          stroke={strokeColor}
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        {shapes}
      </g>
    );
  };

  return (
    <svg viewBox="0 0 240 240" className="w-full max-w-[232px] h-auto mx-auto block my-3">
      {cells.map((cell, idx) => renderCell(cell, idx))}
    </svg>
  );
}
