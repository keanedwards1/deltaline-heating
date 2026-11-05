import type { RegionSlug } from './regionMeta';

export interface Offer {
  id: string;
  title: string;
  value: string;
  blurb: string;
  terms: string;
  expires: string;
  /** Last valid day, YYYY-MM-DD, Pacific time. */
  expiresOn: string;
  service: string;
  regions: RegionSlug[];
  featured?: boolean;
}

/** Sample promotions. Set real values and dates before launch. */
export const offers: Offer[] = [
  {
    id: 'furnace-tune-up',
    title: 'Winter furnace tune-up',
    value: '$89',
    blurb: 'Safety check, cleaning and performance test before the cold really sets in.',
    terms: 'One system per home. Parts and repairs are extra. Not valid with other offers.',
    expires: 'January 31, 2027',
    expiresOn: '2027-01-31',
    service: 'hvac-maintenance',
    regions: ['bay-area', 'central-valley'],
    featured: true,
  },
  {
    id: 'repair-75',
    title: 'On any repair',
    value: '$75 off',
    blurb: 'Applies to repairs of $300 or more. Mention it when you book.',
    terms: 'Minimum repair of $300. One per household. Not valid with other offers.',
    expires: 'January 31, 2027',
    expiresOn: '2027-01-31',
    service: 'heating-repair',
    regions: ['bay-area', 'central-valley'],
  },
  {
    id: 'ductless-bay',
    title: 'On a new ductless system',
    value: '$500 off',
    blurb: 'Add quiet, zoned comfort to an older Bay Area home without new ductwork.',
    terms: 'Applies to new multi-zone ductless installs. Not valid with other offers.',
    expires: 'February 28, 2027',
    expiresOn: '2027-02-28',
    service: 'ductless-mini-splits',
    regions: ['bay-area'],
  },
  {
    id: 'valley-replace',
    title: 'On a full system replacement',
    value: '$750 off',
    blurb: 'Replace before summer and beat the Valley’s busiest install season.',
    terms: 'Applies to full system replacement. Not valid with other offers.',
    expires: 'February 28, 2027',
    expiresOn: '2027-02-28',
    service: 'ac-installation',
    regions: ['central-valley'],
  },
];

export const announcements: {
  region: RegionSlug;
  offer: string;
  text: string;
  href: string;
  cta: string;
}[] = [
  {
    region: 'bay-area',
    offer: 'furnace-tune-up',
    text: 'Winter furnace tune-up, $89. Bay Area visits available this week.',
    href: '/book?offer=furnace-tune-up&service=hvac-maintenance',
    cta: 'Claim offer',
  },
  {
    region: 'central-valley',
    offer: 'furnace-tune-up',
    text: 'Winter furnace tune-up, $89. Beat the first Tule fog cold snap.',
    href: '/book?offer=furnace-tune-up&service=hvac-maintenance',
    cta: 'Claim offer',
  },
];
