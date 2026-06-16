'use client';

import { useState, useRef } from 'react';
import { useMinigameSound } from '@/hooks/useMinigameSound';

interface Props {
  onSubmit: (answer: string) => Promise<void>;
  attemptsLeft: number | null;
  lastWrong: boolean;
}

interface LogRow {
  time: string;
  name: string;
  highlight?: boolean;
}

const LOG_ROWS: LogRow[] = [
  { time: '08:50', name: '????', highlight: true },
  { time: '09:12', name: '김XX' },
  { time: '10:34', name: '박XX' },
  { time: '12:07', name: '이XX' },
  { time: '15:22', name: '최XX' },
  { time: '17:51', name: '????', highlight: true },
  { time: '19:30', name: '정XX' },
];

/**
 * 2단계 - 출입 기록에서 ???? 시간(0850 + 1751)을 8자리로 입력. 정답: 08501751
 */
export default function Stage2EntryLog({ onSubmit, attemptsLeft, lastWrong }: Props) {
  const [digits, setDigits] = useState<string[]>(Array(8).fill(''));
  const [submitting, setSubmitting] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const { playClick } = useMinigameSound();

  const handleChange = (i: number, v: string) => {
    const ch = v.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[i] = ch;
    setDigits(next);
    if (ch && i < 7) inputRefs.current[i + 1]?.focus();
    if (ch) playClick();
  };

  const handleKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      inputRefs.current[i - 1]?.focus();
    }
  };

  const handleSubmit = async () => {
    const answer = digits.join('');
    if (answer.length !== 8) return;
    setSubmitting(true);
    await onSubmit(answer);
    setSubmitting(false);
  };

  const allFilled = digits.every((d) => d !== '');
  void lastWrong;

  return (
    <div className="mg-cctv-frame">
      <span className="mg-corner-tr" />
      <span className="mg-corner-bl" />
      <span className="mg-corner-br" />
      <div className="mg-cam-code">CAM-02 · ENTRY_LOG</div>
      <div className="mg-rec-badge">
        <span className="mg-rec-dot" />
        REC
      </div>

      <div style={{ paddingTop: 28 }}>
        <h2 className="mg-title mg-glitch">출입 기록</h2>
        <p className="mg-subtitle">▸ 사라진 두 시간대를 이어 붙여 8자리로 입력하라</p>

        <table className="mg-log-table">
          <thead>
            <tr>
              <th>TIME</th>
              <th>NAME</th>
            </tr>
          </thead>
          <tbody>
            {LOG_ROWS.map((row, i) => (
              <tr key={i}>
                <td className={row.highlight ? 'highlight' : ''}>{row.time}</td>
                <td className={row.highlight ? 'highlight' : ''}>{row.name}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 16 }}>
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                inputRefs.current[i] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="mg-input"
            />
          ))}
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
            disabled={!allFilled || submitting}
            className="mg-btn mg-btn-primary"
          >
            ▸ 확인
          </button>
        </div>
      </div>
    </div>
  );
}
