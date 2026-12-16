import Link from 'next/link';
import Image from 'next/image';
import { siteDetails } from '@/data/siteDetails';
import Container from './Container';
import CalendlyLink from '@/components/calendly/CalendlyLink';

export default function Hero() {
  return (
    <section className="relative bg-primary text-white py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-las-vegas.jpg"
          alt="Luxury estate and Las Vegas hillside homes at twilight"
          fill
          className="object-cover"
          priority
          quality={82}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/80 to-black/70" />
      </div>

      <Container className="relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-gold-light font-semibold tracking-wide uppercase text-sm mb-4">
            {siteDetails.agent.brokerage}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-display leading-tight">
            {siteDetails.agent.listingExpertTitle} for Nevada, California &amp; Arizona Luxury Homes
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-gray-200">
            List for top dollar with award-winning listing strategy — or search homes with a Berkshire
            Hathaway HomeServices agent in Las Vegas and beyond.
          </p>
          <p className="text-base md:text-lg mb-10 text-gold-light/95">
            {siteDetails.agent.listingAwards}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link
              href="/sell-your-home"
              className="group bg-white text-primary hover:bg-gold hover:text-white rounded-xl p-6 transition-all hover:-translate-y-1 shadow-lg"
            >
              <div className="text-4xl mb-3" aria-hidden>
                ✨
              </div>
              <div className="font-semibold text-lg">List Your Home</div>
            </Link>
            <Link
              href="/luxury-homes"
              className="group bg-white text-primary hover:bg-gold hover:text-white rounded-xl p-6 transition-all hover:-translate-y-1 shadow-lg"
            >
              <div className="text-4xl mb-3" aria-hidden>
                🏛️
              </div>
              <div className="font-semibold text-lg">Luxury Search</div>
            </Link>
            <Link
              href="/communities"
              className="group bg-white text-primary hover:bg-gold hover:text-white rounded-xl p-6 transition-all hover:-translate-y-1 shadow-lg"
            >
              <div className="text-4xl mb-3" aria-hidden>
                🏠
              </div>
              <div className="font-semibold text-lg">Find a Home</div>
            </Link>
            <CalendlyLink
              event="buyerConsultation"
              page="/"
              cta="hero-buyer-card"
              className="group bg-white text-primary hover:bg-gold hover:text-white rounded-xl p-6 transition-all hover:-translate-y-1 shadow-lg block text-center"
            >
              <div className="text-4xl mb-3" aria-hidden>
                📅
              </div>
              <div className="font-semibold text-lg">Buyer consult</div>
            </CalendlyLink>
          </div>

          <p className="text-lg text-gray-200 mt-8">
            Questions?{' '}
            <a
              href={`tel:${siteDetails.contact.primaryPhone}`}
              className="text-gold-light hover:text-gold font-semibold underline"
            >
              Call/Text {siteDetails.contact.primaryPhone}
            </a>
            {' · '}
            <CalendlyLink
              event="listingConsultation"
              page="/"
              cta="hero-listing"
              className="text-gold-light hover:text-gold font-semibold underline"
            >
              Book listing consultation
            </CalendlyLink>
          </p>
        </div>
      </Container>
    </section>
  );
}