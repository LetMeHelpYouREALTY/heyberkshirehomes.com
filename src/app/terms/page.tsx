import Container from '@/components/Container';
import MarketingPageSeoTail from '@/components/MarketingPageSeoTail';
import SchemaMarkup from '@/components/SchemaMarkup';
import { siteDetails } from '@/data/siteDetails';
import { metadataForPath, seoEntryForPath } from '@/lib/page-seo-config';
import { buildStandardPageSchemas } from '@/lib/schema';

export const metadata = metadataForPath('/terms');

export default function TermsPage() {
  const seo = seoEntryForPath('/terms');
  const breadcrumbs = [
    { name: 'Home', url: siteDetails.siteUrl },
    { name: 'Terms', url: `${siteDetails.siteUrl}/terms` },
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

      <section className="py-16">
        <Container>
          <div className="max-w-3xl mx-auto text-slate leading-relaxed">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Terms of Service</h1>
            <p className="text-sm text-gray-500 mb-8">Last updated December 16, 2026</p>
            <p className="mb-4">
              By using HeyBerkshireHomes.com you agree to these terms. The site is run by{' '}
              {siteDetails.agent.name}, REALTOR&reg; with {siteDetails.agent.brokerage} (Nevada
              license {siteDetails.agent.license}).
            </p>
            <h2 className="text-xl font-semibold mt-8 mb-3">Information on this site</h2>
            <p className="mb-4">
              Home listings, prices, market figures and community details come from public and
              third-party sources and change often. They are believed to be reliable but are not
              guaranteed. Please confirm anything important, such as price, size, taxes, HOA fees,
              before you rely on it. Nothing here is legal, tax or financial advice.
            </p>
            <h2 className="text-xl font-semibold mt-8 mb-3">Working together</h2>
            <p className="mb-4">
              Using this site, or contacting us through it, does not by itself make you a client. A
              buyer or seller relationship starts only with a signed agreement.
            </p>
            <h2 className="text-xl font-semibold mt-8 mb-3">Links and content</h2>
            <p className="mb-4">
              This site links to other websites we do not control, and we are not responsible for
              their content. Text, photos and design on this site belong to their owners and may not
              be copied without permission.
            </p>
            <h2 className="text-xl font-semibold mt-8 mb-3">Equal Housing Opportunity</h2>
            <p className="mb-4">
              We follow federal and Nevada fair housing laws and welcome every buyer and seller.
            </p>
            <h2 className="text-xl font-semibold mt-8 mb-3">Questions</h2>
            <p className="mb-4">
              Phone:{' '}
              <a className="underline" href={`tel:${siteDetails.contact.primaryPhone}`}>
                {siteDetails.contact.primaryPhone}
              </a>
              <br />
              Email:{' '}
              <a className="underline" href={`mailto:${siteDetails.contact.email}`}>
                {siteDetails.contact.email}
              </a>
            </p>
          </div>
        </Container>
      </section>

      <MarketingPageSeoTail path="/terms" />
    </>
  );
}