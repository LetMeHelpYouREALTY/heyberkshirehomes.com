import Section from '@/components/Section';
import LazyOnVisible from '@/components/LazyOnVisible';
import CalendlyInlineWidget from '@/components/calendly/CalendlyInlineWidget';
import CalendlyLink from '@/components/calendly/CalendlyLink';
import { calendlyEvents, type CalendlyPersona, type CalendlyEventKey } from '@/data/calendly';

type CalendlyBookingSectionProps = {
  persona: CalendlyPersona;
  pagePath: string;
  title?: string;
  description?: string;
};

function eventsForPersona(persona: CalendlyPersona): CalendlyEventKey[] {
  switch (persona) {
    case 'listing':
      return ['listingConsultation'];
    case 'buyer':
      return ['buyerConsultation'];
    case 'strategy':
      return ['marketStrategy'];
    case 'all':
      return ['listingConsultation', 'buyerConsultation', 'marketStrategy'];
    default: {
      const _exhaustive: never = persona;
      return _exhaustive;
    }
  }
}

function defaultCopy(persona: CalendlyPersona): { title: string; description: string } {
  switch (persona) {
    case 'listing':
      return {
        title: 'Schedule Your Listing Consultation with Dr. Jan Duffy',
        description:
          'Dr. Jan Duffy is the Berkshire Hathaway HomeServices listing expert for luxury homes in Nevada, California, and Arizona. Pick a time for comps, pricing, and your launch plan.',
      };
    case 'buyer':
      return {
        title: 'Schedule Your Buyer Consultation',
        description:
          'Find a home with a Berkshire Hathaway HomeServices agent — tailored search for Las Vegas and select California and Arizona markets.',
      };
    case 'strategy':
      return {
        title: 'Book a Free 15-Minute Market Strategy Call',
        description:
          'Micro-market data for your zip or neighborhood — buying, selling, or investing.',
      };
    case 'all':
      return {
        title: 'Meet Dr. Jan Duffy — BHHS Listing Expert & Buyer Advisor',
        description:
          'Listing consultation, buyer search planning, or a quick market read — choose the appointment that fits your goal.',
      };
    default: {
      const _exhaustive: never = persona;
      return _exhaustive;
    }
  }
}

export default function CalendlyBookingSection({
  persona,
  pagePath,
  title,
  description,
}: CalendlyBookingSectionProps) {
  const events = eventsForPersona(persona);
  const defaults = defaultCopy(persona);
  const sectionTitle = title ?? defaults.title;
  const sectionDescription = description ?? defaults.description;

  if (events.length === 1) {
    const key = events[0];
    return (
      <Section
        id="schedule"
        title={sectionTitle}
        description={sectionDescription}
        className="bg-cream"
      >
        <LazyOnVisible minHeight="660px">
          <CalendlyInlineWidget event={key} page={pagePath} cta="inline" />
        </LazyOnVisible>
        <p className="text-center text-sm text-slate mt-4">
          Prefer a quick link?{' '}
          <CalendlyLink
            event={key}
            page={pagePath}
            cta="text-link"
            className="text-primary font-semibold underline"
          >
            Open {calendlyEvents[key].name} in a new tab
          </CalendlyLink>
        </p>
      </Section>
    );
  }

  return (
    <Section
      id="schedule"
      title={sectionTitle}
      description={sectionDescription}
      className="bg-cream"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {events.map((key) => {
          const event = calendlyEvents[key];
          return (
            <article
              key={key}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-bold text-primary font-display">
                  {event.name}
                </h3>
                <p className="text-sm text-slate mt-2">{event.description}</p>
                <p className="text-xs text-slate mt-2">{event.durationMinutes} minutes</p>
              </div>
              <LazyOnVisible minHeight="520px" className="px-2 pb-4">
                <CalendlyInlineWidget
                  event={key}
                  page={pagePath}
                  cta={`card-${key}`}
                  minHeight={520}
                />
              </LazyOnVisible>
            </article>
          );
        })}
      </div>
    </Section>
  );
}