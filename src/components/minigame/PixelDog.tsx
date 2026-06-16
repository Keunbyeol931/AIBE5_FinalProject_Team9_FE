'use client';

// 8비트 픽셀아트 강아지 (초코) - 16x16 그리드, 4x scale = 64x64
// 색상: B(검정), W(흰자), R(빨간눈), C(코)
const PIXELS = [
  '................',
  '....BBBB..BBBB..',
  '...BWWWBBBWWWB..',
  '..BWWWWWWWWWWB..',
  '..BWWRWWWWRWWB..',
  '..BWWWWWWWWWWB..',
  '..BWWWBBBBWWWB..',
  '..BWWBCCBBWWWB..',
  '..BWWWBBBBWWWB..',
  '...BWWWWWWWWB...',
  '....BWWWWWWB....',
  '....BBBBBBBB....',
  '...B........B...',
  '...B........B...',
  '...BB......BB...',
  '................',
];

const COLOR_MAP: Record<string, string> = {
  B: '#1a1a1a',
  W: '#3a2a1a', // 다크 브라운 (호러 톤)
  R: '#ff2020', // 빨간 눈
  C: '#0a0a0a',
};

const SCALE = 4;
const SIZE = 16;

export default function PixelDog({ size = SCALE }: { size?: number }) {
  const px = size;
  return (
    <svg
      width={SIZE * px}
      height={SIZE * px}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      style={{ imageRendering: 'pixelated', shapeRendering: 'crispEdges' }}
    >
      {PIXELS.map((row, y) =>
        row.split('').map((ch, x) =>
          ch !== '.' && COLOR_MAP[ch] ? (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              fill={COLOR_MAP[ch]}
            />
          ) : null
        )
      )}
    </svg>
  );
}
