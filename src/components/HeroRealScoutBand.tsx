import Container from '@/components/Container';
import RealScoutWidgetLazy from '@/components/RealScoutWidgetLazy';

type HeroRealScoutBandProps = {
  widgetId: string;
  title?: string;
  description?: string;
  priceMin?: number;
  priceMax?: number;
};

export default function HeroRealScoutBand({
  widgetId,
  title = 'Search Berkshire Hathaway HomeServices Listings',
  description = 'Live MLS inventory across Las Vegas, Henderson, Summerlin, and select Nevada, California, and Arizona markets — updated daily with Dr. Jan Duffy.',
  priceMin,
  priceMax,
}: HeroRealScoutBandProps) {
  return (
    <section
      id="listings-search"
      aria-labelledby="hero-realscout-heading"
      className="bg-white border-b border-gray-200 py-12"
    >
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 id="hero-realscout-heading" className="text-2xl md:text-3xl font-bold text-primary font-display mb-3">
            {title}
          </h2>
          <p className="text-slate">{description}</p>
        </div>
        <RealScoutWidgetLazy
          widgetId={widgetId}
          className="min-h-[560px]"
          priceMin={priceMin}
          priceMax={priceMax}
        />
      </Container>
    </section>
  );
}