/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';
import { MotionConfig } from 'motion/react';
import { useTheme } from '@/src/hooks/useTheme';
import { Navbar } from '@/src/components/Navbar';
import { HeroSection } from '@/src/components/HeroSection';
import { AboutSection } from '@/src/components/AboutSection';
import { ExpertiseSection } from '@/src/components/ExpertiseSection';
import { ProjectsSection } from '@/src/components/ProjectsSection';
import { TechEcosystemSection } from '@/src/components/TechEcosystemSection';
import { ExperienceSection } from '@/src/components/ExperienceSection';
import { ProcessSection, TestimonialsSection } from '@/src/components/ProcessSection';
import { CareerPositioningSection } from '@/src/components/CareerPositioningSection';
import { FaqSection } from '@/src/components/FaqSection';
import { ContactSection } from '@/src/components/ContactSection';
import { Footer } from '@/src/components/Footer';

/**
 * Subtle desktop cursor ambient spotlight (non-blocking, reduced-motion aware).
 */
function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    let rafId = 0;
    let targetX = -400;
    let targetY = -400;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          if (glowRef.current) {
            glowRef.current.style.transform = `translate3d(${targetX - 180}px, ${targetY - 180}px, 0)`;
          }
          rafId = 0;
        });
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 hidden lg:block h-[360px] w-[360px] rounded-full bg-brand-primary/[0.045] dark:bg-brand-accent/[0.065] blur-[90px] transition-opacity duration-300"
      style={{ transform: 'translate3d(-500px, -500px, 0)' }}
    />
  );
}

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-bg-light text-ink-light dark:bg-bg-dark dark:text-ink-dark theme-surface">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <CursorGlow />
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content" className="relative z-10">
          <HeroSection />
          <AboutSection />
          <ExpertiseSection />
          <ProjectsSection />
          <TechEcosystemSection />
          <ExperienceSection />
          <ProcessSection />
          <TestimonialsSection />
          <CareerPositioningSection />
          <FaqSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
