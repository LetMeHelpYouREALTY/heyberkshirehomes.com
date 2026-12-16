import { siteDetails } from '@/data/siteDetails';

export function GET() {
  const body = `# ${siteDetails.siteName}

> ${siteDetails.metadata.description}

## Agent
- ${siteDetails.agent.name} — ${siteDetails.agent.listingExpertTitle}
- ${siteDetails.agent.brokerage}
- License: ${siteDetails.agent.license}
- ${siteDetails.agent.listingAwards}

## Contact (NAP)
- Phone: ${siteDetails.contact.primaryPhone}
- Email: ${siteDetails.contact.email}
- Office: ${siteDetails.contact.officeAddress.street}, ${siteDetails.contact.officeAddress.city}, ${siteDetails.contact.officeAddress.state} ${siteDetails.contact.officeAddress.zip}
- Service area: ${siteDetails.contact.serviceAreaLabel}; Nevada, California, and Arizona luxury markets

## Primary pages
- ${siteDetails.siteUrl}/ — Berkshire Hathaway HomeServices luxury homes & listing expert
- ${siteDetails.siteUrl}/sell-your-home — List a luxury home; listing consultation
- ${siteDetails.siteUrl}/luxury-homes — Search $800K+ estates
- ${siteDetails.siteUrl}/communities — Las Vegas & Henderson neighborhoods
- ${siteDetails.siteUrl}/about — ${siteDetails.agent.name} bio & credentials
- ${siteDetails.siteUrl}/contact — Call, email, schedule

## Booking
- Listing consultation: https://calendly.com/drjanduffy/listing-consultation
- Buyer consultation: https://calendly.com/drjanduffy/buyer-consultation-30-min
- Market strategy call: https://calendly.com/drjanduffy/15min

## Search
- Live MLS listings via RealScout office widget on each main page

## SEO / Search Console
- Sitemap: ${siteDetails.siteUrl}/sitemap.xml
- Robots: ${siteDetails.siteUrl}/robots.txt
- Canonical domain: ${siteDetails.siteUrl}

Last updated: ${new Date().toISOString().split('T')[0]}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}