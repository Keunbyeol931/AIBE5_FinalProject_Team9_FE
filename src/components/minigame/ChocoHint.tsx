'use client';

import { useState } from 'react';

interface Props {
  hintText: string | null;
}

/**
 * 초코 캐릭터 — 호버 시 빛남, 클릭 시 힌트 말풍선 표시
 */
export default function ChocoHint({ hintText }: Props) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);

  if (!hintText) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {open && (
        <div className="absolute bottom-24 right-0 w-64 rounded-xl bg-white/95 p-4 text-sm text-gray-800 shadow-2xl ring-1 ring-amber-300">
          <div className="mb-1 text-xs font-bold text-amber-700">초코의 힌트</div>
          <p className="whitespace-pre-line leading-relaxed">{hintText}</p>
          <button
            onClick={() => setOpen(false)}
            className="absolute top-1 right-2 text-xs text-gray-400 hover:text-gray-700"
            aria-label="힌트 닫기"
          >
            ✕
          </button>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className={`flex h-20 w-20 items-center justify-center rounded-full text-4xl transition-all duration-300 ${
          hover
            ? 'bg-amber-300 shadow-[0_0_30px_rgba(252,211,77,0.8)]'
            : 'bg-amber-100 shadow-lg'
        }`}
        aria-label="힌트 보기"
        title="초코를 클릭하면 힌트가 나와요"
      >
        🐶
      </button>
    </div>
  );
}
