import {
  ArrowDown,
  Clock,
  Flower2,
  Heart,
  HeartHandshake,
} from 'lucide-react';
import {useEffect, useMemo, useRef, useState} from 'react';
import {
  DECOY_OPTIONS,
  REAL_OPTIONS,
  STORY_MOMENTS,
  type RealOption,
  type ResponseKey,
} from '../data/storyContent';
import {FloatingHearts} from './FloatingHearts';

export interface SavedResponse {
  key: ResponseKey;
  label: string;
  respondedAt: string;
}

interface StoryViewProps {
  savedResponse: SavedResponse | null;
  onSaveResponse: (response: SavedResponse) => void;
  onClearResponse: () => void;
  onReturnToLanding: () => void;
}

interface CelebrationPetal {
  id: number;
  left: string;
  driftX: string;
  size: number;
  delay: string;
  colorClass: string;
}

function CelebrationBurst({active}: {active: boolean}) {
  const petals = useMemo<CelebrationPetal[]>(() => {
    const colors = [
      'text-rose',
      'text-royal-gold',
      'text-pink',
      'text-deep',
    ];
    return Array.from({length: 28}, (_, i) => ({
      id: i,
      left: `${((i * 19 + 7) % 94) + 3}%`,
      driftX: `${((i * 31) % 160) - 80}px`,
      size: 14 + ((i * 5) % 12),
      delay: `${((i * 0.08) % 0.85).toFixed(2)}s`,
      colorClass: colors[i % colors.length],
    }));
  }, []);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {petals.map((petal) => (
        <span
          key={petal.id}
          className={`animate-petal-fall absolute -top-8 ${petal.colorClass}`}
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            ['--drift-x' as string]: petal.driftX,
          }}
        >
          <Heart
            className="fill-current"
            style={{width: `${petal.size}px`, height: `${petal.size}px`}}
            strokeWidth={1.2}
          />
        </span>
      ))}
    </div>
  );
}

function ResultIcon({type}: {type: RealOption['icon']}) {
  const cls = 'h-11 w-11';
  switch (type) {
    case 'heart':
      return <Heart className={`${cls} fill-rose text-rose`} strokeWidth={1.4} />;
    case 'flower':
      return <Flower2 className={`${cls} text-rose`} strokeWidth={1.5} />;
    case 'hourglass':
      return <Clock className={`${cls} text-deep`} strokeWidth={1.5} />;
    case 'sparkles':
      return <HeartHandshake className={`${cls} text-gold`} strokeWidth={1.5} />;
  }
}

