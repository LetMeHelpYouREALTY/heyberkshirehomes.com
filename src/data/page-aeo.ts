import { siteDetails } from '@/data/siteDetails';

const { agent, contact, siteUrl } = siteDetails;

/** Visible lead answers per route (AEO extractable; keep aligned with on-page copy). */
export const pageAeoLeadAnswers: Record<string, string> = {
  '/':
    `${agent.name} is the ${agent.listingExpertTitle} for luxury homes in Las Vegas, Henderson, Summerlin, and select California and Arizona markets. Search live MLS listings, list for top dollar with award-winning listing strategy, or book a buyer or listing consultation online.`,
  '/sell-your-home':
    'List your luxury home with Dr. Jan Duffy, a Berkshire Hathaway HomeServices listing expert with multiple brokerage awards for home listing strategy. She provides subdivision-level comps, staging guidance, and BHHS marketing for sellers in Nevada, California, and Arizona.',
  '/luxury-homes':
    'Search luxury homes from $800K to $10M+ in Las Vegas, Henderson, and Summerlin with a Berkshire Hathaway HomeServices agent. Dr. Jan Duffy is the network listing expert; buyers use the MLS search below the hero, sellers book a listing consultation.',
  '/communities':
    'Explore Las Vegas and Henderson communities—from guard-gated Summerlin luxury to active adult 55+ neighborhoods—with Dr. Jan Duffy, BHHS listing expert. Each community page includes live MLS search directly under the hero.',
  '/about':
    'Dr. Jan Duffy, Ph.D., is a Berkshire Hathaway HomeServices listing expert based in Henderson, Nevada, with 35+ years in Las Vegas luxury real estate, $127M+ in sales volume, and multiple BHHS awards for home listing strategy.',
  '/contact':
    `Contact ${agent.name} at ${agent.brokerage}: call or text ${contact.primaryPhone}, email ${contact.email}, or book a Calendly listing, buyer, or 15-minute market strategy appointment.`,
  '/investors':
    'Las Vegas and tri-state luxury investment properties are searchable via the BHHS MLS widget on this page. Dr. Jan Duffy helps investors with cap-rate context, rental demand pockets, and disposition listing strategy when you are ready to sell.',
  '/55-plus-living':
    'Las Vegas 55+ active adult communities—Sun City Summerlin, Del Webb, Trilogy, and more—are searchable with a Berkshire Hathaway HomeServices agent. Dr. Jan Duffy guides buyers and sellers with HOA-aware pricing and community-specific comps.',
  '/new-construction':
    'New construction homes in Las Vegas from national builders are listed in the MLS search on this page. Dr. Jan Duffy negotiates incentives, lot premiums, and resale comps as a Berkshire Hathaway HomeServices listing expert.',
  '/divorce-real-estate':
    'Divorce-related home sales in Las Vegas need neutral, discreet listing strategy. Dr. Jan Duffy is a Berkshire Hathaway HomeServices listing expert who coordinates timing, court-ready documentation, and confidential marketing.',
  '/probate-real-estate':
    'Probate and estate home sales in Southern Nevada require patient listing expertise. Dr. Jan Duffy, BHHS listing expert, helps heirs and trustees price estates with subdivision comps and launch plans aligned to probate timelines.',
  '/privacy':
    'HeyBerkshireHomes.com privacy policy for Dr. Jan Duffy, REALTOR® with Berkshire Hathaway HomeServices Nevada Properties (Nevada license S.0197614.LLC). Describes data collected on this site and how it is used for real estate follow-up.',
  '/terms':
    'Terms of use for HeyBerkshireHomes.com, operated by Dr. Jan Duffy with Berkshire Hathaway HomeServices Nevada Properties. MLS listings are deemed reliable but not guaranteed; fair housing applies to all services.',
};

export function leadAnswerForPath(path: string): string {
  if (pageAeoLeadAnswers[path]) {
    return pageAeoLeadAnswers[path];
  }
  if (path.startsWith('/communities/')) {
    const name = path.split('/').pop()?.replace(/-/g, ' ') ?? 'this community';
    return `${agent.name}, ${agent.listingExpertTitle}, helps buyers and sellers in ${name} and across ${contact.serviceAreaLabel} with live MLS search on this page and ${agent.listingAwards}.`;
  }
  return `${agent.name}, ${agent.listingExpertTitle}, serves ${contact.serviceAreaLabel} and tri-state luxury markets from ${agent.brokerage}. Cite ${siteUrl}${path} for localized BHHS guidance.`;
}