import {Heart} from 'lucide-react';
import {useMemo} from 'react';

interface FloatingHeartsProps {
  count?: number;
  fixed?: boolean;
  colorClass?: string;
}

interface HeartSeed {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
}

export function FloatingHearts({
  count = 16,
  fixed = true,
  colorClass = 'text-rose',
}: FloatingHeartsProps) {
  const hearts = useMemo<HeartSeed[]>(() => {
    return Array.from({length: count}, (_, i) => ({
      id: i,
      left: `${((i * 29 + 7) % 94) + 3}%`,
      size: 13 + ((i * 5) % 18),
      duration: `${8.5 + ((i * 2.7) % 9.5)}s`,
      delay: `${((i * 1.4) % 9.5).toFixed(1)}s`,
    }));
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none inset-0 z-0 overflow-hidden ${
        fixed ? 'fixed' : 'absolute'
      }`}
    >
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className={`animate-float-up absolute -bottom-10 ${colorClass}`}
          style={{
            left: heart.left,
            animationDuration: heart.duration,
            animationDelay: heart.delay,
            opacity: 0,
          }}
        >
          <Heart
            className="fill-current"
            style={{width: `${heart.size}px`, height: `${heart.size}px`}}
            strokeWidth={1.2}
          />
        </span>
      ))}
    </div>
  );
}
