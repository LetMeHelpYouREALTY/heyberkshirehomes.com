/**
 * Internal link / backlink hub strategy: keyword-rich anchors between
 * high-intent pages (link equity + topical authority). Each route gets
 * 4–6 contextual links; footers duplicate hub URLs sitewide.
 */
export type InternalLinkItem = {
  href: string;
  anchor: string;
  blurb: string;
};

export const sitewideLinkHubs: InternalLinkItem[] = [
  {
    href: '/sell-your-home',
    anchor: 'List a luxury home with a BHHS listing expert',
    blurb: 'Seller guide, CMA, and listing consultation for Nevada, California, and Arizona.',
  },
  {
    href: '/luxury-homes',
    anchor: 'Luxury homes for sale in Las Vegas and Summerlin',
    blurb: 'MLS search for $800K+ estates with Berkshire Hathaway HomeServices.',
  },
  {
    href: '/communities',
    anchor: 'Las Vegas and Henderson communities',
    blurb: 'Neighborhood hub with live MLS search on every community page.',
  },
  {
    href: '/55-plus-living',
    anchor: '55+ active adult communities in Las Vegas',
    blurb: 'Sun City Summerlin, Del Webb, and HOA-aware buyer/seller guidance.',
  },
  {
    href: '/about',
    anchor: 'About Dr. Jan Duffy, BHHS listing expert',
    blurb: 'Credentials, awards, and tri-state luxury market experience.',
  },
  {
    href: '/contact',
    anchor: 'Contact Dr. Jan Duffy — book a consultation',
    blurb: 'Call, email, or schedule listing, buyer, or market strategy online.',
  },
];

/** Per-path related links (exclude self). Keys are canonical app paths. */
export const relatedLinksByPath: Record<string, InternalLinkItem[]> = {
  '/': [
    sitewideLinkHubs[0],
    sitewideLinkHubs[1],
    sitewideLinkHubs[2],
    sitewideLinkHubs[4],
  ],
  '/sell-your-home': [
    sitewideLinkHubs[1],
    sitewideLinkHubs[2],
    { href: '/investors', anchor: 'Sell investment property in Las Vegas', blurb: 'Disposition and rental portfolio strategy.' },
    sitewideLinkHubs[5],
  ],
  '/luxury-homes': [
    sitewideLinkHubs[0],
    sitewideLinkHubs[2],
    { href: '/new-construction', anchor: 'New construction luxury homes', blurb: 'Builder incentives and resale comps.' },
    sitewideLinkHubs[4],
  ],
  '/communities': [
    sitewideLinkHubs[1],
    sitewideLinkHubs[3],
    sitewideLinkHubs[0],
    sitewideLinkHubs[5],
  ],
  '/about': [
    sitewideLinkHubs[0],
    sitewideLinkHubs[1],
    sitewideLinkHubs[2],
    sitewideLinkHubs[5],
  ],
  '/contact': [
    sitewideLinkHubs[0],
    sitewideLinkHubs[1],
    { href: '/investors', anchor: 'Luxury real estate investors', blurb: 'Tri-state search and exit listing strategy.' },
    sitewideLinkHubs[4],
  ],
  '/investors': [
    sitewideLinkHubs[0],
    sitewideLinkHubs[1],
    sitewideLinkHubs[2],
    { href: '/probate-real-estate', anchor: 'Probate and estate home sales', blurb: 'Patient listing for heirs and trustees.' },
  ],
  '/55-plus-living': [
    sitewideLinkHubs[2],
    sitewideLinkHubs[0],
    sitewideLinkHubs[1],
    sitewideLinkHubs[5],
  ],
  '/new-construction': [
    sitewideLinkHubs[1],
    sitewideLinkHubs[2],
    sitewideLinkHubs[0],
    sitewideLinkHubs[5],
  ],
  '/divorce-real-estate': [
    sitewideLinkHubs[0],
    { href: '/probate-real-estate', anchor: 'Probate real estate in Southern Nevada', blurb: 'Estate timing and court-aligned marketing.' },
    sitewideLinkHubs[5],
    sitewideLinkHubs[4],
  ],
  '/probate-real-estate': [
    sitewideLinkHubs[0],
    { href: '/divorce-real-estate', anchor: 'Divorce home sales in Las Vegas', blurb: 'Neutral, discreet listing coordination.' },
    sitewideLinkHubs[5],
    sitewideLinkHubs[4],
  ],
  '/privacy': [sitewideLinkHubs[4], sitewideLinkHubs[5]],
  '/terms': [sitewideLinkHubs[4], sitewideLinkHubs[5]],
  '/listings/9528-rainfall-avenue': [
    sitewideLinkHubs[1],
    sitewideLinkHubs[0],
    sitewideLinkHubs[2],
    sitewideLinkHubs[5],
  ],
};

export function relatedLinksForPath(path: string): InternalLinkItem[] {
  const exact = relatedLinksByPath[path];
  if (exact) {
    return exact.filter((link) => link.href !== path);
  }
  if (path.startsWith('/communities/')) {
    return [
      sitewideLinkHubs[2],
      sitewideLinkHubs[1],
      sitewideLinkHubs[0],
      sitewideLinkHubs[5],
    ];
  }
  return sitewideLinkHubs.filter((link) => link.href !== path).slice(0, 4);
}

/** Citation-friendly one-liner for external backlink outreach (press, partners). */
export const linkableAssetPitch =
  'HeyBerkshireHomes.com publishes tri-state Berkshire Hathaway HomeServices luxury guides with live MLS search, /llms.txt for AI citation, and Henderson office NAP matching Google Business Profile.';