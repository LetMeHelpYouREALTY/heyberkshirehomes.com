/** Active Calendly event types for HeyBerkshireHomes.com — sync with calendly.com/drjanduffy */
export const calendlyEvents = {
  listingConsultation: {
    slug: 'listing-consultation',
    name: 'Listing Consultation',
    durationMinutes: 30,
    schedulingUrl: 'https://calendly.com/drjanduffy/listing-consultation',
    description:
      'Subdivision-level comps, pricing strategies, and a marketing plan for your luxury listing.',
  },
  buyerConsultation: {
    slug: 'buyer-consultation-30-min',
    name: 'Buyer Consultation',
    durationMinutes: 30,
    schedulingUrl: 'https://calendly.com/drjanduffy/buyer-consultation-30-min',
    description:
      'Target neighborhoods, live inventory, and a clear search plan with a BHHS agent.',
  },
  marketStrategy: {
    slug: '15min',
    name: 'Free Market Strategy Call',
    durationMinutes: 15,
    schedulingUrl: 'https://calendly.com/drjanduffy/15min',
    description:
      'Micro-market data for Nevada, California, or Arizona — buyer, seller, or investor.',
  },
} as const;

export type CalendlyEventKey = keyof typeof calendlyEvents;

export type CalendlyPersona = 'listing' | 'buyer' | 'strategy' | 'all';