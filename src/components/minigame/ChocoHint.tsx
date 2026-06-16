'use client';

import { useState } from 'react';
import PixelDog from './PixelDog';

interface Props {
  hintText: string | null;
}

/**
 * 초코 - 픽셀아트 강아지. 클릭 시 글리치된 힌트 노트 표시
 */
export default function ChocoHint({ hintText }: Props) {
  const [open, setOpen] = useState(false);

  if (!hintText) return null;

  return (
    <>
      {open && (
        <div className="mg-hint-bubble">
          <div
            style={{
              fontSize: 10,
              letterSpacing: '0.15em',
              color: '#ef4444',
              marginBottom: 6,
            }}
          >
            ▸ CHOCO.LOG
          </div>
          <div className="mg-glitch" style={{ display: 'block' }}>
            {hintText}
          </div>
          <button
            onClick={() => setOpen(false)}
            style={{
              position: 'absolute',
              top: 6,
              right: 8,
              background: 'transparent',
              border: 'none',
              color: '#888',
              cursor: 'pointer',
              fontSize: 14,
            }}
            aria-label="힌트 닫기"
          >
            ✕
          </button>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        className="mg-pixel-dog"
        style={{
          background: 'transparent',
          border: 'none',
          padding: 0,
        }}
        aria-label="힌트 보기"
        title="초코"
      >
        <PixelDog size={4} />
      </button>
    </>
  );
}
