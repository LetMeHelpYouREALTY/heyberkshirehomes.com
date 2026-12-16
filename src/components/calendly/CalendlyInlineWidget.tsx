'use client';

import { buildCalendlyUrl } from '@/lib/calendly-url';
import type { CalendlyEventKey } from '@/data/calendly';

type CalendlyInlineWidgetProps = {
  event: CalendlyEventKey;
  page?: string;
  cta?: string;
  minHeight?: number;
  className?: string;
};

export default function CalendlyInlineWidget({
  event,
  page,
  cta,
  minHeight = 660,
  className = '',
}: CalendlyInlineWidgetProps) {
  const url = buildCalendlyUrl({ event, page, cta, embed: true });

  return (
    <div
      className={`calendly-inline-widget w-full rounded-xl overflow-hidden bg-white shadow-sm ${className}`}
      data-url={url}
      style={{ minWidth: '320px', height: `${minHeight}px` }}
    />
  );
}