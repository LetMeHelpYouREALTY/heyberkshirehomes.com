import { siteDetails } from '@/data/siteDetails';

export interface SchemaMarkup {
  '@context': string;
  '@type': string;
  [key: string]: unknown;
}

function postalAddress() {
  const { officeAddress } = siteDetails.contact;
  return {
    '@type': 'PostalAddress',
    streetAddress: officeAddress.street,
    addressLocality: officeAddress.city,
    addressRegion: officeAddress.state,
    postalCode: officeAddress.zip,
    addressCountry: 'US',
  };
}

export function generateOrganizationSchema(): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    '@id': `${siteDetails.siteUrl}/#organization`,
    name: siteDetails.agent.name,
    jobTitle: siteDetails.agent.listingExpertTitle,
    url: siteDetails.siteUrl,
    logo: `${siteDetails.siteUrl}${siteDetails.siteLogo}`,
    image: `${siteDetails.siteUrl}/images/dr-jan-duffy.png`,
    description: siteDetails.metadata.description,
    address: postalAddress(),
    telephone: siteDetails.contact.primaryPhone,
    email: siteDetails.contact.email.toLowerCase(),
    areaServed: siteDetails.agent.serviceAreas.map((name) => ({
      '@type': 'AdministrativeArea',
      name,
    })),
    sameAs: [
      siteDetails.social.facebook,
      siteDetails.social.instagram,
      siteDetails.social.linkedin,
    ].filter(Boolean),
    memberOf: {
      '@type': 'Organization',
      name: siteDetails.agent.brokerage,
    },
    award: siteDetails.agent.listingAwards,
    knowsAbout: [
      'Luxury real estate listings',
      'Home selling strategy',
      'Berkshire Hathaway HomeServices',
      'Las Vegas luxury homes',
      'Nevada California Arizona relocation',
      '55+ Communities',
      'New Construction',
      'Investment Properties',
    ],
  };
}

export function generateLocalBusinessSchema(): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteDetails.siteUrl}/#localbusiness`,
    name: `${siteDetails.agent.name} — ${siteDetails.agent.brokerage}`,
    image: `${siteDetails.siteUrl}/images/luxury/hero-las-vegas-luxury.jpg`,
    url: siteDetails.siteUrl,
    telephone: siteDetails.contact.primaryPhone,
    priceRange: '$$$$',
    address: postalAddress(),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 35.99775,
      longitude: -115.12316,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
      opens: '09:00',
      closes: '18:00',
    },
    areaServed: siteDetails.agent.serviceAreas,
  };
}

export function generateWebSiteSchema(): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteDetails.siteUrl}/#website`,
    name: siteDetails.siteName,
    url: siteDetails.siteUrl,
    description: siteDetails.metadata.description,
    publisher: { '@id': `${siteDetails.siteUrl}/#organization` },
    inLanguage: siteDetails.locale,
  };
}

export function generateWebPageSchema(input: {
  path: string;
  name: string;
  description: string;
}): SchemaMarkup {
  const pageUrl = `${siteDetails.siteUrl}${input.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    name: input.name,
    description: input.description,
    url: pageUrl,
    isPartOf: { '@id': `${siteDetails.siteUrl}/#website` },
    about: { '@id': `${siteDetails.siteUrl}/#organization` },
    primaryImageOfPage: `${siteDetails.siteUrl}/images/luxury/hero-las-vegas-luxury.jpg`,
  };
}

export type StandardPageSchemaInput = {
  path: string;
  pageName: string;
  pageDescription: string;
  breadcrumbs?: Array<{ name: string; url: string }>;
  faqs?: Array<{ question: string; answer: string }>;
};

/** Full entity + page graph for interior routes (SEO / AEO / local GEO). */
export function buildStandardPageSchemas(input: StandardPageSchemaInput): SchemaMarkup[] {
  const schemas: SchemaMarkup[] = [
    generateWebSiteSchema(),
    generateOrganizationSchema(),
    generateLocalBusinessSchema(),
    generateWebPageSchema({
      path: input.path,
      name: input.pageName,
      description: input.pageDescription,
    }),
  ];

  if (input.breadcrumbs?.length) {
    schemas.push(generateBreadcrumbSchema(input.breadcrumbs));
  }
  if (input.faqs?.length) {
    schemas.push(generateFAQSchema(input.faqs));
  }

  return schemas;
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateRealEstateListingSchema(listing: {
  name: string;
  description: string;
  address: string;
  price: string;
  image?: string;
  url: string;
}): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: listing.name,
    description: listing.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: listing.address,
      addressLocality: 'Las Vegas',
      addressRegion: 'NV',
      addressCountry: 'US',
    },
    offers: {
      '@type': 'Offer',
      price: listing.price,
      priceCurrency: 'USD',
    },
    image: listing.image,
    url: listing.url,
  };
}