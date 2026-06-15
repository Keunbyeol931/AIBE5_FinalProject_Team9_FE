// 미니게임 도메인 타입

export type MinigameStageType =
  | 'CALENDAR_DEC'
  | 'ENTRY_LOG'
  | 'EMPTY_SLOT'
  | 'FINAL_CALENDAR';

export type MinigamePlayStatus =
  | 'IN_PROGRESS'
  | 'CLEARED'
  | 'FAILED'
  | 'EXPIRED';

// 1. POST /api/minigame/start
export interface MinigameStartResponse {
  playToken: string;
  startedAt: string;
  timeLimitSec: number;
  currentStage: number;
  totalStages: number;
}

// 2. GET /api/minigame/stages/{n}
export interface MinigameStageResponse {
  stageNo: number;
  stageType: MinigameStageType;
  description: string | null;
  hintText: string | null;
  remainingSec: number;
}

// 3. POST /api/minigame/stages/{n}/verify
export interface MinigameVerifyRequest {
  answer: string;
}

export interface MinigameVerifyResponse {
  correct: boolean;
  nextStage: number;
  isFinalStage: boolean;
  remainingSec: number;
  attemptsLeft: number;
}

// 4. POST /api/minigame/complete
export interface MinigameCompleteResponse {
  status: MinigamePlayStatus;
  durationSec: number | null;
  completedAt: string | null;
  memberId: number | null;
}

// 5. GET /api/minigame/ending/recommendations
export interface RecommendedTheme {
  themeId: number;
  title: string;
  branchName: string | null;
  thumbnailUrl: string | null;
  difficulty: number;
  rating: number | null;
  displayOrder: number | null;
}

export interface MinigameEndingResponse {
  themes: RecommendedTheme[];
}

// 6. GET /api/minigame/me/plays
export interface MinigamePlayItem {
  playId: number;
  status: MinigamePlayStatus;
  durationSec: number | null;
  startedAt: string;
  completedAt: string | null;
}

export interface MinigameMyPlayResponse {
  plays: MinigamePlayItem[];
  totalCleared: number;
  bestDurationSec: number | null;
}
