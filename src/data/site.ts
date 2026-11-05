/** Single source of brand details. Everything here is placeholder until LAUNCH_CHECKLIST.md is complete. */
export const site = {
  name: 'Deltaline Heating & Air',
  shortName: 'Deltaline',
  tagline: 'Comfort for the Bay and the Valley',
  description:
    'Residential heating and air conditioning repair, installation and maintenance across the Bay Area and Central Valley.',
  email: 'hello@deltaline.example',
  license: 'CSLB #000000',
  licenseClass: 'C-20 HVAC',
  hours: {
    office: 'Mon to Sat, 7am to 7pm',
    schedule: { days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], opensAt: 7, closesAt: 19 },
    emergency: 'Emergency line open 24/7',
  },
  stats: {
    rating: '4.9',
    reviewCount: '2,400+',
    years: '18',
    homes: '40,000+',
  },
  /** Placeholder owner for the personal note on the homepage and About page. */
  owner: { name: 'Dana Reyes', title: 'Owner, Deltaline Heating & Air' },
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'YouTube', href: 'https://www.youtube.com/' },
    { label: 'Nextdoor', href: 'https://nextdoor.com/' },
  ],
} as const;
