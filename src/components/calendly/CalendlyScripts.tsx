'use client';

import Script from 'next/script';

/**
 * Loads Calendly widget JS once per page view (lazy).
 * Inline widgets use class `calendly-inline-widget` + data-url.
 */
export default function CalendlyScripts() {
  return (
    <Script
      src="https://assets.calendly.com/assets/external/widget.js"
      strategy="lazyOnload"
    />
  );
}