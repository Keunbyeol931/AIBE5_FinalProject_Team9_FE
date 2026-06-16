'use client';

import { useEffect, useState, useCallback } from 'react';
import { useMinigameStore } from '@/stores/minigameStore';
import { useMinigameTimer } from '@/hooks/useMinigameTimer';
import { useMinigameSound } from '@/hooks/useMinigameSound';
import {
  startMinigame,
  getMinigameStage,
  verifyMinigameAnswer,
} from '@/services/minigameService';
import type { MinigameStageResponse } from '@/types/minigame';
import MinigameOpening from '@/components/minigame/MinigameOpening';
import MinigameTimer from '@/components/minigame/MinigameTimer';
import ChocoHint from '@/components/minigame/ChocoHint';
import Stage1Calendar from '@/components/minigame/Stage1Calendar';
import Stage2EntryLog from '@/components/minigame/Stage2EntryLog';
import Stage3EmptySlot from '@/components/minigame/Stage3EmptySlot';
import Stage4FinalCalendar from '@/components/minigame/Stage4FinalCalendar';
import MinigameEnding from '@/components/minigame/MinigameEnding';
import axios from 'axios';

export default function MinigamePage() {
  const {
    playToken,
    startedAt,
    timeLimitSec,
    currentStage,
    phase,
    setSession,
    setPhase,
    setCurrentStage,
    reset,
  } = useMinigameStore();

  const [stageInfo, setStageInfo] = useState<MinigameStageResponse | null>(null);
  const [attemptsLeft, setAttemptsLeft] = useState<number | null>(null);
  const [lastWrong, setLastWrong] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const [redFlash, setRedFlash] = useState(false);

  const { minutes, seconds, expired } = useMinigameTimer(
    startedAt,
    timeLimitSec,
    () => setPhase('EXPIRED')
  );
  const { playWrong, playCorrect, playStageClear, playHeartbeat } = useMinigameSound();

  const totalSec = minutes * 60 + seconds;
  const danger = totalSec <= 60 && !expired && phase === 'PLAYING';

  const handleStart = async () => {
    try {
      setError(null);
      playHeartbeat();
      const res = await startMinigame();
      setSession(res);
    } catch (e) {
      setError(getErrorMessage(e));
    }
  };

  const loadStage = useCallback(async () => {
    if (!playToken || phase !== 'PLAYING') return;
    try {
      const info = await getMinigameStage(playToken, currentStage);
      setStageInfo(info);
      setLastWrong(false);
    } catch (e) {
      setError(getErrorMessage(e));
    }
  }, [playToken, currentStage, phase]);

  useEffect(() => {
    loadStage();
  }, [loadStage]);

  const triggerShake = () => {
    setShake(true);
    setRedFlash(true);
    setTimeout(() => setShake(false), 500);
    setTimeout(() => setRedFlash(false), 400);
  };

  const handleSubmit = async (answer: string) => {
    if (!playToken) return;
    try {
      setError(null);
      const res = await verifyMinigameAnswer(playToken, currentStage, { answer });
      setAttemptsLeft(res.attemptsLeft);
      if (res.correct) {
        setLastWrong(false);
        if (res.isFinalStage) {
          playStageClear();
          setPhase('CLEARED');
        } else {
          playCorrect();
          setCurrentStage(res.nextStage);
        }
      } else {
        setLastWrong(true);
        playWrong();
        triggerShake();
      }
    } catch (e) {
      setError(getErrorMessage(e));
    }
  };

  // ============ IDLE ============
  if (phase === 'IDLE') {
    return (
      <div className="mg-horror-backdrop">
        <div className="mg-noise" />
        <div className="mg-content">
          <div className="mg-cctv-frame" style={{ maxWidth: 540, textAlign: 'center' }}>
            <span className="mg-corner-tr" />
            <span className="mg-corner-bl" />
            <span className="mg-corner-br" />
            <div className="mg-cam-code">CAM-00</div>
            <div className="mg-rec-badge">
              <span className="mg-rec-dot" />
              REC
            </div>
            <div style={{ paddingTop: 36 }}>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: '0.3em',
                  color: '#ef4444',
                  marginBottom: 8,
                }}
              >
                [ CASE FILE #404 ]
              </div>
              <h1 className="mg-title mg-glitch" style={{ fontSize: 32, marginBottom: 16 }}>
                예약되지 않은 첫 번째 방
              </h1>
              <p
                style={{
                  fontSize: 12,
                  color: '#888',
                  letterSpacing: '0.15em',
                  marginBottom: 24,
                  fontFamily: "'Courier New', monospace",
                }}
              >
                GRIMGATE · 미니게임
              </p>
              <div
                style={{
                  border: '1px dashed rgba(220, 38, 38, 0.3)',
                  padding: '20px 16px',
                  margin: '20px 0',
                  background: 'rgba(0, 0, 0, 0.4)',
                  color: '#ccc',
                  fontFamily: "'Courier New', monospace",
                  fontSize: 13,
                  lineHeight: 1.8,
                }}
              >
                제한 시간 <span style={{ color: '#ef4444', fontWeight: 700 }}>7분</span>.<br />
                단서를 모아 진실을 밝혀라.<br />
                <br />
                <span style={{ fontSize: 11, color: '#888' }}>
                  ※ 시간이 다하면, 당신도 사라진다.
                </span>
              </div>
              {error && (
                <p
                  style={{
                    margin: '12px 0',
                    padding: '8px 16px',
                    background: 'rgba(220, 38, 38, 0.15)',
                    border: '1px solid rgba(220, 38, 38, 0.4)',
                    color: '#fca5a5',
                    fontSize: 13,
                  }}
                >
                  {error}
                </p>
              )}
              <button onClick={handleStart} className="mg-btn mg-btn-primary">
                ▸ 게임 시작
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============ OPENING ============
  if (phase === 'OPENING') {
    return (
      <div className="mg-horror-backdrop">
        <div className="mg-noise" />
        <div className="mg-content">
          <MinigameOpening onComplete={() => setPhase('PLAYING')} />
        </div>
      </div>
    );
  }

  // ============ CLEARED / EXPIRED / FAILED ============
  if (phase === 'CLEARED' || phase === 'EXPIRED' || phase === 'FAILED') {
    if (!playToken) return null;
    return (
      <div className="mg-horror-backdrop">
        <div className="mg-noise" />
        <div className="mg-content">
          <MinigameEnding
            playToken={playToken}
            onRestart={() => {
              reset();
              setError(null);
            }}
          />
        </div>
      </div>
    );
  }

  // ============ PLAYING ============
  return (
    <div className={`mg-horror-backdrop ${shake ? 'mg-shake' : ''}`}>
      <div className="mg-noise" />
      {danger && <div className="mg-danger-vignette" />}
      {redFlash && <div className="mg-red-flash" />}

      <MinigameTimer minutes={minutes} seconds={seconds} expired={expired} />

      <div className="mg-content">
        <div style={{ width: '100%', maxWidth: 720, marginBottom: 16 }}>
          <div className="mg-stage-indicator">
            {[1, 2, 3, 4].map((s) => (
              <span
                key={s}
                className={`mg-stage-dot ${
                  s === currentStage ? 'active' : s < currentStage ? 'done' : ''
                }`}
              />
            ))}
          </div>
          <div
            style={{
              textAlign: 'center',
              fontSize: 11,
              color: '#888',
              letterSpacing: '0.2em',
              fontFamily: "'Courier New', monospace",
            }}
          >
            STAGE {currentStage} / 4
          </div>
        </div>

        {error && (
          <p
            style={{
              margin: '12px 0',
              padding: '8px 16px',
              background: 'rgba(220, 38, 38, 0.15)',
              border: '1px solid rgba(220, 38, 38, 0.4)',
              color: '#fca5a5',
              fontSize: 13,
              maxWidth: 480,
              textAlign: 'center',
            }}
          >
            {error}
          </p>
        )}

        {currentStage === 1 && (
          <Stage1Calendar
            onSubmit={handleSubmit}
            attemptsLeft={attemptsLeft}
            lastWrong={lastWrong}
          />
        )}
        {currentStage === 2 && (
          <Stage2EntryLog
            onSubmit={handleSubmit}
            attemptsLeft={attemptsLeft}
            lastWrong={lastWrong}
          />
        )}
        {currentStage === 3 && (
          <Stage3EmptySlot
            onSubmit={handleSubmit}
            attemptsLeft={attemptsLeft}
            lastWrong={lastWrong}
          />
        )}
        {currentStage === 4 && (
          <Stage4FinalCalendar
            onSubmit={handleSubmit}
            attemptsLeft={attemptsLeft}
            lastWrong={lastWrong}
          />
        )}
      </div>

      <ChocoHint hintText={stageInfo?.hintText ?? null} />
    </div>
  );
}

function getErrorMessage(e: unknown): string {
  if (axios.isAxiosError(e)) {
    return e.response?.data?.message ?? '오류가 발생했습니다.';
  }
  return '오류가 발생했습니다.';
}
