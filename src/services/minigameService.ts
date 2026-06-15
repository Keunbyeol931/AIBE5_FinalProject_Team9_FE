import axiosInstance from '@/lib/axios';
import type {
  MinigameStartResponse,
  MinigameStageResponse,
  MinigameVerifyRequest,
  MinigameVerifyResponse,
  MinigameCompleteResponse,
  MinigameEndingResponse,
  MinigameMyPlayResponse,
} from '@/types/minigame';

const PLAY_TOKEN_HEADER = 'X-Minigame-Play-Token';

// 1. 게임 시작 - 플레이 토큰 발급
export const startMinigame = async (): Promise<MinigameStartResponse> => {
  const { data } = await axiosInstance.post('/api/minigame/start');
  return data;
};

// 2. 단계 정보 조회
export const getMinigameStage = async (
  playToken: string,
  stageNo: number
): Promise<MinigameStageResponse> => {
  const { data } = await axiosInstance.get(`/api/minigame/stages/${stageNo}`, {
    headers: { [PLAY_TOKEN_HEADER]: playToken },
  });
  return data;
};

// 3. 정답 검증
export const verifyMinigameAnswer = async (
  playToken: string,
  stageNo: number,
  payload: MinigameVerifyRequest
): Promise<MinigameVerifyResponse> => {
  const { data } = await axiosInstance.post(
    `/api/minigame/stages/${stageNo}/verify`,
    payload,
    { headers: { [PLAY_TOKEN_HEADER]: playToken } }
  );
  return data;
};

// 4. 완료 확정
export const completeMinigame = async (
  playToken: string
): Promise<MinigameCompleteResponse> => {
  const { data } = await axiosInstance.post(
    '/api/minigame/complete',
    {},
    { headers: { [PLAY_TOKEN_HEADER]: playToken } }
  );
  return data;
};

// 5. 엔딩 추천 테마
export const getMinigameEndingRecommendations = async (
  playToken?: string
): Promise<MinigameEndingResponse> => {
  const headers = playToken ? { [PLAY_TOKEN_HEADER]: playToken } : undefined;
  const { data } = await axiosInstance.get('/api/minigame/ending/recommendations', {
    headers,
  });
  return data;
};

// 6. 내 플레이 기록 (로그인 필수)
export const getMyMinigamePlays = async (): Promise<MinigameMyPlayResponse> => {
  const { data } = await axiosInstance.get('/api/minigame/me/plays');
  return data;
};
