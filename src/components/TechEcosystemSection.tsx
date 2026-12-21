import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  TECHNOLOGIES,
  TECH_CATEGORIES,
  type TechCategory,
} from '@/src/data/portfolio';
import { TechGlyph } from '@/src/components/BrandIcons';
import { cn } from '@/src/lib/utils';

export function TechEcosystemSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>('All');

  const visibleTech = useMemo(() => {
    if (selectedCategory === 'All') return TECHNOLOGIES;
    return TECHNOLOGIES.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="stack"
      className="relative w-full bg-bg-light dark:bg-bg-dark py-20 lg:py-28 theme-surface"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-primary dark:text-brand-accent mb-4">
            Technology Ecosystem
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-light dark:text-ink-dark leading-[1.15]">
            Tools & Platforms Behind the Craft
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-light dark:text-muted-dark max-w-[58ch]">
            A practical stack spanning custom frontend and PHP development, modern WordPress builders, dynamic data tools, eCommerce, AI automation, and cloud performance.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="flex flex-wrap gap-2 mb-10 border-b border-border-light dark:border-border-dark pb-4"
        >
          {TECH_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200',
                  active
                    ? 'bg-brand-primary text-white'
                    : 'bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark border border-border-light dark:border-border-dark',
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Interactive Technology Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5"
        >
          {visibleTech.map((tech) => (
            <motion.div
              key={`${tech.category}-${tech.name}`}
              layout
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="group flex items-center gap-3 rounded-xl border border-border-light dark:border-border-dark bg-surface-light/60 dark:bg-surface-dark px-4 py-3.5 theme-surface transition-all duration-200 hover:border-brand-primary/50 dark:hover:border-brand-accent/45 hover:-translate-y-0.5"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-bg-light dark:bg-elevated-dark text-brand-primary dark:text-brand-accent shrink-0 transition-colors duration-200 group-hover:bg-brand-primary group-hover:text-white">
                <TechGlyph id={tech.glyph} className="h-[18px] w-[18px]" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink-light dark:text-ink-dark truncate">
                  {tech.name}
                </p>
                <p className="text-[11px] text-muted-light dark:text-muted-dark truncate">
                  {tech.category}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
