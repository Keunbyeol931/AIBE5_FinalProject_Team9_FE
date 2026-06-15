'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  completeMinigame,
  getMinigameEndingRecommendations,
} from '@/services/minigameService';
import type {
  MinigameCompleteResponse,
  RecommendedTheme,
} from '@/types/minigame';

interface Props {
  playToken: string;
  onRestart: () => void;
}

export default function MinigameEnding({ playToken, onRestart }: Props) {
  const [completion, setCompletion] = useState<MinigameCompleteResponse | null>(null);
  const [themes, setThemes] = useState<RecommendedTheme[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [comp, rec] = await Promise.all([
          completeMinigame(playToken),
          getMinigameEndingRecommendations(playToken),
        ]);
        setCompletion(comp);
        setThemes(rec.themes);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [playToken]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-amber-200">
        결과 정리 중...
      </div>
    );
  }

  const cleared = completion?.status === 'CLEARED';
  const durationMin = completion?.durationSec
    ? `${Math.floor(completion.durationSec / 60)}분 ${completion.durationSec % 60}초`
    : '-';

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-10 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 p-10 text-center shadow-2xl ring-1 ring-amber-900/40">
        <div className="mb-4 text-6xl">{cleared ? '🎉' : '⏱'}</div>
        <h2 className="mb-2 text-3xl font-bold text-amber-100">
          {cleared ? '진실을 밝혔습니다' : '시간 초과'}
        </h2>
        {cleared && (
          <p className="mb-6 text-gray-300">
            소요 시간: <span className="font-mono font-bold text-amber-300">{durationMin}</span>
          </p>
        )}
        <div className="flex justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-gray-700 px-6 py-3 font-bold text-amber-100 hover:bg-gray-600"
          >
            메인으로
          </Link>
          <button
            onClick={onRestart}
            className="rounded-lg bg-amber-500 px-6 py-3 font-bold text-gray-900 hover:bg-amber-400"
          >
            다시 도전
          </button>
        </div>
      </div>

      {themes.length > 0 && (
        <div>
          <h3 className="mb-4 text-xl font-bold text-amber-100">추천 테마</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {themes.map((t) => (
              <Link
                key={t.themeId}
                href={`/themes/${t.themeId}`}
                className="overflow-hidden rounded-xl bg-gray-800 shadow-lg ring-1 ring-gray-700 transition-transform hover:scale-105"
              >
                {t.thumbnailUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={t.thumbnailUrl}
                    alt={t.title}
                    className="h-40 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-40 w-full items-center justify-center bg-gray-700 text-4xl">
                    🎭
                  </div>
                )}
                <div className="p-4">
                  <div className="font-bold text-amber-100">{t.title}</div>
                  {t.branchName && (
                    <div className="text-xs text-gray-400">{t.branchName}</div>
                  )}
                  <div className="mt-2 flex justify-between text-xs text-gray-400">
                    <span>난이도 {t.difficulty}/5</span>
                    {t.rating !== null && <span>★ {t.rating.toFixed(1)}</span>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
