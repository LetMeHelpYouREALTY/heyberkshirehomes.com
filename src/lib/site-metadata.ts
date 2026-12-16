import type { Metadata } from 'next';

import { siteDetails } from '@/data/siteDetails';

export const SITE_TITLE = `${siteDetails.agent.listingExpertTitle} | Luxury Real Estate NV · CA · AZ`;

export const SITE_DESCRIPTION =
  'Dr. Jan Duffy is the Berkshire Hathaway HomeServices listing expert for luxury homes in Las Vegas, Nevada, California, and Arizona. Search MLS listings, list for top dollar, or find a home with a BHHS agent.';

export const OG_IMAGE_PATH = '/opengraph-image';
export const TWITTER_IMAGE_PATH = '/twitter-image';

export const OG_IMAGE_ALT = SITE_TITLE;

export const openGraphImages: NonNullable<Metadata['openGraph']>['images'] = [
  {
    url: OG_IMAGE_PATH,
    width: 1200,
    height: 630,
    alt: OG_IMAGE_ALT,
  },
];

export const twitterImages: NonNullable<Metadata['twitter']>['images'] = [
  {
    url: TWITTER_IMAGE_PATH,
    width: 1200,
    height: 630,
    alt: OG_IMAGE_ALT,
  },
];

export function buildOpenGraph(
  overrides?: Partial<NonNullable<Metadata['openGraph']>>,
): NonNullable<Metadata['openGraph']> {
  return {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: siteDetails.siteUrl,
    siteName: siteDetails.siteName,
    type: 'website',
    locale: siteDetails.locale.replace('-', '_'),
    images: openGraphImages,
    ...overrides,
  };
}

export function buildTwitter(
  overrides?: Partial<NonNullable<Metadata['twitter']>>,
): NonNullable<Metadata['twitter']> {
  return {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: twitterImages,
    ...overrides,
  };
}

const googleSiteVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || '';

export const rootSiteMetadata: Metadata = {
  metadataBase: new URL(siteDetails.siteUrl),
  title: {
    default: SITE_TITLE,
    template: `%s | ${siteDetails.siteName}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: siteDetails.siteUrl,
  },
  ...(googleSiteVerification
    ? {
        verification: {
          google: googleSiteVerification,
        },
      }
    : {}),
  keywords: [
    'Berkshire Hathaway HomeServices',
    'BHHS listing expert',
    'luxury homes Las Vegas',
    'Las Vegas real estate',
    'Nevada California Arizona luxury homes',
    'Summerlin luxury homes',
    'Henderson real estate',
    'Dr. Jan Duffy realtor',
    'list home Berkshire Hathaway',
  ],
  authors: [{ name: siteDetails.agent.name }],
  openGraph: buildOpenGraph(),
  twitter: buildTwitter(),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};