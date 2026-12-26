import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQS } from '@/src/data/portfolio';
import { cn } from '@/src/lib/utils';

export function FaqSection() {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative w-full bg-surface-light dark:bg-surface-dark border-t border-border-light dark:border-border-dark py-20 lg:py-28 theme-surface"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-primary dark:text-brand-accent mb-4">
              Quick Answers
            </p>
            <h2
              id="faq-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-light dark:text-ink-dark leading-[1.15]"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-light dark:text-muted-dark">
              Clear, direct answers about capabilities, technical stack, remote collaboration, and hiring.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-border-light dark:divide-border-dark border-t border-b border-border-light dark:border-border-dark">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const buttonId = `faq-button-${faq.id}`;

              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-6 py-5 sm:py-6 text-left cursor-pointer group"
                    >
                      <span className="font-display text-base sm:text-lg font-semibold text-ink-light dark:text-ink-dark group-hover:text-brand-primary dark:group-hover:text-brand-accent transition-colors">
                        {faq.question}
                      </span>
                      <span
                        className={cn(
                          'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-light dark:border-border-dark text-ink-light dark:text-ink-dark transition-transform duration-200',
                          isOpen && 'rotate-45 border-brand-primary text-brand-primary dark:border-brand-accent dark:text-brand-accent',
                        )}
                        aria-hidden="true"
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 text-[15px] leading-[1.72] text-muted-light dark:text-muted-dark max-w-[66ch]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
