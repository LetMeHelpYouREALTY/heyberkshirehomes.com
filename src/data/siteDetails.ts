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
    officeAddress: {
      street: '3185 St Rose Pkwy, Suite 101',
      city: 'Henderson',
      state: 'NV',
      zip: '89052',
    },
    gbpMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=3185+St+Rose+Pkwy+Suite+101+Henderson+NV+89052',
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