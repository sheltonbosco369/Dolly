import {Crown, Heart} from 'lucide-react';
import {FormEvent, useMemo, useState} from 'react';
import {PORTRAIT_IMAGE_PATH} from '../data/storyContent';
import {logSignupToSheet} from '../lib/sheetLogger';
import {FloatingHearts} from './FloatingHearts';

export interface VisitorDetails {
  name: string;
  email: string;
  phone: string;
  enteredAt: string;
}

interface LandingScreenProps {
  initialVisitor: VisitorDetails | null;
  onContinue: (visitor: VisitorDetails) => void;
}

interface SeamHeart {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  isGold: boolean;
}

interface SeamSpark {
  id: number;
  left: string;
  top: string;
  delay: string;
}

export function LandingScreen({
  initialVisitor,
  onContinue,
}: LandingScreenProps) {
  const [name, setName] = useState(initialVisitor?.name ?? '');
  const [email, setEmail] = useState(initialVisitor?.email ?? '');
  const [phone, setPhone] = useState(initialVisitor?.phone ?? '');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const seamHearts = useMemo<SeamHeart[]>(() => {
    return Array.from({length: 14}, (_, i) => ({
      id: i,
      left: `${((i * 23 + 10) % 82) + 8}%`,
      top: `${(i * 17 + 8) % 95}%`,
      size: 11 + ((i * 5) % 13),
      duration: `${5.5 + ((i * 1.8) % 5.5)}s`,
      delay: `${((i * 0.7) % 5.5).toFixed(1)}s`,
      isGold: i % 3 === 0,
    }));
  }, []);

  const seamSparks = useMemo<SeamSpark[]>(() => {
    return Array.from({length: 8}, (_, i) => ({
      id: i,
      left: `${((i * 31 + 12) % 78) + 10}%`,
      top: `${(i * 19 + 8) % 90}%`,
      delay: `${((i * 0.35) % 2.4).toFixed(2)}s`,
    }));
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone) {
      setIsError(true);
      setStatusMessage('Please fill in all fields.');
      return;
    }

    setIsError(false);
    setIsSubmitting(true);
    setStatusMessage('Just a moment...');

    const visitor: VisitorDetails = {
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      enteredAt: new Date().toISOString(),
    };

    await logSignupToSheet({
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
    });

    onContinue(visitor);
  };

  return (
    <main className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[linear-gradient(180deg,#E6BA86_0%,#D3A270_26%,#D6A77A_54%,#C2846A_78%,#7E312E_100%)] sm:flex-row">
      {/* Gentle warm chandelier glow softening toward champagne ivory behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_76%_46%,rgba(255,244,224,0.48)_0%,rgba(255,232,198,0.16)_42%,transparent_72%)]"
      />

      {/* Subtle floating ruby & champagne hearts across the right canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="relative h-full w-full sm:absolute sm:inset-y-0 sm:right-0 sm:left-[44%] sm:w-[56%]">
          <FloatingHearts
            count={14}
            fixed={false}
            colorClass="text-[#8E142B]/55"
          />
        </div>
      </div>

      {/* Left portrait panel — zero border line, 100% sharp subject, feathered outer edge alpha mask */}
      <section
        aria-label="Featured portrait"
        className="portrait-seamless-mask relative h-[48vh] min-h-[340px] w-full shrink-0 overflow-hidden sm:h-auto sm:min-h-screen sm:w-[48%]"
      >
        {!imageFailed ? (
          <img
            src={PORTRAIT_IMAGE_PATH}
            alt="Regal portrait seated on a golden throne in a crimson and gold embroidered velvet gown with a ruby crown"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-[50%_18%]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-royal-maroon-deep via-royal-maroon to-deep p-8 text-center text-royal-gold-light">
            <Crown className="mb-3 h-12 w-12" strokeWidth={1.35} />
            <p className="font-script text-4xl">For Maria Anthony</p>
          </div>
        )}
      </section>

      {/* Delicate floating hearts & golden sparkles bridging the seamless blend area */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[calc(44%)] z-10 hidden w-[130px] overflow-hidden sm:block"
      >
        {seamHearts.map((heart) => (
          <span
            key={heart.id}
            className={`animate-seam-float absolute ${
              heart.isGold ? 'text-[#FFE29A]' : 'text-[#9E142E]'
            }`}
            style={{
              left: heart.left,
              top: heart.top,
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
        {seamSparks.map((spark) => (
          <span
            key={spark.id}
            className="animate-sparkle absolute h-1.5 w-1.5 rounded-full bg-[#FFF0C2] shadow-[0_0_8px_2px_rgba(255,224,140,0.75)]"
            style={{
              left: spark.left,
              top: spark.top,
              animationDelay: spark.delay,
            }}
          />
        ))}
      </div>

      {/* Right form card panel */}
      <section className="relative z-20 flex flex-1 items-center justify-center px-6 py-10 sm:-ml-[4%] sm:w-[56%] sm:px-10 sm:py-12">
        <div className="w-full max-w-[390px] rounded-[24px] border border-[#E6C987]/70 border-t-[4px] border-t-[#C99B3E] bg-[#FFFDF9]/96 px-8 py-11 text-center shadow-[0_26px_58px_rgba(78,14,24,0.28)] backdrop-blur-sm sm:px-10 sm:py-12">
          <div className="mx-auto mb-3 flex h-[52px] w-[52px] items-center justify-center">
            <Heart
              className="animate-beat h-12 w-12 fill-[#B3122F] text-[#B3122F]"
              strokeWidth={1.2}
            />
          </div>

          <h1 className="font-script text-[2.45rem] font-bold leading-tight text-[#7B0F24]">
            Before we begin
          </h1>
          <p className="mt-1.5 mb-6 text-[0.95rem] text-[#4A1421]/80">
            Just enter your details so I know it&apos;s really you.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3.5 text-left" noValidate>
            <div>
              <label
                htmlFor="visitor-name"
                className="mb-1 block text-[0.8rem] font-bold text-[#7B0F24]"
              >
                Your name
              </label>
              <input
                id="visitor-name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-[14px] border-2 border-[#E8D3A0] bg-white px-3.5 py-3 text-[1rem] text-[#3E1120] placeholder:text-[#3E1120]/40 transition-colors focus:border-[#B3122F] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="visitor-email"
                className="mb-1 block text-[0.8rem] font-bold text-[#7B0F24]"
              >
                Email
              </label>
              <input
                id="visitor-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-[14px] border-2 border-[#E8D3A0] bg-white px-3.5 py-3 text-[1rem] text-[#3E1120] placeholder:text-[#3E1120]/40 transition-colors focus:border-[#B3122F] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="visitor-phone"
                className="mb-1 block text-[0.8rem] font-bold text-[#7B0F24]"
              >
                Phone number
              </label>
              <input
                id="visitor-phone"
                type="tel"
                autoComplete="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 XXXXXXXXXX"
                className="w-full rounded-[14px] border-2 border-[#E8D3A0] bg-white px-3.5 py-3 text-[1rem] text-[#3E1120] placeholder:text-[#3E1120]/40 transition-colors focus:border-[#B3122F] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 w-full cursor-pointer rounded-full bg-gradient-to-r from-[#B3122F] to-[#7B0F24] px-6 py-3.5 text-[1rem] font-bold text-white shadow-[0_10px_22px_rgba(123,15,36,0.34),inset_0_0_0_1.5px_rgba(232,196,104,0.65)] transition-all duration-150 hover:-translate-y-0.5 hover:from-[#9F1029] hover:to-[#680C1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B3122F] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {isSubmitting ? 'Opening...' : 'Continue'}
            </button>

            <p
              role="status"
              aria-live="polite"
              className={`min-h-[18px] pt-1 text-center text-[0.85rem] font-medium ${
                isError ? 'text-[#C0392B]' : 'text-[#7B0F24]'
              }`}
            >
              {statusMessage ?? ''}
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
