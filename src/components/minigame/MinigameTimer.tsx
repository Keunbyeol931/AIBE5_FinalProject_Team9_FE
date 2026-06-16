'use client';

interface Props {
  minutes: number;
  seconds: number;
  expired: boolean;
}

export default function MinigameTimer({ minutes, seconds, expired }: Props) {
  const totalSec = minutes * 60 + seconds;
  const danger = totalSec <= 60 && !expired;
  const display = expired
    ? '00:00'
    : `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className="mg-timer">
      <div className="mg-timer-label">▸ REMAINING</div>
      <div className={`mg-timer-display ${danger || expired ? 'mg-timer-danger' : ''}`}>
        {display}
      </div>
    </div>
  );
}
