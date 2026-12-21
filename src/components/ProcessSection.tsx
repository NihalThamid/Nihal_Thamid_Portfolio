import { motion, useReducedMotion } from 'motion/react';
import { VERIFIED_TESTIMONIALS, WORK_PROCESS } from '@/src/data/portfolio';

export function ProcessSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="relative w-full bg-bg-light dark:bg-bg-dark py-20 lg:py-28 theme-surface"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-primary dark:text-brand-accent mb-4">
            Work Process
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-light dark:text-ink-dark leading-[1.15]">
            A Structured Five-Step Delivery Workflow
          </h2>
        </div>

        <div className="relative">
          {/* Desktop connecting hairline */}
          <div
            className="hidden lg:block absolute left-0 right-0 top-[26px] h-px bg-border-light dark:bg-border-dark"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {WORK_PROCESS.map((step, idx) => (
              <motion.div
                key={step.index}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col"
              >
                <div className="relative z-10 inline-flex h-[52px] w-[52px] items-center justify-center rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark font-mono text-sm font-medium text-brand-primary dark:text-brand-accent tabular-nums">
                  {step.index}
                </div>
                <h3 className="font-display text-lg font-semibold text-ink-light dark:text-ink-dark mt-5">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-muted-light dark:text-muted-dark">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Automatically hides when no genuine, owner-approved testimonials are supplied.
 */
export function TestimonialsSection() {
  if (VERIFIED_TESTIMONIALS.length === 0) return null;

  return (
    <section
      id="testimonials"
      className="relative w-full bg-surface-light dark:bg-surface-dark border-t border-border-light dark:border-border-dark py-20 lg:py-28 theme-surface"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-primary dark:text-brand-accent mb-4">
          Client Perspectives
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-light dark:text-ink-dark mb-12">
          Trusted by Teams Worldwide
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VERIFIED_TESTIMONIALS.filter((t) => t.verified).map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-border-light dark:border-border-dark bg-bg-light dark:bg-elevated-dark p-7"
            >
              <p className="text-[15px] leading-[1.7] text-ink-light/90 dark:text-ink-dark/90">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6 pt-4 border-t border-border-light dark:border-border-dark">
                <p className="font-display text-sm font-semibold text-ink-light dark:text-ink-dark">
                  {item.author}
                </p>
                <p className="text-xs text-muted-light dark:text-muted-dark mt-0.5">
                  {item.role} · {item.organization}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
