import PageHero from '@/components/PageHero';
import HeroRealScoutBand from '@/components/HeroRealScoutBand';
import ListingExpertAwardsStrip from '@/components/ListingExpertAwardsStrip';
import CalendlyBookingSection from '@/components/calendly/CalendlyBookingSection';
import MarketingPageSeoTail from '@/components/MarketingPageSeoTail';
import SchemaMarkup from '@/components/SchemaMarkup';
import CTASection from '@/components/CTASection';
import { siteDetails } from '@/data/siteDetails';
import { metadataForPath, seoEntryForPath } from '@/lib/page-seo-config';
import { buildStandardPageSchemas } from '@/lib/schema';
import { leadAnswerForPath } from '@/data/page-aeo';
import ContactFormClient from './ContactFormClient';

export const metadata = metadataForPath('/contact');

export default function ContactPage() {
  const seo = seoEntryForPath('/contact');
  const breadcrumbs = [
    { name: 'Home', url: siteDetails.siteUrl },
    { name: 'Contact', url: `${siteDetails.siteUrl}/contact` },
  ];

  return (
    <>
      <SchemaMarkup
        schemas={buildStandardPageSchemas({
          path: seo.path,
          pageName: seo.pageName,
          pageDescription: seo.description,
          breadcrumbs,
        })}
      />

      <PageHero
        eyebrow={siteDetails.agent.brokerage}
        title="Contact Dr. Jan Duffy"
        subtitle={`${siteDetails.agent.listingExpertTitle}. Call ${siteDetails.contact.primaryPhone}, email ${siteDetails.contact.email}, or book online.`}
        imageSrc="/images/luxury/luxury-estate-exterior.jpg"
        imageAlt="Luxury home exterior Las Vegas Nevada Berkshire Hathaway HomeServices"
      />
      <ListingExpertAwardsStrip />
      <HeroRealScoutBand widgetId="contact-hero-listings" />

      <ContactFormClient />

      <CalendlyBookingSection persona="all" pagePath="/contact" />

      <CTASection
        title="Schedule a BHHS consultation"
        description={leadAnswerForPath('/contact')}
        secondaryAction={{
          text: 'Listing consultation',
          href: 'https://calendly.com/drjanduffy/listing-consultation',
        }}
      />

      <MarketingPageSeoTail path="/contact" />
    </>
  );
}