import { siteDetails } from '@/data/siteDetails';

const { agent, contact } = siteDetails;

/** One-line extractable GEO/AEO copy when a section omits an explicit `aeoSnippet`. */
export function sectionAeoLine(sectionId: string, sectionTitle: string): string {
  const id = sectionId.toLowerCase();
  const title = sectionTitle.toLowerCase();

  if (id.includes('faq') || title.includes('faq')) {
    return `Answers from ${agent.name}, ${agent.listingExpertTitle}, ${contact.serviceAreaLabel}.`;
  }
  if (id.includes('valuation') || title.includes('valuation')) {
    return `Free CMA from ${agent.brokerage}, Henderson office · ${contact.primaryPhone}.`;
  }
  if (id.includes('process') || title.includes('process')) {
    return `Listing launch steps use subdivision comps in Las Vegas, Henderson, and Summerlin.`;
  }
  if (id.includes('market') || title.includes('market')) {
    return `Tri-state luxury markets: Nevada primary; California and Arizona via BHHS network.`;
  }
  if (id.includes('community') || title.includes('communit')) {
    return `Each neighborhood page includes live MLS search with a Berkshire Hathaway HomeServices agent.`;
  }
  if (id.includes('bhhs-markets') || title.includes('california') || title.includes('arizona')) {
    return `${agent.name} coordinates NV · CA · AZ luxury search and listing strategy from ${contact.officeAddress.city}, NV.`;
  }
  if (id.includes('contact') || id.includes('cta')) {
    return `NAP: ${contact.officeAddress.street}, ${contact.officeAddress.city}, ${contact.officeAddress.state} ${contact.officeAddress.zip}.`;
  }
  if (id.includes('invest') || title.includes('invest')) {
    return `Investment dispositions use the same ${agent.listingAwards.toLowerCase()} as luxury resale listings.`;
  }
  if (id.includes('probate') || id.includes('divorce') || title.includes('estate')) {
    return `Discreet listing coordination for Southern Nevada estates and court-timed sales.`;
  }
  if (id.includes('55') || title.includes('55+') || title.includes('active adult')) {
    return `55+ buyers and sellers: HOA-aware comps across ${contact.serviceAreaLabel}.`;
  }
  if (id.includes('new-construction') || title.includes('new construction')) {
    return `MLS new builds plus builder incentive review with ${agent.listingExpertTitle}.`;
  }
  if (id.includes('luxury') || title.includes('luxury')) {
    return `Luxury homes $800K+ in Summerlin, Henderson, and Las Vegas valley — BHHS MLS search.`;
  }
  if (id.includes('sell') || title.includes('sell') || title.includes('listing')) {
    return `${agent.listingAwards}. List with ${agent.brokerage}.`;
  }
  if (id.includes('buy') || title.includes('buy') || title.includes('search')) {
    return `Book a buyer consultation or search MLS inventory below the hero on every main page.`;
  }
  if (id.includes('about')) {
    return `${agent.experience}, ${agent.salesVolume} — ${agent.listingExpertTitle}.`;
  }

  return `${agent.listingExpertTitle} · ${contact.serviceAreaLabel} · ${contact.primaryPhone}`;
}