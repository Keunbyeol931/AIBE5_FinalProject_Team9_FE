'use client';

import { useEffect, useState, useCallback } from 'react';
import { useMinigameStore } from '@/stores/minigameStore';
import { useMinigameTimer } from '@/hooks/useMinigameTimer';
import {
  startMinigame,
  getMinigameStage,
  verifyMinigameAnswer,
} from '@/services/minigameService';
import type { MinigameStageResponse } from '@/types/minigame';
import MinigameOpening from '@/components/minigame/MinigameOpening';
import MinigameTimer from '@/components/minigame/MinigameTimer';
import ChocoHint from '@/components/minigame/ChocoHint';
import Stage1Calendar from '@/components/minigame/Stage1Calendar';
import Stage2EntryLog from '@/components/minigame/Stage2EntryLog';
import Stage3EmptySlot from '@/components/minigame/Stage3EmptySlot';
import Stage4FinalCalendar from '@/components/minigame/Stage4FinalCalendar';
import MinigameEnding from '@/components/minigame/MinigameEnding';
import axios from 'axios';

export default function MinigamePage() {
  const {
    playToken,
    startedAt,
    timeLimitSec,
    currentStage,
    phase,
    setSession,
    setPhase,
    setCurrentStage,
    reset,
  } = useMinigameStore();

  const [stageInfo, setStageInfo] = useState<MinigameStageResponse | null>(null);
  const [attemptsLeft, setAttemptsLeft] = useState<number | null>(null);
  const [lastWrong, setLastWrong] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { minutes, seconds, expired } = useMinigameTimer(
    startedAt,
    timeLimitSec,
    () => setPhase('EXPIRED')
  );

  // 게임 시작
  const handleStart = async () => {
    try {
      setError(null);
      const res = await startMinigame();
      setSession(res);
    } catch (e) {
      setError(getErrorMessage(e));
    }
  };

  // 단계 정보 로드
  const loadStage = useCallback(async () => {
    if (!playToken || phase !== 'PLAYING') return;
    try {
      const info = await getMinigameStage(playToken, currentStage);
      setStageInfo(info);
      setLastWrong(false);
    } catch (e) {
      setError(getErrorMessage(e));
    }
  }, [playToken, currentStage, phase]);

  useEffect(() => {
    loadStage();
  }, [loadStage]);

  // 정답 제출
  const handleSubmit = async (answer: string) => {
    if (!playToken) return;
    try {
      setError(null);
      const res = await verifyMinigameAnswer(playToken, currentStage, { answer });
      setAttemptsLeft(res.attemptsLeft);
      if (res.correct) {
        setLastWrong(false);
        if (res.isFinalStage) {
          setPhase('CLEARED');
        } else {
          setCurrentStage(res.nextStage);
        }
      } else {
        setLastWrong(true);
      }
    } catch (e) {
      setError(getErrorMessage(e));
    }
  };

  // ========== 렌더링 분기 ==========

  // 시작 전
  if (phase === 'IDLE') {
    return (
      <main className="min-h-screen bg-gradient-to-b from-gray-950 to-black px-4 py-16 text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="mb-4 text-4xl font-bold text-amber-200">
            예약되지 않은 첫 번째 방
          </h1>
          <p className="mb-2 text-gray-400">그림게이트 미니게임</p>
          <p className="mb-10 text-sm text-gray-500">
            제한 시간 7분. 단서를 모아 진실을 밝혀라.
          </p>
          {error && (
            <p className="mb-4 rounded-lg bg-red-900/40 px-4 py-2 text-sm text-red-300">
              {error}
            </p>
          )}
          <button
            onClick={handleStart}
            className="rounded-lg bg-red-600 px-10 py-4 text-lg font-bold text-white shadow-lg hover:bg-red-500"
          >
            게임 시작
          </button>
        </div>
      </main>
    );
  }

  // 오프닝
  if (phase === 'OPENING') {
    return (
      <main className="min-h-screen bg-gradient-to-b from-gray-950 to-black px-4 py-10 text-white">
        <MinigameOpening onComplete={() => setPhase('PLAYING')} />
      </main>
    );
  }

  // 클리어
  if (phase === 'CLEARED' || phase === 'EXPIRED') {
    if (!playToken) return null;
    return (
      <main className="min-h-screen bg-gradient-to-b from-gray-950 to-black px-4 py-16 text-white">
        <MinigameEnding
          playToken={playToken}
          onRestart={() => {
            reset();
            setError(null);
          }}
        />
      </main>
    );
  }

  // PLAYING
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-950 to-black px-4 py-10 text-white">
      <MinigameTimer minutes={minutes} seconds={seconds} expired={expired} />

      <div className="mx-auto mb-8 max-w-3xl text-center">
        <div className="text-sm text-gray-400">
          {currentStage} / 4 단계
        </div>
      </div>

      {error && (
        <p className="mx-auto mb-4 max-w-md rounded-lg bg-red-900/40 px-4 py-2 text-center text-sm text-red-300">
          {error}
        </p>
      )}

      {currentStage === 1 && (
        <Stage1Calendar
          onSubmit={handleSubmit}
          attemptsLeft={attemptsLeft}
          lastWrong={lastWrong}
        />
      )}
      {currentStage === 2 && (
        <Stage2EntryLog
          onSubmit={handleSubmit}
          attemptsLeft={attemptsLeft}
          lastWrong={lastWrong}
        />
      )}
      {currentStage === 3 && (
        <Stage3EmptySlot
          onSubmit={handleSubmit}
          attemptsLeft={attemptsLeft}
          lastWrong={lastWrong}
        />
      )}
      {currentStage === 4 && (
        <Stage4FinalCalendar
          onSubmit={handleSubmit}
          attemptsLeft={attemptsLeft}
          lastWrong={lastWrong}
        />
      )}

      <ChocoHint hintText={stageInfo?.hintText ?? null} />
    </main>
  );
}

function getErrorMessage(e: unknown): string {
  if (axios.isAxiosError(e)) {
    return e.response?.data?.message ?? '오류가 발생했습니다.';
  }
  return '오류가 발생했습니다.';
}
