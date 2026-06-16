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
import { useMinigameSound } from '@/hooks/useMinigameSound';

interface Props {
  playToken: string;
  onRestart: () => void;
}

export default function MinigameEnding({ playToken, onRestart }: Props) {
  const [completion, setCompletion] = useState<MinigameCompleteResponse | null>(null);
  const [themes, setThemes] = useState<RecommendedTheme[]>([]);
  const [loading, setLoading] = useState(true);
  const { playStageClear } = useMinigameSound();

  useEffect(() => {
    (async () => {
      try {
        const [comp, rec] = await Promise.all([
          completeMinigame(playToken),
          getMinigameEndingRecommendations(playToken),
        ]);
        setCompletion(comp);
        setThemes(rec.themes);
        if (comp.status === 'CLEARED') playStageClear();
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playToken]);

  if (loading) {
    return (
      <div
        style={{
          display: 'flex',
          minHeight: '60vh',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fca5a5',
          fontFamily: "'Courier New', monospace",
          letterSpacing: '0.2em',
        }}
      >
        ▸ DECODING...
      </div>
    );
  }

  const cleared = completion?.status === 'CLEARED';
  const durationMin = completion?.durationSec
    ? `${Math.floor(completion.durationSec / 60)}분 ${completion.durationSec % 60}초`
    : '-';

  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <div className="mg-cctv-frame" style={{ marginBottom: 32 }}>
        <span className="mg-corner-tr" />
        <span className="mg-corner-bl" />
        <span className="mg-corner-br" />
        <div className="mg-cam-code">{cleared ? '◆ CASE CLOSED' : '✕ CASE FAILED'}</div>
        <div className="mg-rec-badge">
          <span className="mg-rec-dot" />
          END
        </div>

        <div style={{ paddingTop: 32, textAlign: 'center' }}>
          <div
            style={{
              fontSize: 11,
              letterSpacing: '0.3em',
              color: cleared ? '#22c55e' : '#ef4444',
              marginBottom: 8,
            }}
          >
            [ {cleared ? 'TRUTH REVEALED' : 'TIME EXPIRED'} ]
          </div>
          <h2 className="mg-title mg-glitch" style={{ fontSize: 32, marginBottom: 16 }}>
            {cleared ? '진실을 밝혔습니다' : '당신도 사라졌습니다'}
          </h2>
          {cleared && (
            <div
              style={{
                margin: '20px 0',
                padding: '14px 20px',
                border: '1px dashed rgba(220, 38, 38, 0.3)',
                background: 'rgba(0, 0, 0, 0.4)',
                color: '#fca5a5',
                fontFamily: "'Courier New', monospace",
                fontSize: 13,
                letterSpacing: '0.1em',
                display: 'inline-block',
              }}
            >
              ▸ ELAPSED TIME: <span style={{ color: '#fff', fontWeight: 700 }}>{durationMin}</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 24 }}>
            <Link href="/" className="mg-btn">
              메인으로
            </Link>
            <button onClick={onRestart} className="mg-btn mg-btn-primary">
              ▸ 다시 도전
            </button>
          </div>
        </div>
      </div>

      {themes.length > 0 && (
        <div>
          <div
            style={{
              fontSize: 12,
              letterSpacing: '0.3em',
              color: '#ef4444',
              textAlign: 'center',
              marginBottom: 16,
              fontFamily: "'Courier New', monospace",
            }}
          >
            ▸ NEXT CASES
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 16,
            }}
          >
            {themes.map((t) => (
              <Link
                key={t.themeId}
                href={`/themes/${t.themeId}`}
                className="mg-theme-card"
                style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
              >
                <div
                  style={{
                    height: 120,
                    background:
                      'linear-gradient(135deg, rgba(220,38,38,0.2), rgba(0,0,0,0.6))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 40,
                    marginBottom: 12,
                    border: '1px solid rgba(220,38,38,0.2)',
                  }}
                >
                  🎭
                </div>
                <div
                  style={{
                    color: '#f5f5f5',
                    fontSize: 14,
                    fontWeight: 700,
                    marginBottom: 4,
                    letterSpacing: '0.05em',
                  }}
                >
                  {t.title}
                </div>
                {t.branchName && (
                  <div style={{ color: '#888', fontSize: 11, marginBottom: 8 }}>
                    {t.branchName}
                  </div>
                )}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 11,
                    color: '#fca5a5',
                  }}
                >
                  <span>난이도 {'★'.repeat(t.difficulty)}</span>
                  {t.rating !== null && <span>{t.rating.toFixed(1)}</span>}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
