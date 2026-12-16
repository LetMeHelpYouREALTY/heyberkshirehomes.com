const callActionTrackingPhone =
  process.env.NEXT_PUBLIC_CALLACTION_TRACKING_PHONE?.trim() || '';

export const siteDetails = {
  siteName: 'HeyBerkshireHomes.com',
  siteUrl: 'https://www.heyberkshirehomes.com',
  metadata: {
    title:
      'Berkshire Hathaway HomeServices Luxury Homes | Dr. Jan Duffy Listing Expert',
    description:
      'Dr. Jan Duffy — Berkshire Hathaway HomeServices listing expert for luxury homes in Las Vegas, Nevada, California, and Arizona. Search listings, list for top dollar, or book a consultation.',
  },
  language: 'en-us',
  locale: 'en-US',
  siteLogo: '/images/logo.png',
  googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID?.trim() || '',

  tracking: {
    fubPixelId: process.env.NEXT_PUBLIC_FUB_PIXEL_ID?.trim() || 'WT-XQHVYQWW',
  },

  contact: {
    callActionPhone: callActionTrackingPhone,
    primaryPhone: callActionTrackingPhone || '702-842-1192',
    professionalPhone: callActionTrackingPhone || '702-842-1192',
    email: 'DrDuffy@HeyBerkshireHomes.com',
    /** City only: 3185 St Rose Pkwy belongs to macdonaldhighlandshomes.com (its Google Business Profile). */
    officeAddress: {
      city: 'Henderson',
      state: 'NV',
    },
    /** 15-minute call on Calendly; replaces the old office Directions links. */
    bookCallUrl: 'https://calendly.com/drjanduffy/15min?utm_source=heyberkshirehomes&utm_medium=website&utm_campaign=book-a-call',
    /** Client-facing markets (office may be in Henderson). */
    serviceAreaLabel:
      'Las Vegas, Henderson, Summerlin, and surrounding Southern Nevada',
  },

  agent: {
    name: 'Dr. Jan Duffy',
    fullName: 'Dr. Jan Duffy, Ph.D.',
    license: 'S.0197614.LLC',
    brokerage: 'Berkshire Hathaway HomeServices Nevada Properties',
    networkName: 'Berkshire Hathaway HomeServices',
    listingExpertTitle: 'Berkshire Hathaway HomeServices Listing Expert',
    tagline: 'Let Me Help You!',
    experience: '35+ years',
    familiesServed: '500+',
    salesVolume: '$127M+',
    /** Brokerage recognition — specific award names on file with agent; do not invent titles on site. */
    listingAwards:
      'Multiple Berkshire Hathaway HomeServices awards for home listing strategy',
    realscoutAgentId: 'QWdlbnQtMjI1MDUw',
    serviceAreas: [
      'Las Vegas, NV',
      'Henderson, NV',
      'Summerlin, NV',
      'California luxury markets',
      'Arizona luxury markets',
    ],
  },

  social: {
    facebook: '',
    instagram: '',
    linkedin: '',
    twitter: '',
  },
};