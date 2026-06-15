'use client';

import { useState } from 'react';

interface Props {
  onSubmit: (answer: string) => Promise<void>;
  attemptsLeft: number | null;
  lastWrong: boolean;
}

/**
 * 3단계 - 비어있는 시간대 선택.
 * 정답: "점심시간"
 */
export default function Stage3EmptySlot({ onSubmit, attemptsLeft, lastWrong }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const slots = [
    { label: '오전 업무', time: '09:00 - 12:00', filled: true },
    { label: '점심시간', time: '12:00 - 13:00', filled: false },
    { label: '오후 회의', time: '13:00 - 15:00', filled: true },
    { label: '오후 업무', time: '15:00 - 18:00', filled: true },
    { label: '저녁 마감', time: '18:00 - 20:00', filled: true },
  ];

  const handleSubmit = async () => {
    if (!selected || submitting) return;
    setSubmitting(true);
    await onSubmit(selected);
    setSubmitting(false);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h2 className="mb-2 text-center text-2xl font-bold text-amber-100">
        비어있는 시간대를 찾아라
      </h2>
      <p className="mb-6 text-center text-sm text-gray-400">
        그 날, 유일하게 비어있던 시간은?
      </p>

      <div className="space-y-3">
        {slots.map((slot) => {
          const isSelected = selected === slot.label;
          return (
            <button
              key={slot.label}
              onClick={() => setSelected(slot.label)}
              className={`flex w-full items-center justify-between rounded-xl p-5 text-left transition-all ${
                isSelected
                  ? 'bg-amber-400 text-gray-900 shadow-lg ring-2 ring-amber-200'
                  : slot.filled
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-gray-900/60 text-amber-200 ring-1 ring-amber-900/40 hover:bg-gray-800'
              }`}
            >
              <div>
                <div className="font-semibold">{slot.label}</div>
                <div className="font-mono text-sm opacity-70">{slot.time}</div>
              </div>
              {slot.filled ? (
                <span className="text-xs opacity-60">기록 있음</span>
              ) : (
                <span className="text-xs font-bold opacity-80">기록 없음</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col items-center gap-3">
        {lastWrong && (
          <p className="text-sm text-red-400">
            오답입니다. {attemptsLeft !== null && `남은 시도: ${attemptsLeft}회`}
          </p>
        )}
        <button
          onClick={handleSubmit}
          disabled={!selected || submitting}
          className="rounded-lg bg-amber-500 px-8 py-3 font-bold text-gray-900 shadow-lg hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-500"
        >
          {submitting ? '확인 중...' : '확인'}
        </button>
      </div>
    </div>
  );
}