export function StoryView({
  savedResponse,
  onSaveResponse,
  onClearResponse,
  onReturnToLanding,
}: StoryViewProps) {
  const [decoyMessage, setDecoyMessage] = useState<string>('');
  const [showRealOptions, setShowRealOptions] = useState(
    savedResponse !== null,
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [burstKey, setBurstKey] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const resultRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const cards = Array.from(root.querySelectorAll('.story-card-reveal'));
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReduced) {
      cards.forEach((card) => card.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {threshold: 0.2},
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (burstKey === 0) return;
    const timer = window.setTimeout(() => setBurstKey(0), 3800);
    return () => window.clearTimeout(timer);
  }, [burstKey]);

  const handleSelectReal = (option: RealOption) => {
    onSaveResponse({
      key: option.key,
      label: option.label,
      respondedAt: new Date().toISOString(),
    });

    if (option.key === 'yes') {
      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      if (!prefersReduced) {
        setBurstKey((prev) => prev + 1);
      }
    }

    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
    }, 60);
  };

  const handleStartOver = () => {
    onClearResponse();
    setShowRealOptions(false);
    setDecoyMessage('');
    onReturnToLanding();
  };

  const selectedOption = savedResponse
    ? REAL_OPTIONS.find((opt) => opt.key === savedResponse.key) ?? null
    : null;

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-cream to-blush text-plum"
    >
      <CelebrationBurst active={burstKey > 0} key={burstKey} />
      <FloatingHearts count={18} fixed />

      {/* Subtle top-left corner label */}
      <div className="fixed top-4 left-4 z-30 flex items-center gap-1.5 rounded-full bg-white/80 px-4 py-1.5 font-script text-[1.18rem] font-bold text-deep shadow-[0_4px_14px_rgba(178,58,93,0.18)] backdrop-blur-md">
        <span>For Maria Anthony</span>
        <Heart
          className="animate-beat h-3.5 w-3.5 fill-rose text-rose"
          strokeWidth={1.5}
        />
      </div>

      {/* Subtle top-right escape link back to landing */}
      <button
        type="button"
        onClick={onReturnToLanding}
        className="fixed top-4 right-4 z-30 cursor-pointer rounded-full bg-white/80 px-4 py-1.5 text-[0.82rem] font-semibold text-deep shadow-[0_4px_14px_rgba(178,58,93,0.14)] backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose"
      >
        Back to start
      </button>

      {/* Hero section */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center">
        <div className="mx-auto mb-3 flex h-[70px] w-[70px] items-center justify-center">
          <Heart
            className="animate-beat h-[64px] w-[64px] fill-rose text-rose"
            strokeWidth={1.2}
          />
        </div>
        <h1 className="animate-pop-in font-script text-[clamp(2.8rem,7vw,4.6rem)] font-bold leading-[1.1] text-deep">
          Hey Dolly
        </h1>
        <p className="mt-3 max-w-[430px] text-[1.12rem] leading-[1.7] text-plum/85">
          I made you something instead of just a message. It&apos;ll take two
          minutes to scroll through, please stay till the end.
        </p>

        <a
          href="#scene-lift"
          className="animate-bob mt-11 inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-deep/75 transition-colors hover:text-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose"
        >
          <span>scroll down</span>
          <ArrowDown className="h-4 w-4" strokeWidth={1.8} />
        </a>
      </section>

      {/* Four illustrated story moments */}
      {STORY_MOMENTS.map((moment) => (
        <section
          key={moment.id}
          id={moment.id}
          className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 py-16 text-center"
        >
          <article className="story-card-reveal w-full max-w-[580px] rounded-[28px] border border-white/70 bg-white/68 px-7 py-9 shadow-[0_20px_44px_rgba(178,58,93,0.16)] backdrop-blur-md sm:px-9 sm:py-10">
            <span className="mb-2 block text-[0.78rem] font-bold tracking-[0.14em] text-[#C8963E]">
              {moment.label}
            </span>
            <h2 className="mb-5 font-script text-[2.3rem] font-bold leading-tight text-rose sm:text-[2.5rem]">
              {moment.title}
            </h2>

            <div className="mx-auto mb-6 aspect-[3/2] w-full overflow-hidden rounded-[20px] bg-gradient-to-b from-[#FFEFF3] to-[#FFD9E4]">
              {!failedImages[moment.id] ? (
                <img
                  src={moment.image}
                  alt={moment.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({...prev, [moment.id]: true}))
                  }
                  className={`h-full w-full object-cover ${moment.kenburnsClass}`}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-deep/70">
                  <Heart className="h-8 w-8 text-rose" strokeWidth={1.4} />
                  <span className="font-script text-2xl">{moment.title}</span>
                </div>
              )}
            </div>

            <p className="mb-2.5 text-[1.05rem] font-semibold leading-[1.55] text-deep">
              {moment.caption}
            </p>
            <p className="text-[1.02rem] leading-[1.72] text-plum">
              {moment.text}
            </p>
          </article>
        </section>
      ))}

      {/* Royal maroon and gold confession card */}
      <section
        id="confession"
        className="relative z-10 flex min-h-screen flex-col items-center justify-center bg-[radial-gradient(ellipse_at_top,#4A1522_0%,#3D0F1C_70%)] px-5 py-20 text-center"
      >
        <div className="story-card-reveal relative w-full max-w-[580px] rounded-[28px] border-[3px] border-royal-gold bg-gradient-to-br from-royal-maroon to-royal-maroon-deep px-8 py-12 shadow-[0_0_0_1px_rgba(232,196,104,0.3),0_24px_56px_rgba(0,0,0,0.48)] sm:px-11 sm:py-14">
          {/* Inner dashed gold frame */}
          <div
            aria-hidden="true"
            className="animate-jewel-pulse pointer-events-none absolute inset-2.5 rounded-[20px] border-[1.5px] border-dashed border-royal-gold/55"
          />

          {/* Four glowing corner jewels */}
          <span
            aria-hidden="true"
            className="animate-jewel-glow absolute -top-1.5 -left-1.5 h-3 w-3 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff6d8,#e8c468_60%,#a9791f_100%)]"
          />
          <span
            aria-hidden="true"
            className="animate-jewel-glow absolute -top-1.5 -right-1.5 h-3 w-3 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff6d8,#e8c468_60%,#a9791f_100%)]"
            style={{animationDelay: '0.55s'}}
          />
          <span
            aria-hidden="true"
            className="animate-jewel-glow absolute -bottom-1.5 -left-1.5 h-3 w-3 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff6d8,#e8c468_60%,#a9791f_100%)]"
            style={{animationDelay: '1.1s'}}
          />
          <span
            aria-hidden="true"
            className="animate-jewel-glow absolute -right-1.5 -bottom-1.5 h-3 w-3 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff6d8,#e8c468_60%,#a9791f_100%)]"
            style={{animationDelay: '1.65s'}}
          />

          {/* Floating crown motif */}
          <svg
            className="animate-crown-float mx-auto mb-4 block w-14 drop-shadow-[0_3px_6px_rgba(0,0,0,0.4)]"
            viewBox="0 0 64 48"
            aria-hidden="true"
          >
            <path
              fill="#E8C468"
              stroke="#F6E3B4"
              strokeWidth="1"
              d="M4 42 L6 14 L20 26 L32 4 L44 26 L58 14 L60 42 Z"
            />
            <circle
              cx="32"
              cy="10"
              r="3.5"
              fill="#5C1A2B"
              stroke="#E8C468"
              strokeWidth="1.5"
            />
            <rect x="4" y="42" width="56" height="5" rx="1.5" fill="#E8C468" />
          </svg>

          <h2 className="mb-4 font-script text-[2.45rem] font-bold leading-tight text-royal-gold-light sm:text-[2.65rem]">
            So, here&apos;s the truth
          </h2>

          <p className="relative text-[1.12rem] leading-[1.78] text-[#F5E9D6]">
            Those four small moments kept coming back to me since I left
            DataTracks. You remind me of a school-and-college kind of crush,
            the kind where nothing was ever said out loud, but everything was
            felt. I think I have a crush on you,{' '}
            <strong className="tracking-[0.04em] text-royal-gold">
              MARIA ANTHONY
            </strong>
            . I wanted to say it properly, not in a random text, so I built
            this instead.
          </p>

          <p className="mt-5 font-script text-[1.95rem] font-bold text-royal-gold-light">
            - Shelton
          </p>
        </div>
      </section>

      {/* Interactive Choice Section */}
      {!selectedOption ? (
        <section
          id="choice"
          className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center"
        >
          <h2 className="font-script text-[2.6rem] font-bold text-rose">
            Your turn now
          </h2>
          <p className="mt-1.5 mb-8 text-[1.02rem] text-plum/85">
            Pick one below (yes, some of these are just for fun)
          </p>

          {!showRealOptions ? (
            <>
              <div className="flex max-w-[540px] flex-wrap justify-center gap-3.5">
                {DECOY_OPTIONS.map((decoy) => (
                  <button
                    key={decoy.id}
                    type="button"
                    onClick={() => setDecoyMessage(decoy.message)}
                    className="cursor-pointer rounded-full border-2 border-gold bg-white px-5.5 py-3.5 text-[0.98rem] font-semibold text-deep transition-all duration-150 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-gold hover:text-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {decoy.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setDecoyMessage('');
                    setShowRealOptions(true);
                  }}
                  className="cursor-pointer rounded-full border-2 border-rose bg-white px-5.5 py-3.5 text-[0.98rem] font-semibold text-deep transition-all duration-150 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-rose hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose"
                >
                  Okay okay, show me the real options
                </button>
              </div>

              <p
                role="status"
                aria-live="polite"
                className="mt-5 min-h-[24px] text-[0.98rem] font-semibold text-rose"
              >
                {decoyMessage}
              </p>
            </>
          ) : (
            <div className="flex w-full max-w-[360px] flex-col gap-3.5">
              {REAL_OPTIONS.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => handleSelectReal(option)}
                  className="w-full cursor-pointer rounded-full border-2 border-rose bg-white px-6 py-3.5 text-[1rem] font-semibold text-deep transition-all duration-150 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-rose hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose"
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </section>
      ) : (
        <section
          ref={resultRef}
          id="result"
          className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center"
        >
          <div className="animate-pop-in flex max-w-[460px] flex-col items-center rounded-[28px] border border-white/80 bg-white/75 px-8 py-12 shadow-[0_20px_44px_rgba(178,58,93,0.16)] backdrop-blur-md">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blush">
              <ResultIcon type={selectedOption.icon} />
            </div>

            <h2 className="font-script text-[2.7rem] font-bold leading-tight text-deep">
              {selectedOption.title}
            </h2>

            <p className="mt-3 text-[1.08rem] leading-[1.7] text-plum">
              {selectedOption.text}
              {selectedOption.highlightName ? (
                <>
                  <strong className="font-bold tracking-[0.03em] text-rose">
                    {selectedOption.highlightName}
                  </strong>
                  .
                </>
              ) : null}
            </p>

            <div className="mt-7 flex items-center gap-6">
              <button
                type="button"
                onClick={onClearResponse}
                className="cursor-pointer text-[0.92rem] font-medium text-deep/80 underline underline-offset-4 transition-colors hover:text-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose"
              >
                choose again
              </button>
              <button
                type="button"
                onClick={handleStartOver}
                className="cursor-pointer text-[0.92rem] font-medium text-deep underline underline-offset-4 transition-colors hover:text-rose focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose"
              >
                start over
              </button>
            </div>
          </div>
        </section>
      )}

      <footer className="relative z-10 px-5 pt-6 pb-12 text-center text-[0.86rem] text-deep/65">
        made with a little too much overthinking, by Shelton
      </footer>
    </div>
  );
}
