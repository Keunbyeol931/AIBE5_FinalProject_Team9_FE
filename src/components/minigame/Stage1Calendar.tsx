'use client';

import { useState } from 'react';
import { useMinigameSound } from '@/hooks/useMinigameSound';

interface Props {
  onSubmit: (answer: string) => Promise<void>;
  attemptsLeft: number | null;
  lastWrong: boolean;
}

/**
 * 1단계 - 12월 달력에서 12월 30일을 선택. 정답: "2025-12-30"
 */
export default function Stage1Calendar({ onSubmit, attemptsLeft, lastWrong }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const { playClick } = useMinigameSound();

  // 2025년 12월: 1일이 월요일
  const firstDayOffset = 1;
  const daysInMonth = 31;
  const activeDays = new Set([30]); // 활성 셀

  const handleSubmit = async () => {
    if (selected === null) return;
    setSubmitting(true);
    const answer = `2025-12-${String(selected).padStart(2, '0')}`;
    await onSubmit(answer);
    setSubmitting(false);
  };

  void lastWrong;

  return (
    <div className="mg-cctv-frame">
      <span className="mg-corner-tr" />
      <span className="mg-corner-bl" />
      <span className="mg-corner-br" />
      <div className="mg-cam-code">CAM-01 · 2025/12</div>
      <div className="mg-rec-badge">
        <span className="mg-rec-dot" />
        REC
      </div>

      <div style={{ paddingTop: 28 }}>
        <h2 className="mg-title mg-glitch">예약된 날짜를 찾아라</h2>
        <p className="mg-subtitle">▸ 2025년 12월 — 단 하나의 날짜만 활성화되어 있다</p>

        <div className="mg-cal-grid">
          {['일', '월', '화', '수', '목', '금', '토'].map((d) => (
            <div key={d} className="mg-cal-head">
              {d}
            </div>
          ))}
          {Array.from({ length: firstDayOffset }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
            const active = activeDays.has(day);
            const isSel = selected === day;
            return (
              <button
                key={day}
                disabled={!active}
                onClick={() => {
                  playClick();
                  setSelected(day);
                }}
                className={`mg-cal-day ${active ? 'active' : ''} ${isSel ? 'selected' : ''}`}
              >
                {day}
              </button>
            );
          })}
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
            disabled={selected === null || submitting}
            className="mg-btn mg-btn-primary"
          >
            ▸ 확인
          </button>
        </div>
      </div>
    </div>
  );
}
