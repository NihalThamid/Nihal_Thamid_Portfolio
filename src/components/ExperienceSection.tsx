import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'motion/react';
import { EXPERIENCE, PROFILE } from '@/src/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full bg-surface-light dark:bg-surface-dark border-t border-b border-border-light dark:border-border-dark py-20 lg:py-28 theme-surface"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-primary dark:text-brand-accent mb-4">
            Professional Experience
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-light dark:text-ink-dark leading-[1.15]">
            Career Timeline & Delivery Track Record
          </h2>
        </div>

        {/* Animated Career Timeline */}
        <div className="relative pl-7 sm:pl-10">
          {/* Background hairline rail */}
          <div
            className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-border-light dark:bg-border-dark"
            aria-hidden="true"
          />
          {/* GSAP Scroll-progress active rail */}
          <div
            ref={lineRef}
            className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-brand-primary via-brand-secondary to-brand-accent origin-top"
            aria-hidden="true"
          />

          <div className="space-y-12">
            {EXPERIENCE.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[35px] top-2 h-3.5 w-3.5 rounded-full border-2 border-brand-primary bg-bg-light dark:bg-bg-dark dark:border-brand-accent"
                />

                {/* Meta Column */}
                <div className="lg:col-span-4 space-y-1">
                  <p className="font-mono text-xs font-medium text-brand-primary dark:text-brand-accent tabular-nums">
                    {item.period}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-ink-light dark:text-ink-dark">
                    {item.company}
                  </h3>
                  <p className="text-sm font-medium text-ink-light/85 dark:text-ink-dark/85">
                    {item.role}
                    {item.department ? ` · ${item.department}` : ''}
                  </p>
                  <p className="text-xs text-muted-light dark:text-muted-dark">
                    {item.location}
                  </p>
                </div>

                {/* Details Column */}
                <div className="lg:col-span-8 rounded-2xl border border-border-light dark:border-border-dark bg-bg-light dark:bg-elevated-dark/60 p-6 sm:p-7 theme-surface">
                  <p className="text-[15px] leading-relaxed text-ink-light/90 dark:text-ink-dark/90 mb-5">
                    {item.summary}
                  </p>
                  <ul className="space-y-2.5 text-sm leading-[1.65] text-muted-light dark:text-muted-dark">
                    {item.responsibilities.map((resp) => (
                      <li key={resp} className="flex items-start gap-2.5">
                        <span
                          className="mt-2.5 h-1 w-1 rounded-full bg-brand-primary dark:bg-brand-accent shrink-0"
                          aria-hidden="true"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Verified Education & Certification Sub-strip */}
        <div className="mt-16 pt-10 border-t border-border-light dark:border-border-dark grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-primary dark:text-brand-accent mb-2">
              Higher Education
            </p>
            <p className="font-display text-base font-semibold text-ink-light dark:text-ink-dark">
              {PROFILE.education[0].institution}
            </p>
            <p className="text-sm text-muted-light dark:text-muted-dark mt-1">
              {PROFILE.education[0].program} · {PROFILE.education[0].location}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-primary dark:text-brand-accent mb-2">
              Certification
            </p>
            <p className="font-display text-base font-semibold text-ink-light dark:text-ink-dark">
              {PROFILE.certification.title}
            </p>
            <p className="text-sm text-muted-light dark:text-muted-dark mt-1">
              {PROFILE.certification.provider} · {PROFILE.certification.detail}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-primary dark:text-brand-accent mb-2">
              Academic Foundation
            </p>
            <p className="text-sm text-ink-light/90 dark:text-ink-dark/90">
              {PROFILE.education[1].program}
            </p>
            <p className="text-sm text-muted-light dark:text-muted-dark mt-1">
              {PROFILE.education[2].program}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
