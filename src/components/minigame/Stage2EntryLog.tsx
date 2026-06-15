'use client';

import { useState } from 'react';

interface Props {
  onSubmit: (answer: string) => Promise<void>;
  attemptsLeft: number | null;
  lastWrong: boolean;
}

/**
 * 2단계 - 출입 기록 퍼즐. 8자리 숫자 입력.
 * 정답: "08501751"
 *
 * 출입 기록을 보여주고, 거기서 단서를 찾아 입력하게 한다.
 */
export default function Stage2EntryLog({ onSubmit, attemptsLeft, lastWrong }: Props) {
  const [digits, setDigits] = useState<string[]>(Array(8).fill(''));
  const [submitting, setSubmitting] = useState(false);

  // 출입 기록 더미 (단서가 숨겨져 있음)
  const entryLogs = [
    { time: '08:50', name: '김민준', action: '입장' },
    { time: '09:15', name: '이서연', action: '입장' },
    { time: '17:51', name: '박지훈', action: '퇴장' },
    { time: '18:00', name: '최예린', action: '입장' },
    { time: '20:30', name: '정도윤', action: '퇴장' },
  ];

  const handleChange = (idx: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...digits];
    next[idx] = value;
    setDigits(next);
    if (value && idx < 7) {
      const nextInput = document.getElementById(`digit-${idx + 1}`);
      nextInput?.focus();
    }
  };

  const handleSubmit = async () => {
    const answer = digits.join('');
    if (answer.length !== 8 || submitting) return;
    setSubmitting(true);
    await onSubmit(answer);
    setSubmitting(false);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <h2 className="mb-2 text-center text-2xl font-bold text-amber-100">
        출입 기록을 분석하라
      </h2>
      <p className="mb-6 text-center text-sm text-gray-400">
        첫 번째 입장과 마지막 퇴장 시간 — 8자리 숫자로 답하라
      </p>

      <div className="mb-6 rounded-xl bg-gray-900/80 p-6 shadow-xl ring-1 ring-amber-900/40">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-700 text-gray-400">
            <tr>
              <th className="py-2 text-left">시간</th>
              <th className="py-2 text-left">이름</th>
              <th className="py-2 text-left">구분</th>
            </tr>
          </thead>
          <tbody className="text-amber-100">
            {entryLogs.map((log, i) => (
              <tr key={i} className="border-b border-gray-800/60">
                <td className="py-2 font-mono">{log.time}</td>
                <td className="py-2">{log.name}</td>
                <td className="py-2">
                  <span
                    className={log.action === '입장' ? 'text-emerald-400' : 'text-rose-400'}
                  >
                    {log.action}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mb-4 flex justify-center gap-2">
        {digits.map((d, i) => (
          <input
            key={i}
            id={`digit-${i}`}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={d}
            onChange={(e) => handleChange(i, e.target.value)}
            className="h-14 w-12 rounded-lg bg-gray-800 text-center text-2xl font-mono font-bold text-amber-200 ring-1 ring-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        ))}
      </div>

      <div className="flex flex-col items-center gap-3">
        {lastWrong && (
          <p className="text-sm text-red-400">
            오답입니다. {attemptsLeft !== null && `남은 시도: ${attemptsLeft}회`}
          </p>
        )}
        <button
          onClick={handleSubmit}
          disabled={digits.some((d) => !d) || submitting}
          className="rounded-lg bg-amber-500 px-8 py-3 font-bold text-gray-900 shadow-lg hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-500"
        >
          {submitting ? '확인 중...' : '확인'}
        </button>
      </div>
    </div>
  );
}
