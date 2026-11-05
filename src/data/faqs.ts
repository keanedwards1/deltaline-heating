export type FaqCategory = 'Pricing' | 'Scheduling' | 'Repairs' | 'New systems' | 'About us';

export interface Faq {
  q: string;
  a: string;
  category: FaqCategory;
  home?: boolean;
}

export const faqs: Faq[] = [
  {
    home: true,
    category: 'Scheduling',
    q: 'How soon can you get to my home?',
    a: 'Same-day visits are often available when you book before noon. You will see open time windows when you book, and we will text you when your technician is on the way.',
  },
  {
    home: true,
    category: 'Pricing',
    q: 'Will I know the price before you start?',
    a: 'Yes. After diagnosis, your technician gives you a written price. You choose whether to go ahead, with no pressure.',
  },
  {
    home: true,
    category: 'Pricing',
    q: 'Do you charge for a diagnostic visit?',
    a: 'There is a flat diagnostic fee, shown on our pricing page and when you book. If you go ahead with the repair, we credit it toward the cost.',
  },
  {
    home: true,
    category: 'Repairs',
    q: 'Is it better to repair or replace?',
    a: 'It depends on age, repair cost and how well the system is working. Our repair-or-replace estimator gives you a quick first read, and we will give you an honest opinion on site.',
  },
  {
    home: true,
    category: 'Pricing',
    q: 'Do you offer financing?',
    a: 'Yes. Monthly payment options are available for new systems and larger repairs, subject to credit approval.',
  },
  {
    category: 'About us',
    q: 'Are you licensed and insured?',
    a: 'Yes. We hold a California C-20 HVAC contractor license and carry liability and workers’ compensation insurance. You can verify any contractor’s license on the CSLB website.',
  },
  {
    category: 'Repairs',
    q: 'What brands do you work on?',
    a: 'We service all major residential heating and cooling brands, and we install several trusted lines. We will recommend what fits your home.',
  },
  {
    category: 'Scheduling',
    q: 'What areas do you serve?',
    a: 'We serve the San Francisco Bay Area and the Central Valley from Sacramento to Bakersfield. Enter your ZIP code on our site to confirm.',
  },
  {
    category: 'New systems',
    q: 'Do you handle permits?',
    a: 'Yes. For installations that need a permit, we pull it and arrange the inspection.',
  },
  {
    category: 'New systems',
    q: 'What warranties do I get?',
    a: 'New equipment comes with manufacturer warranties, and our labor is covered too. Your quote lists the exact terms for your job.',
  },
  {
    category: 'Scheduling',
    q: 'Can I change or cancel my appointment?',
    a: 'Yes. Call us any time before your visit and we’ll move it or cancel it.',
  },
  {
    category: 'Scheduling',
    q: 'Do you work weekends?',
    a: 'Our office is open Monday to Saturday, and our emergency line is open 24/7.',
  },
  {
    category: 'Repairs',
    q: 'What should I do if my system stops working?',
    a: 'Check the thermostat and filter, and reset the breaker once. If it trips again, leave it off and call us. If you smell gas, leave the home and call 911 or your gas utility from outside.',
  },
  {
    category: 'New systems',
    q: 'How long does a new system last?',
    a: 'Most last around 15 years with regular maintenance, and often less under heavy Valley use.',
  },
  {
    category: 'New systems',
    q: 'Are estimates free?',
    a: 'Yes. In-home estimates for new systems are free, with written options and no obligation.',
  },
  {
    category: 'Pricing',
    q: 'How do I pay?',
    a: 'We accept major cards and checks, and you can pay an invoice online through our Pay My Bill page.',
  },
];
