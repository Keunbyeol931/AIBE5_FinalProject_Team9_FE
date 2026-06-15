'use client';

import { useState } from 'react';

interface Props {
  onSubmit: (answer: string) => Promise<void>;
  attemptsLeft: number | null;
  lastWrong: boolean;
}

/**
 * 4단계 - 최종 달력. MMDD 4자리 입력.
 * 정답: "0702"
 */
export default function Stage4FinalCalendar({
  onSubmit,
  attemptsLeft,
  lastWrong,
}: Props) {
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (month.length !== 2 || day.length !== 2 || submitting) return;
    setSubmitting(true);
    await onSubmit(`${month}${day}`);
    setSubmitting(false);
  };

  const handleMonthChange = (v: string) => {
    if (!/^\d{0,2}$/.test(v)) return;
    setMonth(v);
    if (v.length === 2) {
      document.getElementById('day-input')?.focus();
    }
  };

  return (
    <div className="mx-auto max-w-xl">
      <h2 className="mb-2 text-center text-2xl font-bold text-amber-100">
        최종 단서
      </h2>
      <p className="mb-8 text-center text-sm text-gray-400">
        모든 단서를 모아 마지막 날짜를 입력하라 (MM-DD)
      </p>

      <div className="mb-6 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 p-8 shadow-2xl ring-1 ring-amber-900/40">
        <div className="flex items-center justify-center gap-4">
          <div>
            <label className="mb-2 block text-center text-xs font-bold text-gray-400">
              월 (MM)
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={2}
              value={month}
              onChange={(e) => handleMonthChange(e.target.value)}
              placeholder="00"
              className="h-20 w-24 rounded-xl bg-gray-950 text-center text-4xl font-mono font-bold text-amber-200 ring-1 ring-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
          <div className="mt-8 text-4xl text-amber-400">/</div>
          <div>
            <label className="mb-2 block text-center text-xs font-bold text-gray-400">
              일 (DD)
            </label>
            <input
              id="day-input"
              type="text"
              inputMode="numeric"
              maxLength={2}
              value={day}
              onChange={(e) => /^\d{0,2}$/.test(e.target.value) && setDay(e.target.value)}
              placeholder="00"
              className="h-20 w-24 rounded-xl bg-gray-950 text-center text-4xl font-mono font-bold text-amber-200 ring-1 ring-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-3">
        {lastWrong && (
          <p className="text-sm text-red-400">
            오답입니다. {attemptsLeft !== null && `남은 시도: ${attemptsLeft}회`}
          </p>
        )}
        <button
          onClick={handleSubmit}
          disabled={month.length !== 2 || day.length !== 2 || submitting}
          className="rounded-lg bg-amber-500 px-10 py-3 font-bold text-gray-900 shadow-lg hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-500"
        >
          {submitting ? '확인 중...' : '진실을 밝힌다'}
        </button>
      </div>
    </div>
  );
}
