'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type MinigamePhase =
  | 'IDLE'        // 시작 전
  | 'OPENING'     // 오프닝 (음성/전화/타이머)
  | 'PLAYING'     // 본 게임 진행 중
  | 'CLEARED'     // 클리어
  | 'FAILED'      // 실패
  | 'EXPIRED';    // 시간 초과

interface MinigameState {
  playToken: string | null;
  startedAt: string | null;
  timeLimitSec: number;
  currentStage: number;
  totalStages: number;
  phase: MinigamePhase;

  setSession: (params: {
    playToken: string;
    startedAt: string;
    timeLimitSec: number;
    currentStage: number;
    totalStages: number;
  }) => void;
  setPhase: (phase: MinigamePhase) => void;
  setCurrentStage: (stage: number) => void;
  reset: () => void;
}

const initialState = {
  playToken: null,
  startedAt: null,
  timeLimitSec: 420,
  currentStage: 1,
  totalStages: 4,
  phase: 'IDLE' as MinigamePhase,
};

export const useMinigameStore = create<MinigameState>()(
  persist(
    (set) => ({
      ...initialState,
      setSession: ({ playToken, startedAt, timeLimitSec, currentStage, totalStages }) =>
        set({
          playToken,
          startedAt,
          timeLimitSec,
          currentStage,
          totalStages,
          phase: 'OPENING',
        }),
      setPhase: (phase) => set({ phase }),
      setCurrentStage: (stage) => set({ currentStage: stage }),
      reset: () => set(initialState),
    }),
    {
      name: 'grimgate-minigame',
      partialize: (state) => ({
        playToken: state.playToken,
        startedAt: state.startedAt,
        timeLimitSec: state.timeLimitSec,
        currentStage: state.currentStage,
        totalStages: state.totalStages,
        phase: state.phase,
      }),
    }
  )
);
