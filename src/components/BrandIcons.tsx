export interface IconProps {
  className?: string;
}

export function GitHubIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function TechGlyph({ id, className = 'w-5 h-5' }: { id: string; className?: string }) {
  switch (id) {
    case 'wordpress':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2ZM3.443 12c0-1.24.272-2.416.753-3.478l4.149 11.37A8.559 8.559 0 0 1 3.443 12Zm8.557 8.557c-.839 0-1.649-.123-2.416-.348l2.567-7.456 2.63 7.207c.017.041.038.079.061.114-.888.312-1.842.483-2.842.483Zm1.178-12.562c.515-.027.979-.081.979-.081.461-.055.407-.732-.054-.705 0 0-1.387.109-2.281.109-.84 0-2.254-.109-2.254-.109-.461-.027-.515.678-.054.705 0 0 .436.054.897.081l1.333 3.653-1.873 5.616-3.116-9.269c.515-.027.979-.081.979-.081.461-.055.406-.732-.054-.705 0 0-1.387.109-2.281.109-.161 0-.35-.004-.551-.01A8.532 8.532 0 0 1 12 3.443c2.226 0 4.252.851 5.774 2.244-.037-.002-.072-.007-.11-.007-.84 0-1.436.732-1.436 1.518 0 .705.407 1.302.84 2.007.326.57.705 1.302.705 2.36 0 .732-.282 1.582-.651 2.766l-.853 2.851-3.091-9.187Zm5.729 9.043 2.607-7.537c.488-1.22.651-2.196.651-3.064 0-.315-.021-.607-.058-.88a8.532 8.532 0 0 1-1.367 11.481h-.001l-1.832 0Z" />
        </svg>
      );
    case 'woocommerce':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M4 5.5A2.5 2.5 0 0 0 1.5 8v6.5A2.5 2.5 0 0 0 4 17h11.1l3.6 3.2c.4.35 1 .07 1-.46V17h.3a2.5 2.5 0 0 0 2.5-2.5V8A2.5 2.5 0 0 0 20 5.5H4Zm1.9 3.6h1.2l.9 3.5.9-3.5h1.1l.9 3.5.9-3.5h1.2l-1.5 5.1h-1.2l-.9-3.2-.9 3.2H7.4L5.9 9.1Zm9.5.4a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6Zm0 1.2a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z" />
        </svg>
      );
    case 'shopify':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M16.5 6.4c-.1-.05-.2-.05-.3-.05s-.9-.05-.9-.05-.7-.7-.9-.85a.5.5 0 0 0-.25-.1l-.65 16.5 5.3-1.15S16.6 6.5 16.5 6.4ZM13.5 5.2c-.15-.05-.3-.05-.45-.05-.05 0-.1 0-.15.05-.3-.4-.7-.6-1.15-.6-1.25 0-2.05 1.55-2.3 2.35-.5.15-.9.3-.95.3-.3.1-.3.1-.35.35L6 20.4l6.8 1.25L13.5 5.2Zm-1.75.4c.25 0 .45.05.6.2-.5.2-.9.8-1.05 1.65l-.95.3c.2-.85.75-2.15 1.4-2.15Z" />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3zm14.3 5.8H8.6l.2 2.2h8.3l-.6 6.7-4.5 1.3-4.5-1.3-.3-3.4h2.2l.2 1.7 2.4.7 2.4-.7.3-2.9H6.8l-.6-6.5h11.3l-.2 2.2z" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3zm14.3 4.2l-.2 2.2H8.6l.2 2h8.1l-.6 6.4-4.3 1.2-4.3-1.2-.3-3.2h2.2l.1 1.6 2.3.6 2.3-.6.2-2.8H7.2l-.5-6.2h10.6z" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M3 3h18v18H3V3zm10.2 14.3c.35.58.85.99 1.77.99.82 0 1.34-.41 1.34-1.08 0-.75-.52-1.01-1.52-1.45l-.55-.24c-1.59-.68-2.64-1.53-2.64-3.32 0-1.65 1.26-2.91 3.22-2.91 1.4 0 2.41.49 3.13 1.76l-1.71 1.1c-.38-.68-.78-.94-1.42-.94-.65 0-1.06.41-1.06.94 0 .66.41.93 1.35 1.34l.55.24c1.87.8 2.93 1.62 2.93 3.46 0 1.98-1.56 3.07-3.65 3.07-2.05 0-3.37-.97-4.01-2.25l1.76-1.02c.29.51.63.94 1.25.94-.62 0-.62 0-.75-.63zm-5.45.14c.23.41.44.75.95.75.48 0 .79-.19.79-.93V10.1h2.15v7.23c0 2.18-1.28 3.17-3.15 3.17-1.69 0-2.67-.87-3.17-1.93l1.73-1.13z" />
        </svg>
      );
    case 'cloudflare':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M16.5 16.8H5.4a3.4 3.4 0 0 1-.4-6.77A5 5 0 0 1 14.5 9a3.8 3.8 0 0 1 2 7.8Zm3.2-.15h-2.1l-.4-.9a3.8 3.8 0 0 0 2.1-3.4c0-.16-.01-.32-.03-.48a2.7 2.7 0 0 1 2.73 2.7c0 1.15-.93 2.08-2.3 2.08Z" />
        </svg>
      );
    case 'openai':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 6v12M6.8 9l10.4 6M17.2 9l-10.4 6" strokeLinecap="round" />
        </svg>
      );
    case 'api':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
          <path d="M8 9l-3 3 3 3M16 9l3 3-3 3M14 6l-4 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'automation':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="7" r="2.5" />
          <circle cx="18" cy="17" r="2.5" />
          <path d="M8.5 11.2l7-3.4M8.5 12.8l7 3.4" strokeLinecap="round" />
        </svg>
      );
    case 'database':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      );
    case 'speed':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
          <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <path d="M9 12h6M12 9v6" strokeLinecap="round" />
        </svg>
      );
  }
}
