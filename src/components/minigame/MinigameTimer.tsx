'use client';

interface Props {
  minutes: number;
  seconds: number;
  expired: boolean;
}

export default function MinigameTimer({ minutes, seconds, expired }: Props) {
  const padded = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const urgent = minutes === 0 && seconds <= 30;

  return (
    <div
      className={`fixed top-4 right-4 z-50 rounded-lg px-4 py-2 font-mono text-2xl font-bold shadow-lg backdrop-blur-sm ${
        expired
          ? 'bg-red-900/80 text-red-200'
          : urgent
          ? 'bg-red-800/80 text-white animate-pulse'
          : 'bg-black/70 text-amber-200'
      }`}
    >
      ⏱ {padded}
    </div>
  );
}
