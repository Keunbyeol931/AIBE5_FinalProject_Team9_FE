'use client';

import { useEffect, useState } from 'react';

/**
 * 미니게임 타이머 훅.
 * - 서버의 startedAt 기준으로 남은 시간을 계산
 * - 1초마다 업데이트
 * - 0초 도달 시 onExpired 콜백 호출
 */
export function useMinigameTimer(
  startedAt: string | null,
  timeLimitSec: number,
  onExpired?: () => void
): { remainingSec: number; minutes: number; seconds: number; expired: boolean } {
  const calc = (): number => {
    if (!startedAt) return timeLimitSec;
    const start = new Date(startedAt).getTime();
    const now = Date.now();
    const elapsed = Math.floor((now - start) / 1000);
    return Math.max(timeLimitSec - elapsed, 0);
  };

  const [remainingSec, setRemainingSec] = useState<number>(calc);

  useEffect(() => {
    if (!startedAt) return;
    const interval = setInterval(() => {
      const remain = calc();
      setRemainingSec(remain);
      if (remain === 0 && onExpired) {
        onExpired();
        clearInterval(interval);
      }
    }, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startedAt, timeLimitSec]);

  const minutes = Math.floor(remainingSec / 60);
  const seconds = remainingSec % 60;
  const expired = remainingSec === 0;

  return { remainingSec, minutes, seconds, expired };
}
