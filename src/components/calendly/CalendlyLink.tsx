import type { ReactNode } from 'react';
import { buildCalendlyUrl } from '@/lib/calendly-url';
import type { CalendlyEventKey } from '@/data/calendly';

type CalendlyLinkProps = {
  event: CalendlyEventKey;
  page?: string;
  cta?: string;
  className?: string;
  children: ReactNode;
};

export default function CalendlyLink({
  event,
  page,
  cta,
  className = '',
  children,
}: CalendlyLinkProps) {
  const href = buildCalendlyUrl({ event, page, cta });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}