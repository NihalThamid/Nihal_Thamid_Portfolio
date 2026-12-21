import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Globe,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '@/src/data/portfolio';
import { Button, ButtonLink } from '@/src/components/ui/button';
import { GitHubIcon, LinkedInIcon } from '@/src/components/BrandIcons';
import { cn } from '@/src/lib/utils';

const PROJECT_TYPES = [
  'WordPress Engineering / Custom Build',
  'Dynamic Architecture (ACF / JetEngine)',
  'eCommerce (WooCommerce / Shopify)',
  'Frontend / Full-Stack Development',
  'AI & Workflow Automation (n8n / Make / Zapier)',
  'CRM / API Integration',
  'Performance & Security Optimization',
  'Full-Time / Contract Opportunity',
];

const BUDGET_RANGES = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $7,500',
  '$7,500 – $15,000',
  '$15,000+',
  'Salary / Retainer (To Discuss)',
];

interface FormState {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'unconfigured'; message: string; mailtoHref: string }
  | { status: 'error'; message: string };

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  company: '',
  projectType: '',
  budget: '',
  description: '',
};

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  const buildMailtoHref = (values: FormState) => {
    const subject = `Project Inquiry: ${values.projectType || 'Web Development'} — ${values.name || 'New Inquiry'}`;
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Company: ${values.company || 'Not specified'}`,
      `Project Type: ${values.projectType}`,
      `Budget Range: ${values.budget}`,
      '',
      'Project Description:',
      values.description,
    ].join('\n');
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.projectType) next.projectType = 'Please select a project type.';
    if (!form.budget) next.budget = 'Please select a budget range.';
    if (form.description.trim().length < 20) {
      next.description = 'Please include at least 20 characters describing your project.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitState({ status: 'submitting' });

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        message?: string;
        error?: string;
        fieldErrors?: Partial<Record<keyof FormState, string>>;
      };

      if (response.ok && data.ok) {
        setSubmitState({
          status: 'success',
          message: data.message || 'Your inquiry has been delivered.',
        });
        setForm(INITIAL_FORM);
        setErrors({});
        return;
      }

      if (data.fieldErrors) {
        setErrors(data.fieldErrors);
      }

      if (response.status === 503 || data.code === 'DELIVERY_NOT_CONFIGURED') {
        setSubmitState({
          status: 'unconfigured',
          message:
            data.error ||
            'Direct form delivery is not connected on this server yet. Use the button below to send your validated inquiry via email.',
          mailtoHref: buildMailtoHref(form),
        });
        return;
      }

      setSubmitState({
        status: 'error',
        message:
          data.error ||
          `Submission could not be completed. Please reach out directly at ${PROFILE.email}.`,
      });
    } catch {
      setSubmitState({
        status: 'error',
        message: `Could not reach the inquiry server. You can email me directly at ${PROFILE.email}.`,
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const inputBase =
    'w-full rounded-xl border bg-bg-light dark:bg-bg-dark px-4 py-3 text-sm text-ink-light dark:text-ink-dark placeholder:text-muted-light/70 dark:placeholder:text-muted-dark/60 transition-colors focus:outline-none focus:border-brand-primary dark:focus:border-brand-accent';

  return (
    <section
      id="contact"
      className="relative w-full bg-bg-light dark:bg-bg-dark py-20 lg:py-28 theme-surface"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column — Direct Contact & Profiles */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-primary dark:text-brand-accent mb-4">
              Contact & Inquiries
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-light dark:text-ink-dark leading-[1.15]">
              Let&apos;s Build Something Exceptional.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-muted-light dark:text-muted-dark max-w-[48ch]">
              Have a project in mind or looking for a development partner? Let&apos;s discuss how modern web technologies and intelligent automation can help your business move forward.
            </p>

            {/* Direct Email Row */}
            <div className="mt-9 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light/80 dark:bg-surface-dark p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-light dark:text-muted-dark">
                  Direct Email
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-display text-sm sm:text-base font-semibold text-ink-light dark:text-ink-dark hover:text-brand-primary dark:hover:text-brand-accent transition-colors truncate block mt-0.5"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-light dark:border-border-dark text-ink-light dark:text-ink-dark hover:border-brand-primary hover:text-brand-primary dark:hover:border-brand-accent dark:hover:text-brand-accent transition-colors shrink-0 cursor-pointer"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-brand-primary dark:text-brand-accent" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Social Profiles List */}
            <div className="mt-8 divide-y divide-border-light dark:divide-border-dark border-t border-b border-border-light dark:border-border-dark">
              <a
                href={PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 text-sm text-ink-light dark:text-ink-dark hover:text-brand-primary dark:hover:text-brand-accent transition-colors group"
              >
                <span className="inline-flex items-center gap-3 font-medium">
                  <GitHubIcon className="h-4 w-4" />
                  GitHub — @NihalThamid
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-60 group-hover:opacity-100" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 text-sm text-ink-light dark:text-ink-dark hover:text-brand-primary dark:hover:text-brand-accent transition-colors group"
              >
                <span className="inline-flex items-center gap-3 font-medium">
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn — in/nihalthamid
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-60 group-hover:opacity-100" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.social.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 text-sm text-ink-light dark:text-ink-dark hover:text-brand-primary dark:hover:text-brand-accent transition-colors group"
              >
                <span className="inline-flex items-center gap-3 font-medium">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  {PROFILE.displayDomain}
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-60 group-hover:opacity-100" aria-hidden="true" />
              </a>

              {PROFILE.social.fiverr ? (
                <a
                  href={PROFILE.social.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-4 text-sm text-ink-light dark:text-ink-dark hover:text-brand-primary dark:hover:text-brand-accent transition-colors group"
                >
                  <span className="font-medium">Fiverr Profile</span>
                  <ArrowUpRight className="h-4 w-4 opacity-60 group-hover:opacity-100" aria-hidden="true" />
                </a>
              ) : (
                <div className="flex items-center justify-between py-4 text-sm text-muted-light dark:text-muted-dark">
                  <span>Fiverr Profile</span>
                  <span className="font-mono text-xs">Link coming soon</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column — Validated Project Inquiry Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light/70 dark:bg-surface-dark p-6 sm:p-8 lg:p-9 space-y-5 theme-surface"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="block text-xs font-medium text-ink-light dark:text-ink-dark mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Alex Morgan"
                    className={cn(
                      inputBase,
                      errors.name
                        ? 'border-red-500 dark:border-red-400'
                        : 'border-border-light dark:border-border-dark',
                    )}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inq-email"
                    className="block text-xs font-medium text-ink-light dark:text-ink-dark mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="alex@company.com"
                    className={cn(
                      inputBase,
                      errors.email
                        ? 'border-red-500 dark:border-red-400'
                        : 'border-border-light dark:border-border-dark',
                    )}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="inq-company"
                    className="block text-xs font-medium text-ink-light dark:text-ink-dark mb-2"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="inq-company"
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                    placeholder="Optional"
                    className={cn(inputBase, 'border-border-light dark:border-border-dark')}
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-budget"
                    className="block text-xs font-medium text-ink-light dark:text-ink-dark mb-2"
                  >
                    Budget Range *
                  </label>
                  <select
                    id="inq-budget"
                    required
                    value={form.budget}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, budget: e.target.value }));
                      if (errors.budget) setErrors((prev) => ({ ...prev, budget: undefined }));
                    }}
                    className={cn(
                      inputBase,
                      errors.budget
                        ? 'border-red-500 dark:border-red-400'
                        : 'border-border-light dark:border-border-dark',
                    )}
                  >
                    <option value="">Select budget range</option>
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                  {errors.budget && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.budget}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq-type"
                  className="block text-xs font-medium text-ink-light dark:text-ink-dark mb-2"
                >
                  Project Type *
                </label>
                <select
                  id="inq-type"
                  required
                  value={form.projectType}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, projectType: e.target.value }));
                    if (errors.projectType) {
                      setErrors((prev) => ({ ...prev, projectType: undefined }));
                    }
                  }}
                  className={cn(
                    inputBase,
                    errors.projectType
                      ? 'border-red-500 dark:border-red-400'
                      : 'border-border-light dark:border-border-dark',
                  )}
                >
                  <option value="">Select project type</option>
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.projectType && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.projectType}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inq-description"
                  className="block text-xs font-medium text-ink-light dark:text-ink-dark mb-2"
                >
                  Project Description *
                </label>
                <textarea
                  id="inq-description"
                  required
                  rows={5}
                  value={form.description}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, description: e.target.value }));
                    if (errors.description) {
                      setErrors((prev) => ({ ...prev, description: undefined }));
                    }
                  }}
                  placeholder="Share your goals, key features, timeline, and any existing website URL."
                  className={cn(
                    inputBase,
                    'resize-y min-h-[120px]',
                    errors.description
                      ? 'border-red-500 dark:border-red-400'
                      : 'border-border-light dark:border-border-dark',
                  )}
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.description}
                  </p>
                )}
              </div>

              {/* Honest Server Status Notices */}
              {submitState.status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-brand-primary/30 bg-brand-primary/10 p-4 text-sm text-ink-light dark:text-ink-dark"
                >
                  <CheckCircle2 className="h-5 w-5 text-brand-primary dark:text-brand-accent shrink-0 mt-0.5" />
                  <p>{submitState.message}</p>
                </div>
              )}

              {submitState.status === 'unconfigured' && (
                <div
                  role="alert"
                  className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 space-y-3 text-sm text-ink-light dark:text-ink-dark"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{submitState.message}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pl-7">
                    <ButtonLink href={submitState.mailtoHref} variant="primary" size="sm">
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Open in Email App
                    </ButtonLink>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="text-xs font-medium text-brand-primary dark:text-brand-accent hover:underline cursor-pointer"
                    >
                      {copied ? 'Email copied' : `Copy ${PROFILE.email}`}
                    </button>
                  </div>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-500/35 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300"
                >
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  <p>{submitState.message}</p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={submitState.status === 'submitting'}
                  className="w-full sm:w-auto"
                >
                  {submitState.status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Project Inquiry
                    </>
                  )}
                </Button>
                <p className="text-xs text-muted-light dark:text-muted-dark">
                  Or email directly at{' '}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="underline hover:text-brand-primary dark:hover:text-brand-accent"
                  >
                    {PROFILE.email}
                  </a>
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
