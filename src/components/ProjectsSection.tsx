import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  ExternalLink,
  Maximize2,
  X,
  CheckCircle2,
  Info,
  Globe,
} from 'lucide-react';
import {
  ARCHIVE_PROJECTS,
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectFilter,
  type ProjectItem,
} from '@/src/data/portfolio';
import { Button, ButtonLink } from '@/src/components/ui/button';
import { cn } from '@/src/lib/utils';

interface BrowserFrameProps {
  url: string;
  imageSrc: string;
  alt: string;
  onInspect?: () => void;
  className?: string;
}

function BrowserFrame({ url, imageSrc, alt, onInspect, className }: BrowserFrameProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={cn(
        'group/frame relative overflow-hidden rounded-xl border border-border-light dark:border-border-dark bg-bg-light dark:bg-elevated-dark',
        className,
      )}
    >
      {/* Desktop browser chrome */}
      <div className="flex items-center gap-3 px-3.5 py-2.5 bg-surface-light dark:bg-[#14101A] border-b border-border-light dark:border-border-dark">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-ink-light/15 dark:bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-light/15 dark:bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-light/15 dark:bg-white/15" />
        </div>
        <div className="flex-1 min-w-0 flex items-center gap-1.5 rounded-md bg-bg-light dark:bg-surface-dark border border-border-light dark:border-border-dark px-2.5 py-1 text-[11px] font-mono text-muted-light dark:text-muted-dark truncate">
          <Globe className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
          <span className="truncate">{url}</span>
        </div>
      </div>

      {/* Real screenshot viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-light dark:bg-surface-dark">
        {!imgError ? (
          <img
            src={imageSrc}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/frame:scale-[1.035]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-brand-primary/10 to-surface-light dark:to-surface-dark">
            <Globe className="h-8 w-8 text-brand-primary dark:text-brand-accent mb-2" />
            <p className="font-mono text-xs text-muted-light dark:text-muted-dark">{url}</p>
          </div>
        )}

        {onInspect && (
          <button
            type="button"
            onClick={onInspect}
            aria-label={`Open full-page preview for ${url}`}
            className="absolute inset-0 flex items-end justify-end p-3 bg-gradient-to-t from-bg-dark/55 via-transparent to-transparent opacity-0 group-hover/frame:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-bg-dark/85 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-white">
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Inspect full page
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [fullImgError, setFullImgError] = useState(false);

  useEffect(() => {
    setFullImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg-dark/80 backdrop-blur-md p-4 sm:p-6 lg:p-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[92vh] overflow-hidden rounded-2xl border border-border-light dark:border-border-dark bg-bg-light dark:bg-surface-dark shadow-2xl flex flex-col"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border-light dark:border-border-dark px-5 sm:px-7 py-4 sm:py-5 shrink-0">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-primary dark:text-brand-accent">
                  Project {project.index} · {project.category}
                </p>
                <h3
                  id="case-study-title"
                  className="font-display text-xl sm:text-2xl font-bold text-ink-light dark:text-ink-dark mt-1 truncate"
                >
                  {project.name}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <ButtonLink
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                  className="hidden sm:inline-flex"
                >
                  Live Website
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </ButtonLink>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-light dark:border-border-dark text-ink-light dark:text-ink-dark hover:border-brand-primary cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden flex-1 min-h-0">
              {/* Interactive Scrollable Full-Page Capture */}
              <div className="lg:col-span-7 flex flex-col bg-surface-light dark:bg-bg-dark border-b lg:border-b-0 lg:border-r border-border-light dark:border-border-dark min-h-[360px] lg:min-h-0">
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-border-light dark:border-border-dark bg-bg-light dark:bg-[#14101A] shrink-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <Globe className="h-3.5 w-3.5 text-muted-light dark:text-muted-dark shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs text-muted-light dark:text-muted-dark truncate">
                      {project.displayUrl}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-muted-light dark:text-muted-dark whitespace-nowrap shrink-0">
                    Scroll to inspect full page
                  </span>
                </div>
                <div className="overflow-y-auto flex-1 max-h-[56vh] lg:max-h-none bg-bg-light dark:bg-bg-dark">
                  {!fullImgError ? (
                    <img
                      src={project.fullPageImage}
                      alt={`${project.name} full homepage screenshot`}
                      referrerPolicy="no-referrer"
                      onError={() => setFullImgError(true)}
                      className="w-full h-auto block"
                    />
                  ) : (
                    <div className="p-12 text-center text-sm text-muted-light dark:text-muted-dark">
                      Screenshot unavailable. Visit{' '}
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-brand-primary dark:text-brand-accent"
                      >
                        {project.displayUrl}
                      </a>
                      .
                    </div>
                  )}
                </div>
              </div>

              {/* Case Study Details */}
              <div className="lg:col-span-5 overflow-y-auto p-6 sm:p-7 space-y-6">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-light dark:text-muted-dark mb-2">
                    Overview
                  </h4>
                  <p className="text-[15px] leading-[1.68] text-ink-light/90 dark:text-ink-dark/90">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="rounded-xl border border-border-light dark:border-border-dark bg-surface-light/80 dark:bg-elevated-dark/70 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-ink-light dark:text-ink-dark">
                    {project.contributionVerified ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-brand-primary dark:text-brand-accent shrink-0" aria-hidden="true" />
                        <span>Verified Contribution (from CV)</span>
                      </>
                    ) : (
                      <>
                        <Info className="h-4 w-4 text-muted-light dark:text-muted-dark shrink-0" aria-hidden="true" />
                        <span>Contribution Pending Owner Confirmation</span>
                      </>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                    {project.contribution}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-light dark:text-muted-dark mb-3">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-ink-light/85 dark:text-ink-dark/85">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-primary dark:bg-brand-accent shrink-0" aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-light dark:text-muted-dark mb-2">
                    Visual Direction
                  </h4>
                  <p className="text-sm text-ink-light/85 dark:text-ink-dark/85">
                    {project.visualDirection}
                  </p>
                </div>

                <div className="border-t border-border-light dark:border-border-dark pt-5">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-light dark:text-muted-dark mb-2">
                    Technologies {!project.techVerified && '(Editable)'}
                  </h4>
                  <p className="font-mono text-xs leading-relaxed text-ink-light/80 dark:text-muted-dark">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <ButtonLink
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="md"
                    className="flex-1"
                  >
                    Visit Live Website
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                  <Button variant="outline" size="md" onClick={onClose}>
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.filterTags.includes(activeFilter));
  }, [activeFilter]);

  const showFeaturedSplit = activeFilter === 'All' && filteredProjects.length >= 2;
  const featuredProject = showFeaturedSplit ? filteredProjects[0] : null;
  const gridProjects = showFeaturedSplit ? filteredProjects.slice(1) : filteredProjects;

  return (
    <section
      id="projects"
      className="relative w-full bg-surface-light dark:bg-surface-dark border-t border-b border-border-light dark:border-border-dark py-20 lg:py-28 theme-surface"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section Header + Interactive Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-primary dark:text-brand-accent mb-4">
              Selected Projects
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-light dark:text-ink-dark leading-[1.15]">
              Production Websites & Digital Platforms
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-light dark:text-muted-dark max-w-[58ch]">
              Real homepage captures from live platforms across SaaS, finance, healthcare, museum eCommerce, and B2B manufacturing. Select any project to inspect the full scrollable page.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-bg-light dark:bg-bg-dark border border-border-light dark:border-border-dark"
          >
            {PROJECT_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    'px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200',
                    active
                      ? 'bg-brand-primary text-white shadow-sm'
                      : 'text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark',
                  )}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Project 01 — NEXORA ToolPilot */}
        {featuredProject && (
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 rounded-2xl border border-border-light dark:border-border-dark bg-bg-light dark:bg-elevated-dark/60 p-5 sm:p-7 lg:p-8 theme-surface"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <BrowserFrame
                  url={featuredProject.displayUrl}
                  imageSrc={featuredProject.previewImage}
                  alt={featuredProject.alt}
                  onInspect={() => setSelectedProject(featuredProject)}
                />
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div>
                  <p className="font-mono text-xs text-brand-primary dark:text-brand-accent">
                    Featured Project · {featuredProject.index}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink-light dark:text-ink-dark mt-2">
                    {featuredProject.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-muted-light dark:text-muted-dark">
                    {featuredProject.category}
                  </p>

                  <p className="mt-5 text-[15px] leading-[1.68] text-muted-light dark:text-muted-dark">
                    {featuredProject.shortDescription}
                  </p>

                  <p className="mt-4 text-xs leading-relaxed text-muted-light/90 dark:text-muted-dark/90">
                    <span className="font-semibold text-ink-light dark:text-ink-dark">Role: </span>
                    {featuredProject.contribution}
                  </p>

                  <p className="mt-5 pt-4 border-t border-border-light dark:border-border-dark font-mono text-xs text-ink-light/75 dark:text-muted-dark">
                    {featuredProject.technologies.join(' · ')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => setSelectedProject(featuredProject)}
                  >
                    View Case Study
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <ButtonLink
                    href={featuredProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    size="md"
                  >
                    Live Website
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Supporting Projects Grid (Zero-orphan editorial grid on All: 2+3+3 for 8 cards) */}
        <div
          className={cn(
            'grid grid-cols-1 gap-6',
            showFeaturedSplit && (gridProjects.length === 7 || gridProjects.length === 8)
              ? 'md:grid-cols-2 lg:grid-cols-6'
              : 'md:grid-cols-2 lg:grid-cols-3',
          )}
        >
          {gridProjects.map((project, idx) => {
            const spanClass =
              showFeaturedSplit && gridProjects.length === 8
                ? idx < 2
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2'
                : showFeaturedSplit && gridProjects.length === 7
                  ? idx < 4
                    ? 'lg:col-span-3'
                    : 'lg:col-span-2'
                  : '';

            return (
              <motion.article
                key={project.id}
                layout
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.48,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  'group flex flex-col justify-between rounded-2xl border border-border-light dark:border-border-dark bg-bg-light dark:bg-elevated-dark/60 p-4 sm:p-5 theme-surface transition-transform duration-200 hover:-translate-y-1 hover:border-brand-primary/45 dark:hover:border-brand-accent/40',
                  spanClass,
                )}
              >
                <div>
                  <BrowserFrame
                    url={project.displayUrl}
                    imageSrc={project.previewImage}
                    alt={project.alt}
                    onInspect={() => setSelectedProject(project)}
                  />

                  <div className="mt-5 px-1">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-light dark:text-muted-dark">
                      <span className="truncate">{project.category}</span>
                      <span className="font-mono tabular-nums shrink-0">{project.index}</span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-ink-light dark:text-ink-dark mt-1.5">
                      {project.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-[1.62] text-muted-light dark:text-muted-dark line-clamp-3">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="mt-5 px-1">
                  <p className="font-mono text-[11px] leading-relaxed text-ink-light/70 dark:text-muted-dark truncate border-t border-border-light dark:border-border-dark pt-3.5">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-sm font-medium text-brand-primary dark:text-brand-accent hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Case Study
                    </button>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-ink-light dark:text-ink-dark hover:text-brand-primary dark:hover:text-brand-accent transition-colors whitespace-nowrap"
                    >
                      Live Site
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Additional Delivered Projects (Portfolio & CV Archive) */}
        <div className="mt-16 pt-12 border-t border-border-light dark:border-border-dark">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink-light dark:text-ink-dark">
                Additional Delivered Websites
              </h3>
              <p className="text-sm text-muted-light dark:text-muted-dark mt-1">
                Live eCommerce, Shopify, wellness, and service websites from Nihal Thamid&apos;s portfolio and CV archive.
              </p>
            </div>
          </div>

          <div className="divide-y divide-border-light dark:divide-border-dark border-t border-b border-border-light dark:border-border-dark">
            {ARCHIVE_PROJECTS.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-4 sm:py-5 items-center transition-colors hover:bg-bg-light/70 dark:hover:bg-elevated-dark/40 px-2 -mx-2 rounded-lg"
              >
                <div className="md:col-span-3 font-display text-[15px] font-semibold text-ink-light dark:text-ink-dark group-hover:text-brand-primary dark:group-hover:text-brand-accent transition-colors">
                  {item.name}
                </div>
                <div className="md:col-span-2 text-xs text-muted-light dark:text-muted-dark">
                  {item.category}
                </div>
                <div className="md:col-span-5 text-sm text-muted-light dark:text-muted-dark leading-relaxed">
                  {item.scope}
                </div>
                <div className="md:col-span-2 flex md:justify-end items-center gap-1 font-mono text-xs text-ink-light/80 dark:text-muted-dark group-hover:text-brand-primary dark:group-hover:text-brand-accent">
                  <span className="truncate">{item.displayUrl}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Case Study Modal with Scrollable Full-Page Preview */}
      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
