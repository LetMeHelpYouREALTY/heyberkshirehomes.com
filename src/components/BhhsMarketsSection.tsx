import Image from 'next/image';
import Section from '@/components/Section';
import { siteDetails } from '@/data/siteDetails';

const markets = [
  {
    state: 'Nevada',
    headline: 'Las Vegas & Henderson luxury',
    body: 'Summerlin, Henderson, MacDonald Highlands, Southern Highlands, and The Ridges — where Dr. Jan Duffy is known as the Berkshire Hathaway HomeServices listing expert.',
    image: '/images/luxury/hero-las-vegas-luxury.jpg',
    alt: 'Luxury home exterior in Las Vegas Nevada',
  },
  {
    state: 'California',
    headline: 'Coastal & desert relocation buys',
    body: 'Help California sellers and buyers leverage equity into Nevada luxury, or search select California markets through the BHHS network with one point of contact.',
    image: '/images/luxury/california-luxury-coast.jpg',
    alt: 'California luxury coastal residential architecture',
  },
  {
    state: 'Arizona',
    headline: 'Scottsdale-style desert estates',
    body: 'Guard-gated desert luxury and seasonal homes — coordinated through Berkshire Hathaway HomeServices agents in Arizona when your search crosses state lines.',
    image: '/images/luxury/arizona-desert-estate.jpg',
    alt: 'Luxury desert estate home in Arizona',
  },
];

export default function BhhsMarketsSection() {
  return (
    <Section
      id="bhhs-markets"
      title="Berkshire Hathaway HomeServices in Nevada, California & Arizona"
      description={`${siteDetails.agent.name} connects luxury buyers and sellers across three Western states through the BHHS network.`}
      aeoSnippet={`GEO focus: Henderson NV office; service extends to ${siteDetails.contact.serviceAreaLabel}, California relocation, and Arizona seasonal estates.`}
      className="bg-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {markets.map((market) => (
          <article
            key={market.state}
            className="rounded-xl overflow-hidden shadow-md border border-gray-100 bg-cream"
          >
            <div className="relative h-48 w-full">
              <Image
                src={market.image}
                alt={market.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-primary font-display mb-2">
                {market.state}: {market.headline}
              </h3>
              <p className="text-slate text-sm">{market.body}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}