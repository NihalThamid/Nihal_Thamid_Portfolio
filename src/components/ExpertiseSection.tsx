import { motion, useReducedMotion } from 'motion/react';
import {
  Code2,
  Layers,
  ShoppingCart,
  Terminal,
  Workflow,
  Plug,
  ShieldCheck,
} from 'lucide-react';
import { CORE_EXPERTISE, type ExpertiseItem } from '@/src/data/portfolio';
import { cn } from '@/src/lib/utils';

const iconMap: Record<ExpertiseItem['icon'], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  layers: Layers,
  cart: ShoppingCart,
  terminal: Terminal,
  workflow: Workflow,
  plug: Plug,
  shield: ShieldCheck,
};

export function ExpertiseSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="expertise"
      className="relative w-full bg-bg-light dark:bg-bg-dark py-20 lg:py-28 theme-surface"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-primary dark:text-brand-accent mb-4">
              Core Expertise
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-light dark:text-ink-dark leading-[1.15]">
              Full-Spectrum Web Engineering & Automation
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-muted-light dark:text-muted-dark max-w-sm">
            Seven specialized disciplines focused on scalability, maintainability, and measurable business clarity.
          </p>
        </div>

        {/* Balanced asymmetric 7-card Bento grid (2+1 / 1+1+1 / 1+2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CORE_EXPERTISE.map((item, idx) => {
            const Icon = iconMap[item.icon];
            const isWide = item.span === 'wide';

            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.48,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  'group relative flex flex-col justify-between rounded-2xl border border-border-light dark:border-border-dark bg-surface-light/70 dark:bg-surface-dark p-7 sm:p-8 theme-surface transition-transform duration-200 hover:-translate-y-1 hover:border-brand-primary/50 dark:hover:border-brand-accent/45',
                  isWide && 'lg:col-span-2',
                )}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary dark:bg-brand-primary/18 dark:text-brand-accent transition-colors duration-200 group-hover:bg-brand-primary group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-muted-light dark:text-muted-dark tabular-nums">
                      {item.index}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink-light dark:text-ink-dark">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-muted-light dark:text-muted-dark max-w-[58ch]">
                    {item.description}
                  </p>
                </div>

                {/* Clean unboxed technology list with typographic separators */}
                <p className="mt-7 pt-5 border-t border-border-light dark:border-border-dark font-mono text-[12px] leading-relaxed text-ink-light/75 dark:text-muted-dark">
                  {item.tags.join(' · ')}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
