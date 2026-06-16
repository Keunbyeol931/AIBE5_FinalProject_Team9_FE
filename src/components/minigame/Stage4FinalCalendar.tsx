'use client';

import { useState } from 'react';
import { useMinigameSound } from '@/hooks/useMinigameSound';

interface Props {
  onSubmit: (answer: string) => Promise<void>;
  attemptsLeft: number | null;
  lastWrong: boolean;
}

/**
 * 4단계 - MMDD 입력. 정답: "0702"
 */
export default function Stage4FinalCalendar({ onSubmit, attemptsLeft, lastWrong }: Props) {
  const [mm, setMm] = useState('');
  const [dd, setDd] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { playClick } = useMinigameSound();

  const handleSubmit = async () => {
    const answer = `${mm.padStart(2, '0')}${dd.padStart(2, '0')}`;
    if (answer.length !== 4) return;
    setSubmitting(true);
    await onSubmit(answer);
    setSubmitting(false);
  };

  const ready = mm.length > 0 && dd.length > 0;
  void lastWrong;

  return (
    <div className="mg-cctv-frame">
      <span className="mg-corner-tr" />
      <span className="mg-corner-bl" />
      <span className="mg-corner-br" />
      <div className="mg-cam-code">CAM-04 · FINAL_KEY</div>
      <div className="mg-rec-badge">
        <span className="mg-rec-dot" />
        REC
      </div>

      <div style={{ paddingTop: 28 }}>
        <h2 className="mg-title mg-glitch">최종 단서</h2>
        <p className="mg-subtitle">▸ 모든 단서를 모아 마지막 날짜를 입력하라 (MM-DD)</p>

        <div
          style={{
            border: '1px dashed rgba(220, 38, 38, 0.3)',
            padding: '24px 16px',
            margin: '20px 0',
            background: 'rgba(0, 0, 0, 0.4)',
            color: '#fca5a5',
            fontFamily: "'Courier New', monospace",
            fontSize: 12,
            lineHeight: 1.8,
            textAlign: 'center',
            whiteSpace: 'pre-line',
          }}
        >
          {'CAM-01 ▸ 마지막 방문일\nCAM-02 ▸ 출입 시간\nCAM-03 ▸ 사라진 시간대\n\n→ 그녀가 사라진 그 날'}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 16,
            marginBottom: 20,
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: '#fca5a5', letterSpacing: '0.15em', marginBottom: 6 }}>
              MONTH
            </div>
            <input
              type="text"
              inputMode="numeric"
              maxLength={2}
              value={mm}
              onChange={(e) => {
                playClick();
                setMm(e.target.value.replace(/\D/g, ''));
              }}
              placeholder="MM"
              className="mg-input"
              style={{ width: 80, fontSize: 24 }}
            />
          </div>
          <div style={{ fontSize: 32, color: '#dc2626', paddingTop: 16 }}>/</div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: '#fca5a5', letterSpacing: '0.15em', marginBottom: 6 }}>
              DAY
            </div>
            <input
              type="text"
              inputMode="numeric"
              maxLength={2}
              value={dd}
              onChange={(e) => {
                playClick();
                setDd(e.target.value.replace(/\D/g, ''));
              }}
              placeholder="DD"
              className="mg-input"
              style={{ width: 80, fontSize: 24 }}
            />
          </div>
        </div>

        {attemptsLeft !== null && (
          <div className="mg-attempts">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className={`mg-attempt-dot ${i >= attemptsLeft ? 'used' : ''}`}>
                ✕
              </span>
            ))}
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <button
            onClick={handleSubmit}
            disabled={!ready || submitting}
            className="mg-btn mg-btn-primary"
          >
            ▸ 진실을 밝힌다
          </button>
        </div>
      </div>
    </div>
  );
}
