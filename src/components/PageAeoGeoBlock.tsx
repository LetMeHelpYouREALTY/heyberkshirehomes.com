import Container from '@/components/Container';
import { siteDetails } from '@/data/siteDetails';

type PageAeoGeoBlockProps = {
  /** Direct answer for AI extractors and scanners — one paragraph, factual. */
  leadAnswer: string;
  /** Optional H2; defaults to "Service area & contact" */
  heading?: string;
};

/**
 * Visible AEO/GEO block: lead answer + NAP + tri-state markets.
 * Pair with matching FAQPage or WebPage schema on the same page.
 */
export default function PageAeoGeoBlock({
  leadAnswer,
  heading = 'Service area & contact',
}: PageAeoGeoBlockProps) {
  const { officeAddress, serviceAreaLabel, primaryPhone, email, gbpMapsUrl } =
    siteDetails.contact;

  return (
    <section
      aria-labelledby="page-aeo-geo-heading"
      className="bg-charcoal text-white py-10 border-t border-white/10"
    >
      <Container>
        <h2 id="page-aeo-geo-heading" className="text-2xl font-bold font-display mb-4">
          {heading}
        </h2>
        <p className="text-gray-200 mb-6 max-w-3xl leading-relaxed">{leadAnswer}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h3 className="font-semibold text-gold-light mb-2">Markets</h3>
            <p className="text-gray-300">
              {serviceAreaLabel}. Berkshire Hathaway HomeServices luxury search and listing
              services in Nevada, California, and Arizona through {siteDetails.agent.name}.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gold-light mb-2">Office &amp; NAP</h3>
            <p className="text-gray-300">
              {siteDetails.agent.name}, {siteDetails.agent.brokerage}
              <br />
              {officeAddress.street}
              <br />
              {officeAddress.city}, {officeAddress.state} {officeAddress.zip}
              <br />
              <a className="underline text-gold-light hover:text-gold" href={`tel:${primaryPhone}`}>
                {primaryPhone}
              </a>
              {' · '}
              <a className="underline text-gold-light hover:text-gold" href={`mailto:${email}`}>
                {email}
              </a>
              <br />
              <a
                className="underline text-gold-light hover:text-gold mt-1 inline-block"
                href={gbpMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Directions (Google Maps)
              </a>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}