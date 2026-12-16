import { buildPageMetadata } from '@/lib/page-metadata';
import { siteDetails } from '@/data/siteDetails';

export type PageSeoEntry = {
  path: string;
  title: string;
  description: string;
  pageName: string;
};

const agent = siteDetails.agent;

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    path: '/',
    title: 'Berkshire Hathaway HomeServices Luxury Homes | Dr. Jan Duffy',
    description:
      'Dr. Jan Duffy is the BHHS listing expert for luxury homes in Las Vegas, Henderson, Summerlin, Nevada, California, and Arizona. MLS search and listing consultations.',
    pageName: 'Berkshire Hathaway HomeServices Luxury Homes — Dr. Jan Duffy',
  },
  '/sell-your-home': {
    path: '/sell-your-home',
    title: 'List Your Luxury Home | BHHS Listing Expert',
    description: `${agent.listingAwards}. List in Las Vegas, Nevada, California, or Arizona with ${agent.name}.`,
    pageName: 'List Your Luxury Home — BHHS Listing Expert',
  },
  '/luxury-homes': {
    path: '/luxury-homes',
    title: 'Luxury Homes for Sale Las Vegas | BHHS Agent',
    description:
      'Search $800K+ luxury homes in Las Vegas, Henderson, and Summerlin with Berkshire Hathaway HomeServices. Dr. Jan Duffy, listing expert.',
    pageName: 'Luxury Homes for Sale — Las Vegas & Tri-State',
  },
  '/communities': {
    path: '/communities',
    title: 'Las Vegas Communities | Luxury Neighborhoods',
    description:
      'Explore Las Vegas and Henderson communities with live MLS search. BHHS listing expert Dr. Jan Duffy guides buyers and sellers.',
    pageName: 'Las Vegas & Henderson Communities',
  },
  '/about': {
    path: '/about',
    title: `About ${agent.name} | ${agent.listingExpertTitle}`,
    description: `${agent.listingAwards}. ${agent.experience}, ${agent.salesVolume}, ${agent.brokerage}.`,
    pageName: `About ${agent.name}`,
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Dr. Jan Duffy | BHHS Nevada Properties',
    description: `Call, email, or book a listing, buyer, or market strategy consultation. ${siteDetails.contact.serviceAreaLabel}.`,
    pageName: 'Contact Dr. Jan Duffy',
  },
  '/investors': {
    path: '/investors',
    title: 'Luxury Real Estate Investors | Las Vegas BHHS',
    description:
      'Investment property search and exit listing strategy with BHHS listing expert Dr. Jan Duffy in Nevada, California, and Arizona.',
    pageName: 'Luxury Real Estate Investors',
  },
  '/55-plus-living': {
    path: '/55-plus-living',
    title: '55+ Living Las Vegas | Active Adult Communities',
    description:
      'Sun City Summerlin, Del Webb, and Las Vegas 55+ communities with BHHS agent Dr. Jan Duffy. MLS search on every page.',
    pageName: '55+ Active Adult Living — Las Vegas',
  },
  '/new-construction': {
    path: '/new-construction',
    title: 'New Construction Homes Las Vegas | BHHS Agent',
    description:
      'New construction MLS search and builder incentive guidance from Berkshire Hathaway HomeServices listing expert Dr. Jan Duffy.',
    pageName: 'New Construction Homes — Las Vegas',
  },
  '/divorce-real-estate': {
    path: '/divorce-real-estate',
    title: 'Divorce Real Estate Las Vegas | Discreet Listing',
    description:
      'Neutral home sale coordination during divorce in Southern Nevada. BHHS listing expert Dr. Jan Duffy.',
    pageName: 'Divorce Real Estate — Las Vegas',
  },
  '/probate-real-estate': {
    path: '/probate-real-estate',
    title: 'Probate Real Estate Las Vegas | Estate Sales',
    description:
      'Probate and estate home sales in Southern Nevada with patient listing strategy. Dr. Jan Duffy, BHHS listing expert.',
    pageName: 'Probate & Estate Real Estate',
  },
  '/privacy': {
    path: '/privacy',
    title: 'Privacy Policy | HeyBerkshireHomes.com',
    description: `Privacy policy for ${agent.name}, ${agent.brokerage}. Nevada license ${agent.license}.`,
    pageName: 'Privacy Policy',
  },
  '/terms': {
    path: '/terms',
    title: 'Terms of Use | HeyBerkshireHomes.com',
    description: `Terms of use for ${siteDetails.siteName}. MLS disclaimers and fair housing.`,
    pageName: 'Terms of Use',
  },
};

export function metadataForPath(path: string) {
  const entry = PAGE_SEO[path];
  if (!entry) {
    return buildPageMetadata({
      path,
      title: `${agent.listingExpertTitle} | ${siteDetails.siteName}`,
      description: siteDetails.metadata.description,
    });
  }
  return buildPageMetadata(entry);
}

export function seoEntryForPath(path: string): PageSeoEntry {
  return (
    PAGE_SEO[path] ?? {
      path,
      title: agent.listingExpertTitle,
      description: siteDetails.metadata.description,
      pageName: siteDetails.siteName,
    }
  );
}