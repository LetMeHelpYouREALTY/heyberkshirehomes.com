import { calendlyEvents, type CalendlyEventKey } from '@/data/calendly';
import { siteDetails } from '@/data/siteDetails';

type BuildCalendlyUrlOptions = {
  event: CalendlyEventKey;
  /** Page path without domain, e.g. /sell-your-home */
  page?: string;
  cta?: string;
  embed?: boolean;
};

/** Build Calendly URL with UTM params for FUB / analytics attribution. */
export function buildCalendlyUrl({
  event,
  page,
  cta,
  embed = false,
}: BuildCalendlyUrlOptions): string {
  const base = calendlyEvents[event].schedulingUrl;
  const params = new URLSearchParams({
    utm_source: siteDetails.siteName.replace(/\./g, '-').toLowerCase(),
    utm_medium: embed ? 'embed' : 'link',
    utm_campaign: event,
  });
  if (page) params.set('utm_content', page);
  if (cta) params.set('utm_term', cta);
  return `${base}?${params.toString()}`;
}