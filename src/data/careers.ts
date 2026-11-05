export interface Role {
  slug: string;
  title: string;
  place: string;
  type: string;
  pay: string;
  summary: string;
  duties: string[];
  requirements: string[];
}

/** Sample roles. Replace with real openings and pay ranges before launch. */
export const roles: Role[] = [
  {
    slug: 'hvac-service-technician',
    title: 'HVAC Service Technician',
    place: 'Bay Area and Central Valley',
    type: 'Full time',
    pay: '$35 to $55 per hour',
    summary:
      'Diagnose and repair home heating and cooling systems, and be the person customers trust.',
    duties: [
      'Diagnose and repair residential systems',
      'Explain options clearly and price work up front',
      'Keep your van stocked and your paperwork tidy',
    ],
    requirements: [
      '3 or more years of residential experience',
      'EPA 608 certification',
      'Valid California driver’s license',
    ],
  },
  {
    slug: 'install-lead',
    title: 'Install Lead',
    place: 'Central Valley',
    type: 'Full time',
    pay: '$32 to $48 per hour',
    summary: 'Lead a small crew installing new systems cleanly, correctly and on schedule.',
    duties: [
      'Run residential change-outs and new installs',
      'Commission systems and walk customers through them',
      'Train and support install helpers',
    ],
    requirements: [
      '3 or more years of install experience',
      'EPA 608 certification',
      'Valid California driver’s license',
    ],
  },
  {
    slug: 'comfort-advisor',
    title: 'Comfort Advisor',
    place: 'Bay Area',
    type: 'Full time',
    pay: '$70,000 to $140,000 per year, including commission',
    summary: 'Help homeowners choose the right system with honest, no-pressure advice.',
    duties: [
      'Run in-home estimates and load calculations',
      'Present written options at different price points',
      'Follow up with customers and support the install team',
    ],
    requirements: [
      'HVAC sales or technical background',
      'Comfortable explaining technical choices simply',
      'Valid California driver’s license',
    ],
  },
  {
    slug: 'customer-care-representative',
    title: 'Customer Care Representative',
    place: 'Stockton',
    type: 'Full time',
    pay: '$22 to $28 per hour',
    summary: 'Be the friendly voice who picks up when someone’s home is too hot or too cold.',
    duties: [
      'Answer calls and texts, and book service',
      'Prioritize urgent calls calmly',
      'Keep customers updated throughout the day',
    ],
    requirements: [
      'Customer service experience',
      'Clear, friendly phone manner',
      'Comfortable with scheduling software',
    ],
  },
];

export const benefits = [
  'Paid training and certifications',
  'Company vehicle and tools',
  'Medical, dental and vision',
  'Paid time off and holidays',
  'A clear path to lead roles',
];

export const hiringSteps = [
  { title: 'Apply', body: 'Send a short application. It takes about two minutes.' },
  { title: 'Quick call', body: 'We’ll talk through your experience and what you’re looking for.' },
  { title: 'Ride-along', body: 'Meet the team and see how we work before you decide.' },
];
