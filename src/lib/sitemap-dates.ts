/** Bump when main marketing content changes (GSC lastmod signal). */
export const SITE_CONTENT_LAST_MODIFIED = new Date('2026-12-16T00:00:00.000Z');

export function sitemapEntryDefaults(): Pick<
  import('next').MetadataRoute.Sitemap[number],
  'lastModified' | 'changeFrequency'
> {
  return {
    lastModified: SITE_CONTENT_LAST_MODIFIED,
    changeFrequency: 'weekly',
  };
}