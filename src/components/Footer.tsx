import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, Download, Mail } from 'lucide-react';
import { PROFILE } from '@/src/data/portfolio';
import { GitHubIcon, LinkedInIcon } from '@/src/components/BrandIcons';
import { ButtonLink } from '@/src/components/ui/button';

export function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="w-full border-t border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark py-14 lg:py-16 theme-surface">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-border-light dark:border-border-dark">
            <div className="md:col-span-5 space-y-4">
              <a
                href="#top"
                className="font-display text-xl font-bold tracking-tight text-ink-light dark:text-ink-dark"
              >
                {PROFILE.brandName}
              </a>
              <p className="text-sm leading-relaxed text-muted-light dark:text-muted-dark max-w-sm">
                {PROFILE.tagline}
              </p>
              <div className="pt-1">
                <ButtonLink
                  href={PROFILE.cvAsset}
                  download={PROFILE.cvDownloadName}
                  variant="outline"
                  size="sm"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download CV
                </ButtonLink>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-light dark:text-muted-dark">
                Navigation
              </p>
              <ul className="space-y-2.5 text-sm text-ink-light/85 dark:text-ink-dark/85">
                <li>
                  <a href="#about" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#expertise" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">
                    Expertise
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">
                    Selected Projects
                  </a>
                </li>
                <li>
                  <a href="#experience" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">
                    Experience
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-light dark:text-muted-dark">
                Connect
              </p>
              <ul className="space-y-2.5 text-sm text-ink-light/85 dark:text-ink-dark/85">
                <li>
                  <a
                    href={PROFILE.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-brand-primary dark:hover:text-brand-accent transition-colors"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    github.com/NihalThamid
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-brand-primary dark:hover:text-brand-accent transition-colors"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    linkedin.com/in/nihalthamid
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 hover:text-brand-primary dark:hover:text-brand-accent transition-colors"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {PROFILE.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-light dark:text-muted-dark">
            <p>© {new Date().getFullYear()} {PROFILE.brandName}. All rights reserved.</p>
            <p className="font-mono">
              {PROFILE.displayDomain} · {PROFILE.location}
            </p>
          </div>
        </div>
      </footer>

      {/* Back to top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-30 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-light dark:border-brand-accent/25 bg-bg-light/90 dark:bg-elevated-dark/90 backdrop-blur-md text-ink-light dark:text-ink-dark shadow-lg hover:border-brand-primary hover:text-brand-primary dark:hover:border-brand-accent dark:hover:text-brand-accent transition-colors cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
