import type { RegionSlug } from './regionMeta';

export type ReviewKind = 'repair' | 'install' | 'maintenance';

export interface Review {
  id: string;
  name: string;
  city: string;
  region: RegionSlug;
  service: string;
  kind: ReviewKind;
  rating: number;
  quote: string;
}

/** Sample reviews for layout only. The UI labels them as samples. Replace with real, verifiable reviews. */
export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'M. Alvarez',
    city: 'Fresno',
    region: 'central-valley',
    service: 'AC repair',
    kind: 'repair',
    rating: 5,
    quote:
      'Our AC quit on a 106 degree day. They called back in minutes, gave me the price up front and had it running by dinner.',
  },
  {
    id: 'r2',
    name: 'J. Okafor',
    city: 'Oakland',
    region: 'bay-area',
    service: 'Ductless install',
    kind: 'install',
    rating: 5,
    quote:
      'We have a 1920s bungalow with no ducts. They laid out three options, never pushed, and left the place spotless.',
  },
  {
    id: 'r3',
    name: 'S. Tran',
    city: 'San Jose',
    region: 'bay-area',
    service: 'Heat pump',
    kind: 'install',
    rating: 5,
    quote:
      'They checked our panel first and saved us an upgrade we thought we needed. Very straightforward people to deal with.',
  },
  {
    id: 'r4',
    name: 'D. Whitaker',
    city: 'Sacramento',
    region: 'central-valley',
    service: 'Maintenance',
    kind: 'maintenance',
    rating: 5,
    quote:
      'The tech showed me photos of everything he found, and told me what could wait. That is why they keep my business.',
  },
  {
    id: 'r5',
    name: 'R. Patel',
    city: 'Palo Alto',
    region: 'bay-area',
    service: 'Heat pump',
    kind: 'install',
    rating: 5,
    quote:
      'Eichlers are tricky. They actually understood the house and came back with a plan that made sense.',
  },
  {
    id: 'r6',
    name: 'L. Hernandez',
    city: 'Bakersfield',
    region: 'central-valley',
    service: 'AC installation',
    kind: 'install',
    rating: 5,
    quote:
      'The new system was installed in a day and the crew put down floor covers everywhere. Our bill dropped noticeably.',
  },
  {
    id: 'r7',
    name: 'T. Nguyen',
    city: 'Stockton',
    region: 'central-valley',
    service: 'Heating repair',
    kind: 'repair',
    rating: 5,
    quote:
      'No heat on a foggy morning. They were here by lunch and it turned out to be a small fix, which they could easily have oversold.',
  },
  {
    id: 'r8',
    name: 'C. Brooks',
    city: 'Walnut Creek',
    region: 'bay-area',
    service: 'AC repair',
    kind: 'repair',
    rating: 5,
    quote:
      'They texted when they were on the way and showed up in the window they promised. That alone puts them ahead.',
  },
  {
    id: 'r9',
    name: 'A. Kim',
    city: 'Palo Alto',
    region: 'bay-area',
    service: 'Radiant heating',
    kind: 'repair',
    rating: 5,
    quote:
      'Two other companies told us to rip out our radiant system. These folks found the failed pump and added a ductless unit for summer.',
  },
  {
    id: 'r10',
    name: 'P. Garcia',
    city: 'Modesto',
    region: 'central-valley',
    service: 'Maintenance',
    kind: 'maintenance',
    rating: 5,
    quote:
      'Our tune-up caught a weak capacitor before summer. Cheap fix, and we avoided a breakdown in the worst of the heat.',
  },
  {
    id: 'r11',
    name: 'E. Johnson',
    city: 'San Francisco',
    region: 'bay-area',
    service: 'Ductless install',
    kind: 'install',
    rating: 5,
    quote:
      'A hundred-year-old flat with nowhere for ducts. They found a tidy route for the lines, and it’s whisper quiet.',
  },
  {
    id: 'r12',
    name: 'H. Singh',
    city: 'Visalia',
    region: 'central-valley',
    service: 'AC installation',
    kind: 'install',
    rating: 4,
    quote:
      'The estimate was detailed and fair. Install ran a day long because of duct work, but they kept us informed throughout.',
  },
];
