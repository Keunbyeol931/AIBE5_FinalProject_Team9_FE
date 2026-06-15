'use client';

import { useState } from 'react';

interface Props {
  onComplete: () => void;
}

/**
 * 오프닝 3단계: 음성 인트로 → 전화 → 7분 타이머 시작 안내
 */
export default function MinigameOpening({ onComplete }: Props) {
  const [step, setStep] = useState<0 | 1 | 2>(0);

  if (step === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <div className="mb-4 text-6xl">📻</div>
        <h2 className="mb-4 text-2xl font-bold text-amber-100">음성 메시지</h2>
        <p className="mb-8 max-w-md text-gray-300 leading-relaxed whitespace-pre-line">
          {`"오늘은 분명 아무도 예약하지 않았는데...
첫 번째 방에서 이상한 소리가 들렸어요."`}
        </p>
        <button
          onClick={() => setStep(1)}
          className="rounded-lg bg-amber-500 px-8 py-3 font-bold text-gray-900 hover:bg-amber-400"
        >
          다음
        </button>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <div className="mb-4 text-6xl animate-bounce">📞</div>
        <h2 className="mb-4 text-2xl font-bold text-amber-100">전화 수신</h2>
        <p className="mb-8 max-w-md text-gray-300 leading-relaxed whitespace-pre-line">
          {`"방탈출 카페 그림게이트입니다.
당신이 풀어야 할 미스터리가 있습니다.
7분 안에 단서를 찾아 진실을 밝혀 주세요."`}
        </p>
        <button
          onClick={() => setStep(2)}
          className="rounded-lg bg-amber-500 px-8 py-3 font-bold text-gray-900 hover:bg-amber-400"
        >
          전화 받기
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="mb-4 text-6xl">⏱</div>
      <h2 className="mb-4 text-2xl font-bold text-amber-100">7분 타이머 시작</h2>
      <p className="mb-8 max-w-md text-gray-300 leading-relaxed">
        제한 시간 내에 4단계의 퍼즐을 모두 풀어야 합니다.
        <br />
        각 단계마다 <span className="font-bold text-amber-300">5회의 시도</span>가 주어집니다.
      </p>
      <button
        onClick={onComplete}
        className="rounded-lg bg-red-600 px-10 py-4 text-lg font-bold text-white shadow-lg hover:bg-red-500"
      >
        게임 시작
      </button>
    </div>
  );
}
