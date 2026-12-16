import type { Metadata } from 'next';

import { siteDetails } from '@/data/siteDetails';
import { buildOpenGraph, buildTwitter } from '@/lib/site-metadata';

type PageMetadataInput = {
  /** Short tab title (template adds site name). */
  title: string;
  description: string;
  /** App path starting with `/`, e.g. `/luxury-homes` */
  path: string;
};

/** Per-page SEO metadata with canonical, Open Graph, and Twitter cards. */
export function buildPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const canonical = `${siteDetails.siteUrl}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: buildOpenGraph({
      title,
      description,
      url: canonical,
    }),
    twitter: buildTwitter({
      title,
      description,
    }),
  };
}