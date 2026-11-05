import type { RegionSlug } from './regionMeta';

export type ServiceGroup = 'cooling' | 'heating' | 'care';
export type ServiceIntent = 'repair' | 'estimate' | 'urgent';

export interface Service {
  slug: string;
  name: string;
  group: ServiceGroup;
  /** Decides which booking path a visitor gets. */
  intent: ServiceIntent;
  /** Limits a service to certain regions. Leave out if it is offered everywhere. */
  regions?: RegionSlug[];
  icon: string;
  blurb: string;
  headline: string;
  intro: string;
  signs: string[];
  included: string[];
  faqs: { q: string; a: string }[];
}

export const serviceGroups: { key: ServiceGroup; label: string; blurb: string }[] = [
  { key: 'cooling', label: 'Cooling', blurb: 'Stay cool through the heat' },
  { key: 'heating', label: 'Heating', blurb: 'Reliable warmth all winter' },
  { key: 'care', label: 'Care and emergencies', blurb: 'Prevent problems, or fix them fast' },
];

export const services: Service[] = [
  {
    slug: 'ac-repair',
    name: 'AC Repair',
    group: 'cooling',
    intent: 'repair',
    icon: 'snow',
    blurb: 'Same-day diagnosis with an upfront price before work begins.',
    headline: 'AC not keeping up? We can usually help today.',
    intro:
      'Our technicians find the real cause, explain your options and give you the price before any work starts. Most common parts are on the truck.',
    signs: [
      'Warm air from the vents',
      'Ice on the lines or coil',
      'Outdoor unit will not start',
      'Water near the indoor unit',
      'Tripped breaker',
      'Loud or new noises',
    ],
    included: [
      'Full system diagnosis',
      'Upfront, written pricing',
      'Common parts on the truck',
      'Cleanup and a final performance check',
    ],
    faqs: [
      {
        q: 'How much does AC repair cost?',
        a: 'It depends on the problem. You will get a written price after diagnosis and before any repair begins, so you can decide with the full picture.',
      },
      {
        q: 'Can you come today?',
        a: 'Same-day visits are often available, especially if you call early. In extreme heat we prioritize homes with seniors, infants or medical needs.',
      },
    ],
  },
  {
    slug: 'ac-installation',
    name: 'AC Installation',
    group: 'cooling',
    intent: 'estimate',
    icon: 'unit',
    blurb: 'Correctly sized systems, clear quotes and clean installs.',
    headline: 'A new AC, sized for your home and your climate.',
    intro:
      'A proper load calculation matters more than the brand on the box. We measure your home, check your ducts and show you good options at different price points.',
    signs: [
      'System is over 12 to 15 years old',
      'Repairs are becoming frequent',
      'Rising summer energy bills',
      'Rooms that never get comfortable',
      'Older R-22 refrigerant system',
    ],
    included: [
      'In-home load calculation',
      'Written, itemized quote',
      'Permit and inspection handling',
      'Commissioning and a walkthrough',
    ],
    faqs: [
      {
        q: 'How long does installation take?',
        a: 'Most straightforward replacements take one day. Duct changes or new systems can take longer, and we will give you a timeline in your quote.',
      },
      {
        q: 'Do I need a permit?',
        a: 'California generally requires a permit for HVAC replacement. We handle the permit and schedule the inspection for you.',
      },
    ],
  },
  {
    slug: 'heating-repair',
    name: 'Heating Repair',
    group: 'heating',
    intent: 'repair',
    icon: 'flame',
    blurb: 'Furnaces, wall heaters and heat pumps back up and running.',
    headline: 'No heat? Let’s get your home warm again.',
    intro:
      'From ignition faults to failed blowers, we diagnose all major heating systems, then explain the fix and the price before any work starts.',
    signs: [
      'No heat at all',
      'Lukewarm air from the vents',
      'Short cycling on and off',
      'Burning or dusty smells',
      'Banging or squealing',
      'Pilot or ignition problems',
    ],
    included: [
      'Safety and combustion checks',
      'Upfront, written pricing',
      'Common parts on the truck',
      'Full operating test before we leave',
    ],
    faqs: [
      {
        q: 'What if I smell gas?',
        a: 'Leave the home right away, avoid using switches or flames, and call 911 or your gas utility from outside. Call us once it is safe.',
      },
      {
        q: 'Do you repair all brands?',
        a: 'Yes. Our technicians work on all major furnace, wall heater and heat pump brands.',
      },
    ],
  },
  {
    slug: 'furnace-installation',
    name: 'Furnace Installation',
    group: 'heating',
    intent: 'estimate',
    icon: 'furnace',
    blurb: 'Efficient, safe replacements with straightforward options.',
    headline: 'Replace your furnace once, and do it right.',
    intro:
      'We compare a new furnace with a heat pump where it makes sense, so you can pick based on your home, your budget and your energy costs.',
    signs: [
      'Furnace is 15 to 20 years old',
      'Heat exchanger concerns',
      'Uneven heat through the home',
      'Repairs keep adding up',
      'Rising winter gas bills',
    ],
    included: [
      'Heating load calculation',
      'Furnace and heat pump comparison',
      'Permit and inspection handling',
      'Safety testing and walkthrough',
    ],
    faqs: [
      {
        q: 'Should I replace my furnace or switch to a heat pump?',
        a: 'It depends on your home, your electrical panel and energy rates. We price both where they fit so you can compare fairly.',
      },
      {
        q: 'Can you replace just the furnace?',
        a: 'Often yes, but matching it to your AC can matter for efficiency. We will tell you if replacing one part alone makes sense.',
      },
    ],
  },
  {
    slug: 'heat-pumps',
    name: 'Heat Pumps',
    group: 'cooling',
    intent: 'estimate',
    icon: 'cycle',
    blurb: 'One efficient electric system for heating and cooling.',
    headline: 'One system for heating and cooling.',
    intro:
      'Heat pumps suit much of California well. We check your panel, ducts and climate first, then tell you honestly whether one is right for your home.',
    signs: [
      'You need to replace both AC and furnace',
      'You want to move away from gas',
      'Your home has no cooling today',
      'You have or plan to add solar',
    ],
    included: [
      'Electrical panel and duct review',
      'Sizing for your climate zone',
      'Help understanding any available incentives',
      'Commissioning and thermostat setup',
    ],
    faqs: [
      {
        q: 'Do heat pumps work in California winters?',
        a: 'Yes. Bay Area and Central Valley winters are well within what modern heat pumps are designed to handle.',
      },
      {
        q: 'Will I need an electrical upgrade?',
        a: 'Sometimes. Many homes can avoid a full panel upgrade with the right equipment, and we check this before quoting.',
      },
    ],
  },
  {
    slug: 'ductless-mini-splits',
    name: 'Ductless Mini-Splits',
    group: 'cooling',
    intent: 'estimate',
    icon: 'split',
    blurb: 'Quiet, zoned comfort for homes without ductwork.',
    headline: 'Comfort without ducts or torn-up walls.',
    intro:
      'Ductless systems are ideal for older homes, additions and that one room that is always too hot. You control each zone on its own.',
    signs: [
      'Your home has no ducts',
      'A garage conversion or addition',
      'One room is always uncomfortable',
      'You want room-by-room control',
    ],
    included: [
      'Zone-by-zone comfort plan',
      'Head and line-set placement options',
      'Tidy installation',
      'App and remote setup',
    ],
    faqs: [
      {
        q: 'How many indoor units do I need?',
        a: 'It depends on your layout, insulation and how you use each room. We will recommend the smallest setup that does the job.',
      },
      {
        q: 'Are they noisy?',
        a: 'Modern indoor units are very quiet, and outdoor units are usually quieter than traditional condensers.',
      },
    ],
  },
  {
    slug: 'hvac-maintenance',
    name: 'HVAC Maintenance',
    group: 'care',
    intent: 'repair',
    icon: 'check',
    blurb: 'Seasonal tune-ups that catch small problems early.',
    headline: 'A tune-up now beats a breakdown later.',
    intro:
      'A maintenance visit checks safety, cleans key parts and tests performance. It helps your system run efficiently and spots wear before it strands you.',
    signs: [
      'No service in the last 12 months',
      'Filters clog quickly',
      'Energy bills are creeping up',
      'You want to protect your warranty',
    ],
    included: [
      'Electrical and safety checks',
      'Coil and drain inspection',
      'Airflow and temperature testing',
      'Written report on what we found',
    ],
    faqs: [
      {
        q: 'How often should I service my system?',
        a: 'Once a year for most systems, or twice if you have a heat pump or run hard through a Valley summer.',
      },
      {
        q: 'Will you try to sell me a new system?',
        a: 'No. We report what we find and give you options. If nothing is needed, that is what we will tell you.',
      },
    ],
  },
  {
    slug: 'emergency-service',
    name: 'Emergency Service',
    group: 'care',
    intent: 'urgent',
    icon: 'bolt',
    blurb: 'Nights, weekends and heat waves. Someone will pick up.',
    headline: 'Urgent problem? Talk to a person now.',
    intro:
      'When your system quits during a heat wave or a cold snap, call our emergency line. We triage by urgency and tell you honestly when we can be there.',
    signs: [
      'No cooling in dangerous heat',
      'No heat in freezing weather',
      'Water pouring from equipment',
      'Electrical burning smell',
      'Vulnerable people at home',
    ],
    included: [
      '24/7 phone line',
      'Priority triage',
      'Clear arrival window',
      'Upfront pricing, including any after-hours fee',
    ],
    faqs: [
      {
        q: 'Is there an after-hours fee?',
        a: 'After-hours visits can carry an additional fee. We will always tell you the amount on the phone before dispatching.',
      },
      {
        q: 'What counts as an emergency?',
        a: 'If the problem puts someone’s health or your home at risk, call. If we think it can safely wait until morning, we will say so.',
      },
    ],
  },
  {
    slug: 'radiant-heating',
    name: 'Radiant Heating',
    group: 'heating',
    intent: 'repair',
    regions: ['bay-area'],
    icon: 'flame',
    blurb: 'Repairs and upgrades for radiant floors and boilers.',
    headline: 'Radiant heat is worth keeping. We can help.',
    intro:
      'Many Bay Area homes, including Eichlers, are heated through the floor by a boiler. We repair these systems, explain what you have, and plan cooling that works alongside them.',
    signs: [
      'Cold spots in the floor',
      'Boiler short cycling or leaking',
      'Rooms slow to warm up',
      'Rising gas bills',
      'Noisy pumps or valves',
      'No cooling in the summer',
    ],
    included: [
      'Boiler and pump inspection',
      'Zone and thermostat testing',
      'Upfront, written pricing',
      'Options for adding cooling',
    ],
    faqs: [
      {
        q: 'Can you add air conditioning to a radiant home?',
        a: 'Yes. Radiant floors only heat, so we usually pair them with ductless units, which add cooling without opening up walls or ceilings.',
      },
      {
        q: 'Do you work on Eichler radiant slabs?',
        a: 'Yes. Older slab systems need careful diagnosis. We test first and explain your options, including whether repair or replacement makes more sense.',
      },
      {
        q: 'Do you offer this in the Central Valley?',
        a: 'Radiant is much less common in the Valley, so this service is offered in the Bay Area only for now.',
      },
    ],
  },
];

const groupOrder: ServiceGroup[] = ['cooling', 'heating', 'care'];
services.sort((a, b) => groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group));

/** Everything offered in a region, or every service when no region is given. */
export const servicesIn = (region?: RegionSlug) =>
  services.filter((service) => !region || !service.regions || service.regions.includes(region));

export const getService = (slug: string): Service | undefined =>
  services.find((s) => s.slug === slug);
