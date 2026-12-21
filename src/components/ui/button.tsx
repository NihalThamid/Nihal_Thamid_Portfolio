import * as React from 'react';
import { cn } from '@/src/lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-primary text-white hover:bg-brand-deep dark:bg-brand-primary dark:hover:bg-brand-secondary shadow-sm',
  secondary:
    'bg-surface-light text-ink-light hover:bg-elevated-light dark:bg-elevated-dark dark:text-ink-dark dark:hover:bg-brand-primary/20',
  outline:
    'border border-border-light bg-transparent text-ink-light hover:border-brand-primary hover:text-brand-primary dark:border-border-dark dark:text-ink-dark dark:hover:border-brand-accent dark:hover:text-brand-accent',
  ghost:
    'bg-transparent text-muted-light hover:text-ink-light hover:bg-surface-light dark:text-muted-dark dark:hover:text-ink-dark dark:hover:bg-elevated-dark',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs font-medium rounded-lg gap-1.5',
  md: 'h-11 px-5 text-sm font-medium rounded-lg gap-2',
  lg: 'h-12 px-6 text-sm font-semibold rounded-xl gap-2.5',
  icon: 'h-10 w-10 rounded-lg justify-center',
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ease-out active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const ButtonLink = React.forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <a
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ease-out active:scale-[0.98]',
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        {...props}
      />
    );
  },
);
ButtonLink.displayName = 'ButtonLink';
