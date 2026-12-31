import { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { PROFILE, SNAPSHOT_METRICS } from '@/src/data/portfolio';
import { ButtonLink } from '@/src/components/ui/button';
import { GitHubIcon, LinkedInIcon } from '@/src/components/BrandIcons';
import { NewYearBanner, NewYearFireworksCanvas } from '@/src/components/NewYearBanner';

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [portraitError, setPortraitError] = useState(false);
  const [celebrateSignal, setCelebrateSignal] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const sculptureX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const sculptureY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);
  const ringX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const ringY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-x-clip bg-bg-light dark:bg-bg-dark theme-surface"
    >
      {/* Subtle architectural grid & ambient purple lighting */}
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-[6%] h-[540px] w-[540px] rounded-full bg-brand-primary/14 dark:bg-brand-primary/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 -left-24 h-[380px] w-[380px] rounded-full bg-brand-secondary/10 dark:bg-brand-secondary/12 blur-[110px]"
        aria-hidden="true"
      />

      {/* Ambient & interactive New Year 2027 fireworks layer */}
      <NewYearFireworksCanvas burstSignal={celebrateSignal} />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 pt-8 pb-16 lg:pt-10 lg:pb-20">
        <NewYearBanner onCelebrate={() => setCelebrateSignal((n) => n + 1)} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center min-h-[calc(100svh-12rem)]">
          {/* Left Column — Editorial Typography */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs sm:text-[13px] font-medium tracking-[0.16em] uppercase text-brand-primary dark:text-brand-accent mb-5"
            >
              {PROFILE.eyebrow}
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-tight text-ink-light dark:text-ink-dark leading-[1.08] text-[clamp(2.35rem,4.7vw,4.1rem)] max-w-2xl"
            >
              Building Digital Experiences That{' '}
              <span className="bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent bg-clip-text text-transparent">
                Move Businesses Forward.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-[17px] leading-[1.68] text-muted-light dark:text-muted-dark max-w-[58ch]"
            >
              {PROFILE.heroSupport}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <ButtonLink href="#projects" variant="primary" size="lg">
                Explore My Work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={PROFILE.cvAsset}
                download={PROFILE.cvDownloadName}
                variant="outline"
                size="lg"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download My CV
              </ButtonLink>
            </motion.div>

            {/* Quiet Social Links Row */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-light dark:text-muted-dark"
            >
              <a
                href={PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-ink-light dark:hover:text-ink-dark transition-colors"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="text-border-light dark:text-border-dark">
                /
              </span>
              <a
                href={PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-ink-light dark:hover:text-ink-dark transition-colors"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <span aria-hidden="true" className="text-border-light dark:text-border-dark">
                /
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 hover:text-ink-light dark:hover:text-ink-dark transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column — Portrait + Floating Abstract 3D Metallic Purple Sculpture */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-[440px] aspect-[4/5]">
              {/* Back Abstract 3D Metallic Purple Sculpture (Vector lighting, crisp & responsive) */}
              <motion.div
                style={prefersReducedMotion ? undefined : { x: sculptureX, y: sculptureY }}
                className="pointer-events-none absolute -top-10 -right-10 sm:-right-12 w-56 h-56 sm:w-64 sm:h-64 animate-float-slow z-0"
                aria-hidden="true"
              >
                <svg viewBox="0 0 260 260" className="w-full h-full drop-shadow-[0_24px_48px_rgba(127,84,179,0.38)]">
                  <defs>
                    <linearGradient id="nt-metal-ring-1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#E4D4F7" />
                      <stop offset="28%" stopColor="#9B72CF" />
                      <stop offset="56%" stopColor="#4A2A75" />
                      <stop offset="82%" stopColor="#B99ADE" />
                      <stop offset="100%" stopColor="#2B1845" />
                    </linearGradient>
                    <linearGradient id="nt-metal-ring-2" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                      <stop offset="35%" stopColor="#9B72CF" stopOpacity="0.85" />
                      <stop offset="70%" stopColor="#3B2161" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#B99ADE" stopOpacity="0.8" />
                    </linearGradient>
                    <radialGradient id="nt-metal-core" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#F0E7FB" />
                      <stop offset="40%" stopColor="#9B72CF" />
                      <stop offset="78%" stopColor="#4D2D7A" />
                      <stop offset="100%" stopColor="#1B102B" />
                    </radialGradient>
                  </defs>
                  {/* Layered metallic torus arc */}
                  <ellipse
                    cx="130"
                    cy="130"
                    rx="96"
                    ry="54"
                    transform="rotate(-32 130 130)"
                    fill="none"
                    stroke="url(#nt-metal-ring-1)"
                    strokeWidth="22"
                  />
                  <ellipse
                    cx="130"
                    cy="130"
                    rx="96"
                    ry="54"
                    transform="rotate(36 130 130)"
                    fill="none"
                    stroke="url(#nt-metal-ring-2)"
                    strokeWidth="12"
                    strokeOpacity="0.85"
                  />
                  <circle cx="130" cy="130" r="24" fill="url(#nt-metal-core)" />
                </svg>
              </motion.div>

              {/* Lower-left secondary orbital wireframe ring */}
              <motion.div
                style={prefersReducedMotion ? undefined : { x: ringX, y: ringY }}
                className="pointer-events-none absolute -bottom-7 -left-8 w-40 h-40 sm:w-48 sm:h-48 animate-float-reverse z-20"
                aria-hidden="true"
              >
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <defs>
                    <linearGradient id="nt-ribbon" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#D7C1F2" />
                      <stop offset="50%" stopColor="#7F54B3" />
                      <stop offset="100%" stopColor="#26143D" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M40 120 C40 60, 160 60, 160 120 C160 162, 100 170, 74 146"
                    fill="none"
                    stroke="url(#nt-ribbon)"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  <circle cx="145" cy="68" r="10" fill="url(#nt-metal-core)" />
                </svg>
              </motion.div>

              {/* Portrait Frame */}
              <motion.div
                style={prefersReducedMotion ? undefined : { x: portraitX, y: portraitY }}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 h-full w-full rounded-[28px] overflow-hidden border border-border-light dark:border-brand-accent/20 bg-surface-light dark:bg-surface-dark shadow-[0_32px_80px_-20px_rgba(36,32,43,0.18)] dark:shadow-[0_36px_90px_-20px_rgba(0,0,0,0.65)]"
              >
                {!portraitError ? (
                  <img
                    src={PROFILE.portraitAsset}
                    alt="Portrait of Nihal Thamid, Full-Stack WordPress Developer and Web Engineer"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-brand-primary/15 via-surface-light to-brand-accent/15 dark:from-brand-primary/25 dark:via-surface-dark dark:to-elevated-dark">
                    <span className="font-display text-6xl font-bold text-brand-primary dark:text-brand-accent">
                      NT
                    </span>
                    <p className="mt-4 text-sm text-muted-light dark:text-muted-dark">
                      Replace portrait at <span className="font-mono">{PROFILE.portraitAsset}</span>
                    </p>
                  </div>
                )}

                {/* Subtle bottom scrim to anchor frame cleanly without covering face */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-bg-dark/65 via-bg-dark/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="font-display text-sm font-semibold leading-tight">
                      {PROFILE.brandName}
                    </p>
                    <p className="font-mono text-[11px] text-white/80 mt-0.5">
                      {PROFILE.location}
                    </p>
                  </div>
                  <p className="font-mono text-[11px] text-white/75 whitespace-nowrap">
                    {PROFILE.displayDomain}
                  </p>
                </div>
              </motion.div>

              {/* Thin technical orbital hairlines */}
              <div
                className="pointer-events-none absolute -inset-4 rounded-[36px] border border-brand-primary/15 dark:border-brand-accent/12 z-0"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* SECTION 6: Professional Snapshot Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 lg:mt-20 border-t border-b border-border-light dark:border-border-dark py-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {SNAPSHOT_METRICS.map((metric, idx) => (
              <div
                key={metric.id}
                className="flex flex-col gap-1.5 lg:border-r lg:last:border-r-0 lg:border-border-light lg:dark:border-border-dark lg:pr-6 lg:last:pr-0"
              >
                <span className="font-mono text-[11px] text-muted-light dark:text-muted-dark tabular-nums">
                  0{idx + 1}
                </span>
                <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink-light dark:text-ink-dark tabular-nums">
                  {metric.value}
                </p>
                <p className="text-sm font-medium text-ink-light/90 dark:text-ink-dark/90">
                  {metric.label}
                </p>
                <p className="text-xs text-muted-light dark:text-muted-dark">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
