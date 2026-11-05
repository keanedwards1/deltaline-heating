export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  services: string[];
  sections: { heading?: string; body: string[] }[];
}

export const posts: Post[] = [
  {
    slug: 'repair-or-replace-your-ac',
    title: 'Should you repair or replace your AC?',
    excerpt: 'A simple way to think through the decision before you spend money on either option.',
    date: '2026-09-14',
    readTime: '4 min read',
    category: 'Buying guides',
    services: ['ac-repair', 'ac-installation', 'heating-repair'],
    sections: [
      {
        body: [
          'Few home decisions arrive at a worse moment than this one. Your AC has failed, the house is warm, and someone has just handed you a number. Here is a calmer way to think it through.',
        ],
      },
      {
        heading: 'Start with the age-times-cost rule',
        body: [
          'Multiply the age of your system by the repair quote. If the result is above about 5,000, replacement usually deserves a serious look. A 12-year-old system with a $300 repair scores 3,600, which usually points to repairing it.',
          'This is only a rule of thumb, but it is a handy way to avoid a snap decision.',
        ],
      },
      {
        heading: 'Then look at what the number misses',
        body: [
          'Consider how often the system has failed recently, whether it uses R-22 refrigerant, and whether rooms have ever been comfortable. A system with a history of problems may not be worth another repair, even if the math says it is.',
        ],
      },
    ],
  },
  {
    slug: 'heat-pump-in-california',
    title: 'Is a heat pump right for your California home?',
    excerpt: 'What to check first, from your electrical panel to your ducts and your climate.',
    date: '2026-08-02',
    readTime: '5 min read',
    category: 'Heat pumps',
    services: ['heat-pumps', 'ductless-mini-splits', 'furnace-installation'],
    sections: [
      {
        body: [
          'Heat pumps move heat instead of creating it, which makes them efficient in California’s mild winters. Whether one suits your home depends on a few practical things.',
        ],
      },
      {
        heading: 'Your electrical panel',
        body: [
          'A heat pump can add meaningful load. Many homes can avoid a panel upgrade with the right equipment choices, but this needs to be checked before you buy.',
        ],
      },
      {
        heading: 'Your ducts',
        body: [
          'Heat pumps often deliver air at gentler temperatures, so duct size and leakage matter. Existing ducts may work well, need sealing, or suit a ductless design better.',
        ],
      },
      {
        heading: 'Your climate and your bills',
        body: [
          'Bay Area and Valley winters are well within what modern systems handle. Running costs depend on your electric and gas rates, so ask for an estimate based on your own usage.',
        ],
      },
    ],
  },
  {
    slug: 'prepare-for-valley-heat',
    title: 'Six ways to prepare your AC for a Valley summer',
    excerpt: 'Simple steps that take the pressure off your system before the first heat wave.',
    date: '2026-05-11',
    readTime: '3 min read',
    category: 'Maintenance',
    services: ['ac-repair', 'hvac-maintenance'],
    sections: [
      {
        body: [
          'Most AC failures show up in the first real heat wave. A little preparation in spring goes a long way.',
        ],
      },
      {
        heading: 'What you can do yourself',
        body: [
          'Change your filter, clear plants and debris from around the outdoor unit, gently rinse the condenser fins, test cooling on a mild day, check the drain line, and close blinds on south and west windows.',
        ],
      },
      {
        heading: 'When to call for help',
        body: [
          'If the system struggles on a mild day, it will not cope at 105°F. Book a tune-up before the first heat wave, when schedules are still open.',
        ],
      },
    ],
  },
  {
    slug: 'radiant-heat-eichler-homes',
    title: 'Radiant heat in Eichler homes: what owners should know',
    excerpt: 'How these floor-heated systems work, what goes wrong, and how to add cooling.',
    date: '2026-07-20',
    readTime: '5 min read',
    category: 'Heating',
    services: ['radiant-heating', 'ductless-mini-splits'],
    sections: [
      {
        body: [
          'Many mid-century Bay Area homes are heated by hot water running through pipes in the slab. It is quiet, even heat, and it is worth understanding before anyone suggests tearing it out.',
        ],
      },
      {
        heading: 'What usually goes wrong',
        body: [
          'Boilers wear out, pumps fail and valves stick. Those are ordinary repairs. Leaks in the slab are harder and need proper testing, because older copper or steel pipes can fail in ways you cannot see.',
        ],
      },
      {
        heading: 'Adding cooling',
        body: [
          'Radiant floors only heat. With little attic space and no ducts, ductless units are often the cleanest way to add cooling without changing the look of the home.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-read-an-hvac-estimate',
    title: 'How to read an HVAC estimate',
    excerpt: 'Six things to compare so you are not choosing on price alone.',
    date: '2026-06-18',
    readTime: '4 min read',
    category: 'Buying guides',
    services: ['ac-installation', 'furnace-installation', 'heat-pumps'],
    sections: [
      {
        body: [
          'Two quotes for the same home can look completely different. The cheapest number may leave things out, so compare what each one includes.',
        ],
      },
      {
        heading: 'What to look for',
        body: [
          'Check for a load calculation, exact model numbers, duct work, electrical work, permits and warranty terms. If any of these is missing, ask why.',
        ],
      },
      {
        heading: 'A question worth asking',
        body: [
          'Ask how the size was chosen. If the answer is that it matches your old system, that is a warning sign, because your old system may have been the wrong size too.',
        ],
      },
    ],
  },
  {
    slug: 'why-your-furnace-smells-on-first-use',
    title: 'Why your furnace smells on first use, and when to worry',
    excerpt: 'A dusty smell is usually normal. Here is how to tell it from something serious.',
    date: '2026-10-06',
    readTime: '3 min read',
    category: 'Heating',
    services: ['heating-repair', 'emergency-service'],
    sections: [
      {
        body: [
          'The first cold night of the year often brings a burning-dust smell. Dust that settled over summer is burning off, and it should fade within an hour or so.',
        ],
      },
      {
        heading: 'When it is not normal',
        body: [
          'A smell that lasts, or a sharp electrical or rotten-egg smell, is different. Turn the system off if it is safe to do so.',
        ],
      },
      {
        heading: 'Stay safe',
        body: [
          'If you smell gas or a carbon monoxide alarm sounds, leave your home now and call 911 or your gas utility from outside.',
        ],
      },
    ],
  },
  {
    slug: 'lower-your-summer-cooling-bill',
    title: 'Five ways to lower your summer cooling bill',
    excerpt: 'Small changes that make a real difference when your AC runs all day.',
    date: '2026-04-22',
    readTime: '3 min read',
    category: 'Maintenance',
    services: ['hvac-maintenance', 'ac-repair'],
    sections: [
      {
        body: [
          'You do not need a new system to cut your cooling bill. Start with the simple things.',
        ],
      },
      {
        heading: 'Five quick wins',
        body: [
          'Change your filter, keep the outdoor unit clear, close blinds on sunny windows, raise the thermostat a couple of degrees when you are out, and pre-cool before peak electric rates begin.',
        ],
      },
      {
        heading: 'When to go further',
        body: [
          'If bills keep climbing, leaky ducts or a tired system may be the cause. A tune-up will show you which.',
        ],
      },
    ],
  },
  {
    slug: 'wildfire-smoke-and-your-hvac',
    title: 'What to do with your HVAC on smoky days',
    excerpt: 'Simple settings and filter changes that help when California air turns bad.',
    date: '2026-08-28',
    readTime: '3 min read',
    category: 'Maintenance',
    services: ['hvac-maintenance'],
    sections: [
      {
        body: [
          'Smoke season is now a regular part of life in both the Bay Area and the Valley. Your system can help, as long as it is set up the right way.',
        ],
      },
      {
        heading: 'On smoky days',
        body: [
          'Close windows, set any fresh-air intake to recirculate, and use the highest-rated filter your system can safely handle.',
        ],
      },
      {
        heading: 'Afterward',
        body: [
          'Check your filter once the air clears, because it may be far dirtier than usual. Ask us what your system can take before upgrading filters, since some restrict airflow.',
        ],
      },
    ],
  },
];

export const categorySlug = (category: string) => category.toLowerCase().replaceAll(' ', '-');

export const postCategories = [...new Set(posts.map((post) => post.category))];
