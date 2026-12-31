import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Sparkles, X } from 'lucide-react';

const STORAGE_KEY = 'nt-ny2027-dismissed';
const TARGET_YEAR = 2027;
const PALETTE = [
  '#E6C675', // warm champagne gold
  '#F5DFA0', // soft gold glint
  '#B99ADE', // brand accent lavender
  '#9B72CF', // brand secondary purple
  '#7F54B3', // brand primary purple
  '#FFFFFF', // crisp starlight white
];

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  gravity: number;
}

interface AmbientStar {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  alpha: number;
  twinklePhase: number;
  color: string;
}

interface NewYearFireworksCanvasProps {
  burstSignal: number;
}

export function NewYearFireworksCanvas({ burstSignal }: NewYearFireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const spawnBurstRef = useRef<((cx: number, cy: number, count?: number) => void) | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const particles: SparkParticle[] = [];
    const stars: AmbientStar[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedStars = () => {
      stars.length = 0;
      const count = Math.min(28, Math.max(14, Math.floor(width / 55)));
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.14,
          vy: -0.12 - Math.random() * 0.18,
          size: 1 + Math.random() * 1.6,
          alpha: 0.25 + Math.random() * 0.45,
          twinklePhase: Math.random() * Math.PI * 2,
          color: i % 3 === 0 ? '#E6C675' : '#B99ADE',
        });
      }
    };

    const spawnBurst = (cx: number, cy: number, count = 42) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
        const speed = 1.4 + Math.random() * 3.8;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: 0.011 + Math.random() * 0.012,
          size: 1.4 + Math.random() * 2.1,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          gravity: 0.045,
        });
      }
    };

    spawnBurstRef.current = spawnBurst;

    resize();
    seedStars();

    // Gentle opening welcome bursts (tasteful, brief, non-intrusive)
    const t1 = window.setTimeout(() => {
      if (width > 0) spawnBurst(width * 0.22, Math.min(height * 0.26, 170), 34);
    }, 550);
    const t2 = window.setTimeout(() => {
      if (width > 0) spawnBurst(width * 0.78, Math.min(height * 0.22, 150), 38);
    }, 1050);

    const onResize = () => {
      resize();
      seedStars();
    };
    window.addEventListener('resize', onResize, { passive: true });

    let frame = 0;
    const render = () => {
      frame += 0.03;
      ctx.clearRect(0, 0, width, height);

      // Ambient drifting gold & lavender sparks
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        if (s.y < -6) {
          s.y = height + 6;
          s.x = Math.random() * width;
        }
        if (s.x < -6) s.x = width + 6;
        if (s.x > width + 6) s.x = -6;

        const twinkle = 0.55 + 0.45 * Math.sin(frame + s.twinklePhase);
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Active firework burst particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.982;
        p.vy = p.vy * 0.982 + p.gravity;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('resize', onResize);
      window.cancelAnimationFrame(rafId);
      spawnBurstRef.current = null;
    };
  }, [prefersReducedMotion]);

  // Fire staggered celebratory bursts whenever Celebrate is clicked
  useEffect(() => {
    if (prefersReducedMotion || burstSignal === 0) return;
    const canvas = canvasRef.current;
    if (!canvas || !spawnBurstRef.current) return;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width;
    const h = Math.min(rect.height, 420);

    spawnBurstRef.current(w * 0.18, h * 0.34, 42);
    const t1 = window.setTimeout(() => {
      spawnBurstRef.current?.(w * 0.52, h * 0.24, 52);
    }, 220);
    const t2 = window.setTimeout(() => {
      spawnBurstRef.current?.(w * 0.82, h * 0.32, 44);
    }, 460);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [burstSignal, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] opacity-85 dark:opacity-100"
    />
  );
}

interface CountdownParts {
  isNewYear: boolean;
  days: number;
  hours: string;
  minutes: string;
  seconds: string;
}

function getCountdown(): CountdownParts {
  const now = new Date();
  const target = new Date(TARGET_YEAR, 0, 1, 0, 0, 0);
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) {
    return { isNewYear: true, days: 0, hours: '00', minutes: '00', seconds: '00' };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = String(Math.floor((totalSec % 86400) / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSec % 60).padStart(2, '0');
  return { isNewYear: false, days, hours, minutes, seconds };
}

interface NewYearBannerProps {
  onCelebrate: () => void;
}

export function NewYearBanner({ onCelebrate }: NewYearBannerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [countdown, setCountdown] = useState<CountdownParts>(getCountdown);
  const [celebrated, setCelebrated] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
  };

  const handleCelebrate = () => {
    onCelebrate();
    setCelebrated(true);
    window.setTimeout(() => setCelebrated(false), 1800);
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          role="region"
          aria-label={`Happy New Year ${TARGET_YEAR} greeting`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-8 lg:mb-10 overflow-hidden rounded-2xl border border-[#C9A44C]/35 dark:border-[#E6C675]/30 bg-gradient-to-r from-[#F9F5FF] via-[#FBF7EE] to-[#F3ECFB] dark:from-[#1B1424] dark:via-[#211A24] dark:to-[#181221] px-4 py-3.5 sm:px-6 sm:py-4 shadow-[0_12px_36px_-18px_rgba(127,84,179,0.28)]"
        >
          {/* Subtle animated metallic light sweep */}
          {!prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#E6C675]/20 dark:via-[#E6C675]/14 to-transparent animate-shimmer-sweep"
            />
          )}

          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#D9B45A] to-[#7F54B3] text-white shadow-sm mt-0.5 sm:mt-0">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>

              <div className="min-w-0">
                <p className="font-display text-sm sm:text-[15px] font-semibold leading-snug text-ink-light dark:text-ink-dark">
                  {countdown.isNewYear ? (
                    <>
                      Happy New Year{' '}
                      <span className="bg-gradient-to-r from-[#A67C23] via-brand-primary to-[#7F54B3] dark:from-[#F3D88B] dark:via-[#E6C675] dark:to-brand-accent bg-clip-text text-transparent">
                        {TARGET_YEAR}
                      </span>
                    </>
                  ) : (
                    <>
                      Wishing You a Happy New Year{' '}
                      <span className="bg-gradient-to-r from-[#A67C23] via-brand-primary to-[#7F54B3] dark:from-[#F3D88B] dark:via-[#E6C675] dark:to-brand-accent bg-clip-text text-transparent">
                        {TARGET_YEAR}
                      </span>
                    </>
                  )}
                </p>
                <p className="text-xs sm:text-[13px] text-muted-light dark:text-muted-dark leading-relaxed mt-0.5">
                  Cheers to bold ideas, smarter digital experiences, and shared growth ahead.
                  {!countdown.isNewYear && (
                    <span className="font-mono tabular-nums text-ink-light/85 dark:text-[#F3D88B] ml-1.5 whitespace-nowrap">
                      {countdown.days > 0 ? `${countdown.days}d ` : ''}
                      {countdown.hours}:{countdown.minutes}:{countdown.seconds} left
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <button
                type="button"
                onClick={handleCelebrate}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-primary px-3.5 text-xs font-semibold text-white hover:bg-brand-deep dark:hover:bg-brand-secondary transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {celebrated ? `Cheers to ${TARGET_YEAR}` : 'Celebrate'}
              </button>

              <button
                type="button"
                onClick={handleDismiss}
                aria-label="Dismiss New Year greeting"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-light dark:border-border-dark text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark hover:border-brand-primary/50 transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
