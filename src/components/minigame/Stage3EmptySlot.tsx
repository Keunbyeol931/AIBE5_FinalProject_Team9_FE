'use client';

import { useState } from 'react';
import { useMinigameSound } from '@/hooks/useMinigameSound';

interface Props {
  onSubmit: (answer: string) => Promise<void>;
  attemptsLeft: number | null;
  lastWrong: boolean;
}

interface Slot {
  time: string;
  name: string;
  empty?: boolean;
}

const SLOTS: Slot[] = [
  { time: '09:00 - 11:00', name: '오전 1차 예약' },
  { time: '11:00 - 12:00', name: '오전 2차 예약' },
  { time: '12:00 - 13:00', name: '점심시간', empty: true },
  { time: '13:00 - 15:00', name: '오후 1차 예약' },
  { time: '15:00 - 17:00', name: '오후 2차 예약' },
];

/**
 * 3단계 - 비어있는 시간대 선택. 정답: "점심시간"
 */
export default function Stage3EmptySlot({ onSubmit, attemptsLeft, lastWrong }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const { playClick } = useMinigameSound();

  const handleSubmit = async () => {
    if (!selected) return;
    setSubmitting(true);
    await onSubmit(selected);
    setSubmitting(false);
  };

  void lastWrong;

  return (
    <div className="mg-cctv-frame">
      <span className="mg-corner-tr" />
      <span className="mg-corner-bl" />
      <span className="mg-corner-br" />
      <div className="mg-cam-code">CAM-03 · TIMETABLE</div>
      <div className="mg-rec-badge">
        <span className="mg-rec-dot" />
        REC
      </div>

      <div style={{ paddingTop: 28 }}>
        <h2 className="mg-title mg-glitch">예약 시간표</h2>
        <p className="mg-subtitle">▸ 사람들이 자리를 비우는 그 시간대를 찾아라</p>

        <div className="mg-slot-list">
          {SLOTS.map((slot) => {
            const isSel = selected === slot.name;
            return (
              <div
                key={slot.name}
                role="button"
                tabIndex={0}
                onClick={() => {
                  playClick();
                  setSelected(slot.name);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    playClick();
                    setSelected(slot.name);
                  }
                }}
                className={`mg-slot ${slot.empty ? 'empty' : ''} ${isSel ? 'selected' : ''}`}
              >
                <span className="mg-slot-time">{slot.time}</span>
                <span className="mg-slot-name">{slot.empty ? '— BLANK —' : slot.name}</span>
              </div>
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
            disabled={!selected || submitting}
            className="mg-btn mg-btn-primary"
          >
            ▸ 확인
          </button>
        </div>
      </div>
    </div>
  );
}
