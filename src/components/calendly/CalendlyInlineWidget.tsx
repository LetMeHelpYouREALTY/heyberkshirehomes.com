'use client';

import { useEffect, useRef } from 'react';
import { buildCalendlyUrl } from '@/lib/calendly-url';
import type { CalendlyEventKey } from '@/data/calendly';

type CalendlyInlineWidgetProps = {
  event: CalendlyEventKey;
  page?: string;
  cta?: string;
  minHeight?: number;
  className?: string;
};

type CalendlyGlobal = {
  initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void;
};

declare global {
  interface Window {
    Calendly?: CalendlyGlobal;
  }
}

function waitForCalendly(signal: AbortSignal): Promise<CalendlyGlobal> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    if (window.Calendly) {
      resolve(window.Calendly);
      return;
    }

    const intervalId = window.setInterval(() => {
      if (signal.aborted) {
        window.clearInterval(intervalId);
        reject(new DOMException('Aborted', 'AbortError'));
        return;
      }
      if (window.Calendly) {
        window.clearInterval(intervalId);
        resolve(window.Calendly);
      }
    }, 100);
  });
}

export default function CalendlyInlineWidget({
  event,
  page,
  cta,
  minHeight = 660,
  className = '',
}: CalendlyInlineWidgetProps) {
  const parentRef = useRef<HTMLDivElement>(null);
  const url = buildCalendlyUrl({ event, page, cta, embed: true });

  useEffect(() => {
    const parentElement = parentRef.current;
    if (!parentElement) {
      return undefined;
    }

    const controller = new AbortController();

    void waitForCalendly(controller.signal).then((calendly) => {
      if (controller.signal.aborted || !parentRef.current) {
        return;
      }
      parentRef.current.replaceChildren();
      calendly.initInlineWidget({ url, parentElement: parentRef.current });
    });

    return () => {
      controller.abort();
    };
  }, [url]);

  return (
    <div
      ref={parentRef}
      className={`calendly-inline-widget w-full rounded-xl overflow-hidden bg-white shadow-sm ${className}`}
      style={{ minWidth: '320px', height: `${minHeight}px` }}
    />
  );
}