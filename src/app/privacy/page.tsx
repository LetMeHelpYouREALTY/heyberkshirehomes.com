import Container from '@/components/Container';
import MarketingPageSeoTail from '@/components/MarketingPageSeoTail';
import SchemaMarkup from '@/components/SchemaMarkup';
import { siteDetails } from '@/data/siteDetails';
import { metadataForPath, seoEntryForPath } from '@/lib/page-seo-config';
import { buildStandardPageSchemas } from '@/lib/schema';

export const metadata = metadataForPath('/privacy');

export default function PrivacyPage() {
  const seo = seoEntryForPath('/privacy');
  const breadcrumbs = [
    { name: 'Home', url: siteDetails.siteUrl },
    { name: 'Privacy', url: `${siteDetails.siteUrl}/privacy` },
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
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Privacy Policy</h1>
            <p className="text-sm text-gray-500 mb-8">Last updated December 16, 2026</p>
            <p className="mb-4">
              HeyBerkshireHomes.com is run by {siteDetails.agent.name}, REALTOR&reg; with{' '}
              {siteDetails.agent.brokerage} (Nevada license {siteDetails.agent.license}). This page
              explains what information we collect on this site and how we use it.
            </p>
            <h2 className="text-xl font-semibold mt-8 mb-3">What we collect</h2>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>
                What you give us when you fill in a form, book a time, call, text or email: your
                name, email, phone number, your message and details about a home.
              </li>
              <li>
                Basic visit data from cookies and analytics tools, such as the pages you view, your
                browser type and how you found the site.
              </li>
            </ul>
            <h2 className="text-xl font-semibold mt-8 mb-3">How we use it</h2>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>To answer your questions and send the home information you asked for.</li>
              <li>To set up showings, home value reviews and other appointments.</li>
              <li>To send market updates you can stop at any time.</li>
              <li>To keep this site working well.</li>
            </ul>
            <h2 className="text-xl font-semibold mt-8 mb-3">Who we share it with</h2>
            <p className="mb-4">
              We do not sell, trade or rent your personal information. We share it only with service
              providers that help us run this site and follow up with you, such as our client
              database, home search and home value tools, email and hosting, and with{' '}
              {siteDetails.agent.brokerage} when a real estate transaction requires it. We may also
              share it when the law requires.
            </p>
            <h2 className="text-xl font-semibold mt-8 mb-3">Your choices</h2>
            <p className="mb-4">
              You can ask us to see, correct or delete your information, or to stop contacting you,
              at any time. You can also set your browser to refuse cookies, though some parts of the
              site may not work without them. This site is not meant for anyone under 18.
            </p>
            <h2 className="text-xl font-semibold mt-8 mb-3">Contact us</h2>
            <p className="mb-4">
              {siteDetails.agent.name}, REALTOR&reg;
              <br />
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
            <p className="mb-4">
              Berkshire Hathaway HomeServices also has its own{' '}
              <a
                className="underline"
                href="https://www.bhhs.com/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                privacy policy
              </a>
              .
            </p>
          </div>
        </Container>
      </section>

      <MarketingPageSeoTail path="/privacy" />
    </>
  );
}