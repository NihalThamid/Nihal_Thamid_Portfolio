import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Download, GraduationCap, Award, MapPin, Globe2 } from 'lucide-react';
import { PROFILE } from '@/src/data/portfolio';
import { ButtonLink } from '@/src/components/ui/button';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [workspaceError, setWorkspaceError] = useState(false);

  return (
    <section
      id="about"
      className="relative w-full bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark py-20 lg:py-28 theme-surface"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Optional Workspace Photo OR Verified Credentials Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            {PROFILE.workspaceAsset && !workspaceError ? (
              <div className="rounded-2xl overflow-hidden border border-border-light dark:border-border-dark bg-bg-light dark:bg-elevated-dark aspect-[4/3]">
                <img
                  src={PROFILE.workspaceAsset}
                  alt="Nihal Thamid workspace"
                  referrerPolicy="no-referrer"
                  onError={() => setWorkspaceError(true)}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-light dark:bg-elevated-dark p-7 sm:p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-border-light dark:border-border-dark pb-5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-primary dark:text-brand-accent">
                      Verified Profile
                    </p>
                    <h3 className="font-display text-lg font-semibold text-ink-light dark:text-ink-dark mt-1">
                      {PROFILE.brandName}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-muted-light dark:text-muted-dark">
                    {PROFILE.displayDomain}
                  </span>
                </div>

                <dl className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="h-4 w-4 text-brand-primary dark:text-brand-accent shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-muted-light dark:text-muted-dark">Base Location</dt>
                      <dd className="font-medium text-ink-light dark:text-ink-dark mt-0.5">
                        {PROFILE.location}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <GraduationCap className="h-4 w-4 text-brand-primary dark:text-brand-accent shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-muted-light dark:text-muted-dark">Education</dt>
                      <dd className="font-medium text-ink-light dark:text-ink-dark mt-0.5">
                        {PROFILE.education[0].institution}
                      </dd>
                      <dd className="text-xs text-muted-light dark:text-muted-dark mt-0.5">
                        {PROFILE.education[0].program}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Award className="h-4 w-4 text-brand-primary dark:text-brand-accent shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-muted-light dark:text-muted-dark">Certification</dt>
                      <dd className="font-medium text-ink-light dark:text-ink-dark mt-0.5">
                        {PROFILE.certification.title}
                      </dd>
                      <dd className="text-xs text-muted-light dark:text-muted-dark mt-0.5">
                        {PROFILE.certification.provider} · {PROFILE.certification.detail}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Globe2 className="h-4 w-4 text-brand-primary dark:text-brand-accent shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-muted-light dark:text-muted-dark">Languages</dt>
                      <dd className="font-medium text-ink-light dark:text-ink-dark mt-0.5">
                        {PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            )}
          </motion.div>

          {/* Right Column: Editorial Biography */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-primary dark:text-brand-accent mb-4">
              About Me
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-light dark:text-ink-dark leading-[1.16] max-w-xl">
              More Than a Developer. A Digital Problem Solver.
            </h2>

            <div className="mt-7 space-y-5 text-[15px] sm:text-base leading-[1.72] text-muted-light dark:text-muted-dark max-w-[64ch]">
              <p>
                {PROFILE.intro}
              </p>
              <p>
                With 3+ years of agency and corporate development experience, I work across the full lifecycle of modern web platforms — from custom WordPress development, dynamic content systems, and WooCommerce or Shopify storefronts to clean frontend and backend engineering that holds up under real traffic.
              </p>
              <p>
                Beyond building fast, secure interfaces, I focus on how websites connect to the rest of a business. That means integrating REST APIs, webhooks, and CRMs like HubSpot and GoHighLevel alongside AI-powered workflows and process automation — turning static pages into reliable growth systems while protecting Core Web Vitals, technical SEO, and long-term maintainability.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-border-light dark:border-border-dark pt-7">
              <ButtonLink
                href={PROFILE.cvAsset}
                download={PROFILE.cvDownloadName}
                variant="primary"
                size="md"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download My CV
              </ButtonLink>
              <p className="text-sm font-medium text-ink-light/85 dark:text-ink-dark/85">
                {PROFILE.tagline}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
