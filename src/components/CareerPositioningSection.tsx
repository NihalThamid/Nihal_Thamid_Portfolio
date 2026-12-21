import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Download, Check } from 'lucide-react';
import { PROFILE } from '@/src/data/portfolio';
import { ButtonLink } from '@/src/components/ui/button';
import { GitHubIcon, LinkedInIcon } from '@/src/components/BrandIcons';

const RECRUITER_PILLARS = [
  'Professional WordPress development & custom theme engineering',
  'Full-stack web development across HTML, CSS, JavaScript & PHP',
  'WooCommerce & Shopify eCommerce architecture',
  'REST API, CRM (HubSpot / GoHighLevel) & webhook integrations',
  'AI-powered workflows & business automation (n8n, Make, Zapier)',
  'International client project experience & remote collaboration',
];

export function CareerPositioningSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="career"
      className="relative w-full overflow-hidden bg-surface-light dark:bg-surface-dark border-t border-b border-border-light dark:border-border-dark py-20 lg:py-28 theme-surface"
    >
      <div
        className="pointer-events-none absolute -right-28 top-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-brand-primary/12 dark:bg-brand-primary/18 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-border-light dark:border-border-dark bg-bg-light dark:bg-elevated-dark/80 p-8 sm:p-12 lg:p-14 theme-surface"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-primary dark:text-brand-accent mb-4">
                International Opportunities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-light dark:text-ink-dark leading-[1.14]">
                Technology, Creativity, and Engineering — Working Together.
              </h2>
              <p className="mt-5 text-[15px] sm:text-base leading-[1.7] text-muted-light dark:text-muted-dark max-w-[58ch]">
                Whether collaborating with an international product team, a digital agency, or a growing business directly, I bring clear communication, production-grade code, and end-to-end ownership to every build.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ButtonLink
                  href={PROFILE.cvAsset}
                  download={PROFILE.cvDownloadName}
                  variant="primary"
                  size="lg"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download My CV
                </ButtonLink>
                <ButtonLink
                  href={PROFILE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="lg"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  size="lg"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-border-light dark:border-border-dark pt-8 lg:pt-0 lg:pl-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-light dark:text-muted-dark mb-5">
                Core Capabilities
              </p>
              <ul className="space-y-3.5">
                {RECRUITER_PILLARS.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-light/90 dark:text-ink-dark/90"
                  >
                    <Check
                      className="h-4 w-4 text-brand-primary dark:text-brand-accent shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
