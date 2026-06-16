'use client';

import { useState } from 'react';
import { useMinigameSound } from '@/hooks/useMinigameSound';

interface Props {
  onComplete: () => void;
}

const STEPS = [
  {
    cam: 'CAM-01',
    code: '[ AUDIO INTERCEPT ]',
    title: '음성 수신',
    body: '"오늘은 분명 아무도 예약하지 않았는데...\n첫 번째 방에서 이상한 소리가 들렸어요."',
    button: '신호 추적',
  },
  {
    cam: 'CAM-02',
    code: '[ INCOMING CALL ]',
    title: '미상 번호',
    body: '"방탈출 카페 그림게이트입니다.\n당신이 풀어야 할 미스터리가 있습니다.\n7분 안에 단서를 찾아 진실을 밝혀 주세요."',
    button: '전화 받기',
  },
  {
    cam: 'CAM-03',
    code: '[ SYSTEM READY ]',
    title: '7분 타이머 시작',
    body: '제한 시간 내에 4단계의 퍼즐을 모두 풀어야 합니다.\n각 단계마다 5회의 시도가 주어집니다.\n시간이 다하면... 당신도 사라집니다.',
    button: '게임 시작',
  },
];

export default function MinigameOpening({ onComplete }: Props) {
  const [step, setStep] = useState(0);
  const { playClick, playHeartbeat } = useMinigameSound();

  const handleNext = () => {
    playClick();
    if (step === STEPS.length - 1) {
      playHeartbeat();
      onComplete();
    } else {
      setStep((s) => s + 1);
    }
  };

  const data = STEPS[step];

  return (
    <div className="mg-cctv-frame" style={{ maxWidth: 560 }}>
      <span className="mg-corner-tr" />
      <span className="mg-corner-bl" />
      <span className="mg-corner-br" />
      <div className="mg-cam-code">{data.cam}</div>
      <div className="mg-rec-badge">
        <span className="mg-rec-dot" />
        REC
      </div>

      <div style={{ paddingTop: 32 }}>
        <div
          style={{
            fontSize: 11,
            letterSpacing: '0.2em',
            color: '#ef4444',
            textAlign: 'center',
            marginBottom: 4,
          }}
        >
          {data.code}
        </div>
        <h2 className="mg-title mg-glitch" style={{ marginBottom: 24 }}>
          {data.title}
        </h2>
        <div
          style={{
            border: '1px dashed rgba(220, 38, 38, 0.3)',
            padding: '20px 16px',
            margin: '20px 0',
            background: 'rgba(0, 0, 0, 0.4)',
            color: '#e5e5e5',
            fontSize: 14,
            lineHeight: 1.8,
            whiteSpace: 'pre-line',
            textAlign: 'center',
            fontFamily: "'Courier New', monospace",
          }}
        >
          {data.body}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 16 }}>
          {STEPS.map((_, i) => (
            <span
              key={i}
              style={{
                width: 24,
                height: 4,
                background: i <= step ? '#dc2626' : 'rgba(255,255,255,0.1)',
                boxShadow: i === step ? '0 0 6px #dc2626' : 'none',
              }}
            />
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button onClick={handleNext} className="mg-btn mg-btn-primary">
            ▸ {data.button}
          </button>
        </div>
      </div>
    </div>
  );
}
