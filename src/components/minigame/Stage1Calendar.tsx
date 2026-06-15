'use client';

import { useState } from 'react';

interface Props {
  onSubmit: (answer: string) => Promise<void>;
  attemptsLeft: number | null;
  lastWrong: boolean;
}

/**
 * 1단계 - 12월 달력에서 12월 30일을 선택.
 * 정답: "2025-12-30"
 */
export default function Stage1Calendar({ onSubmit, attemptsLeft, lastWrong }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // 2025년 12월: 1일이 월요일
  const firstDayOffset = 1; // 일=0, 월=1
  const daysInMonth = 31;
  const cells: (number | null)[] = [
    ...Array(firstDayOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const handleSubmit = async () => {
    if (selected === null || submitting) return;
    setSubmitting(true);
    await onSubmit(`2025-12-${String(selected).padStart(2, '0')}`);
    setSubmitting(false);
  };

  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

  return (
    <div className="mx-auto max-w-2xl">
      <h2 className="mb-2 text-center text-2xl font-bold text-amber-100">
        예약된 날짜를 찾아라
      </h2>
      <p className="mb-6 text-center text-sm text-gray-400">
        2025년 12월 — 단 하나의 날짜만 활성화되어 있다
      </p>

      <div className="rounded-2xl bg-gray-900/80 p-6 shadow-2xl ring-1 ring-amber-900/40">
        <div className="mb-3 grid grid-cols-7 gap-1 text-center text-xs font-bold text-gray-400">
          {weekdays.map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {cells.map((day, idx) => {
            if (day === null) return <div key={idx} />;
            const isActive = day === 30; // 12/30만 클릭 가능
            const isSelected = selected === day;
            return (
              <button
                key={idx}
                onClick={() => isActive && setSelected(day)}
                disabled={!isActive}
                className={`aspect-square rounded-lg text-sm font-semibold transition-all ${
                  isActive
                    ? isSelected
                      ? 'bg-amber-400 text-gray-900 shadow-lg ring-2 ring-amber-200'
                      : 'bg-gray-700 text-amber-200 hover:bg-amber-700 hover:text-white cursor-pointer'
                    : 'bg-gray-800/40 text-gray-600 cursor-not-allowed'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-3">
        {lastWrong && (
          <p className="text-sm text-red-400">
            잘못 선택했습니다. {attemptsLeft !== null && `남은 시도: ${attemptsLeft}회`}
          </p>
        )}
        <button
          onClick={handleSubmit}
          disabled={selected === null || submitting}
          className="rounded-lg bg-amber-500 px-8 py-3 font-bold text-gray-900 shadow-lg hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-500"
        >
          {submitting ? '확인 중...' : '확인'}
        </button>
      </div>
    </div>
  );
}
