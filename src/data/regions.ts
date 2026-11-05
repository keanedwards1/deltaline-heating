import { regionMeta, type RegionSlug } from './regionMeta';

export type { RegionSlug };

export interface City {
  slug: string;
  name: string;
  region: RegionSlug;
  county: string;
  intro: string;
  climate: string;
  homes: string;
  issues: { title: string; body: string }[];
  nearby: string[];
}

export interface Region {
  slug: RegionSlug;
  name: string;
  shortName: string;
  phone: string;
  address: string;
  intro: string;
  climateHeadline: string;
  climateBody: string;
  climateFacts: { label: string; value: string }[];
  priorities: string[];
}

export const regions: Region[] = [
  {
    slug: 'bay-area',
    name: 'San Francisco Bay Area',
    shortName: 'Bay Area',
    phone: regionMeta['bay-area'].phone,
    address: '100 Example Way, Oakland, CA 94607',
    intro:
      'From foggy Sunset blocks to hot afternoons in Walnut Creek, Bay Area homes rarely need the same system twice. We design around your microclimate and the home you actually have.',
    climateHeadline: 'Fog on one side of the hill, heat on the other',
    climateBody:
      'Many older Bay Area homes were built without air conditioning, and summer heat waves now catch them out. Quiet heat pumps and ductless systems can add cooling without opening up walls.',
    climateFacts: [
      { label: 'Summer', value: 'Cool coast, hot inland valleys' },
      { label: 'Winter', value: 'Mild, damp and drafty' },
      { label: 'Typical home', value: 'Older, often no ductwork' },
      { label: 'Top request', value: 'Heat pumps and ductless' },
    ],
    priorities: [
      'Adding cooling to older homes',
      'Quiet outdoor equipment',
      'Tight spaces and permits',
    ],
  },
  {
    slug: 'central-valley',
    name: 'Central Valley',
    shortName: 'Central Valley',
    phone: regionMeta['central-valley'].phone,
    address: '200 Example Road, Stockton, CA 95202',
    intro:
      'In the Valley, air conditioning is not a luxury. Long triple-digit stretches and dusty air work a system hard, so we focus on fast repairs, clean coils and equipment sized for the heat.',
    climateHeadline: 'Long, hard summers and foggy winters',
    climateBody:
      'Valley systems can run for hours on end from June to September, and dust from farms and roads clogs coils and filters. Regular maintenance and correct sizing matter more here than almost anywhere in California.',
    climateFacts: [
      { label: 'Summer', value: 'Often above 100°F' },
      { label: 'Winter', value: 'Cold, foggy mornings' },
      { label: 'Typical home', value: 'Ducted central air' },
      { label: 'Top request', value: 'Fast AC repair' },
    ],
    priorities: [
      'Same-day cooling repairs',
      'Coil cleaning and filtration',
      'High-efficiency replacements',
    ],
  },
];

export const cities: City[] = [
  {
    slug: 'san-francisco',
    name: 'San Francisco',
    region: 'bay-area',
    county: 'San Francisco County',
    intro:
      'San Francisco homes are compact, close together and often more than a century old. We plan quiet, low-profile systems that suit the building and the neighbors.',
    climate:
      'Summer fog keeps much of the city cool, but heat waves hit hard in homes with no air conditioning and little cross-breeze.',
    homes:
      'Victorians, Edwardians and Marina-style flats, many with wall furnaces, old gravity systems or no cooling.',
    issues: [
      {
        title: 'No room for ducts',
        body: 'Ductless heads add zoned heat and cooling without major construction.',
      },
      {
        title: 'Aging wall furnaces',
        body: 'Older units can be inefficient and overdue for a safety inspection.',
      },
      {
        title: 'Limited outdoor space',
        body: 'We plan condenser placement around rear yards, light wells and noise limits.',
      },
    ],
    nearby: ['Daly City', 'Brisbane', 'South San Francisco'],
  },
  {
    slug: 'oakland',
    name: 'Oakland',
    region: 'bay-area',
    county: 'Alameda County',
    intro:
      'Oakland runs from breezy flats near the water to warm hillside streets. Comfort needs change block by block, and we design for that.',
    climate:
      'The hills and inland neighborhoods can run far warmer than the flats, and smoke days make filtration more of a concern.',
    homes:
      'Craftsman bungalows, 1920s stucco homes and hillside houses, often with floor furnaces or undersized ducts.',
    issues: [
      {
        title: 'Floor furnaces',
        body: 'Many are past their service life and worth replacing with a modern system.',
      },
      {
        title: 'Hot upper floors',
        body: 'Zoning and duct changes help even out rooms that bake in the afternoon.',
      },
      {
        title: 'Crawlspace ductwork',
        body: 'Leaky or uninsulated runs waste heat before it reaches the room.',
      },
    ],
    nearby: ['Berkeley', 'Alameda', 'San Leandro'],
  },
  {
    slug: 'san-jose',
    name: 'San Jose',
    region: 'bay-area',
    county: 'Santa Clara County',
    intro:
      'San Jose sits away from the marine layer, so summers are properly warm. Most homes here rely on central air and benefit from regular care.',
    climate:
      'Warm, dry summers and cool winter nights make this a true two-season market for heating and cooling.',
    homes:
      'Postwar ranch homes, tract neighborhoods and Willow Glen bungalows, with many systems now 15 years old or more.',
    issues: [
      {
        title: 'End-of-life systems',
        body: 'Many original or second-generation units are due for replacement planning.',
      },
      {
        title: 'Attic duct heat gain',
        body: 'Sealing and insulation stop cooled air warming on its way to the room.',
      },
      {
        title: 'Rising energy costs',
        body: 'Heat pumps can lower running costs when sized and set up correctly.',
      },
    ],
    nearby: ['Santa Clara', 'Campbell', 'Milpitas'],
  },
  {
    slug: 'fremont',
    name: 'Fremont',
    region: 'bay-area',
    county: 'Alameda County',
    intro:
      'Fremont homes tend to have attic ducts and aging central systems. We focus on tune-ups, duct health and practical upgrades.',
    climate:
      'Bay breezes temper the west side, while neighborhoods near the hills see warmer afternoons and stronger winds.',
    homes: 'Mostly 1960s to 1980s tract homes with central forced air and ductwork in the attic.',
    issues: [
      {
        title: 'Uneven second floors',
        body: 'Balancing and zoning fix rooms that never match the thermostat.',
      },
      {
        title: 'Worn attic ducts',
        body: 'Decades of heat can dry out seals and flatten flex duct.',
      },
      {
        title: 'Noisy older units',
        body: 'Variable-speed equipment runs quieter and holds temperature better.',
      },
    ],
    nearby: ['Newark', 'Union City', 'Hayward'],
  },
  {
    slug: 'walnut-creek',
    name: 'Walnut Creek',
    region: 'bay-area',
    county: 'Contra Costa County',
    intro:
      'East of the hills, the fog rarely reaches. Walnut Creek summers are hot, and air conditioning works hard from late spring onward.',
    climate:
      'Inland heat regularly runs well above the coast, with cool nights that make good heating equally important.',
    homes:
      'Ranch homes, 1970s two-stories and hillside properties, with many large central systems.',
    issues: [
      {
        title: 'Summer breakdowns',
        body: 'Worn capacitors and dirty coils tend to fail on the hottest days.',
      },
      {
        title: 'Oversized equipment',
        body: 'Short-cycling systems cost more and leave rooms clammy or uneven.',
      },
      {
        title: 'Pool-side condensers',
        body: 'Landscaping and debris can choke outdoor units over time.',
      },
    ],
    nearby: ['Concord', 'Lafayette', 'Pleasant Hill'],
  },
  {
    slug: 'palo-alto',
    name: 'Palo Alto',
    region: 'bay-area',
    county: 'Santa Clara County',
    intro:
      'Palo Alto homes range from mid-century modern to new builds. Many owners here are planning a move to electric heating and cooling.',
    climate:
      'Warm, dry days and cool evenings suit heat pumps well, and quiet operation matters on closely spaced lots.',
    homes:
      'Eichlers with radiant slabs, 1950s ranch homes and newer custom builds, each with different HVAC constraints.',
    issues: [
      {
        title: 'Radiant slab homes',
        body: 'Eichlers need a careful plan because there is little attic or duct space.',
      },
      {
        title: 'Electrification planning',
        body: 'We check your panel and home before recommending a heat pump.',
      },
      {
        title: 'Noise on tight lots',
        body: 'Equipment choice and placement help you stay within local limits.',
      },
    ],
    nearby: ['Mountain View', 'Menlo Park', 'Los Altos'],
  },
  {
    slug: 'sacramento',
    name: 'Sacramento',
    region: 'central-valley',
    county: 'Sacramento County',
    intro:
      'Sacramento summers are hot and dry, with the evening Delta breeze as the only relief. We keep systems ready for the long haul.',
    climate:
      'Summer days often pass 100°F, then cool sharply at night when the Delta breeze arrives. Winters bring fog and chilly mornings.',
    homes:
      'Land Park and East Sac bungalows, midcentury tracts and newer suburbs, many with roof-mounted or attic equipment.',
    issues: [
      {
        title: 'Heat-wave failures',
        body: 'Weak capacitors and motors tend to give out in the first big run of heat.',
      },
      {
        title: 'Older bungalow ducts',
        body: 'Small or leaky runs limit airflow and comfort in historic homes.',
      },
      {
        title: 'Rising summer bills',
        body: 'Clean coils, sealed ducts and smart thermostats trim peak-hour costs.',
      },
    ],
    nearby: ['Elk Grove', 'Roseville', 'Folsom'],
  },
  {
    slug: 'stockton',
    name: 'Stockton',
    region: 'central-valley',
    county: 'San Joaquin County',
    intro:
      'Stockton sits at the edge of the Delta, where hot days meet damp winter fog. We help homes stay comfortable and systems stay clean.',
    climate:
      'Hot summers ease a little with the Delta breeze, while foggy winters keep furnaces and heat pumps busy.',
    homes:
      'Midtown older homes alongside large north Stockton subdivisions with standard central systems.',
    issues: [
      {
        title: 'Dirty condenser coils',
        body: 'Farm dust and cottonwood fluff restrict airflow and drive up pressure.',
      },
      {
        title: 'Blocked drain lines',
        body: 'Summer humidity near the Delta can mean clogs and ceiling stains.',
      },
      {
        title: 'Cold morning no-heats',
        body: 'Ignition and flame sensor problems show up on the first cold days.',
      },
    ],
    nearby: ['Lodi', 'Manteca', 'Tracy'],
  },
  {
    slug: 'modesto',
    name: 'Modesto',
    region: 'central-valley',
    county: 'Stanislaus County',
    intro:
      'In Modesto, long summers put a lot of hours on an AC. We focus on honest repairs and well-sized replacements.',
    climate:
      'Hot, dry summers run for months, and winter brings Tule fog with a damp chill that homes feel indoors.',
    homes:
      'Established neighborhoods from the 1950s and 60s, plus newer tracts east and north of town.',
    issues: [
      {
        title: 'High run hours',
        body: 'A Valley system can do far more work in a year than one near the coast.',
      },
      {
        title: 'Undersized returns',
        body: 'Restricted airflow strains blowers and shortens equipment life.',
      },
      {
        title: 'Worn contactors',
        body: 'Dusty, hot conditions wear outdoor electrical parts quickly.',
      },
    ],
    nearby: ['Ceres', 'Turlock', 'Riverbank'],
  },
  {
    slug: 'fresno',
    name: 'Fresno',
    region: 'central-valley',
    county: 'Fresno County',
    intro:
      'Fresno summers are long and relentless. When the AC stops, you need someone who treats it as urgent, because it is.',
    climate:
      'Extended stretches above 100°F are normal in summer, with little overnight relief during the worst heat waves.',
    homes:
      'Tower District older homes, Clovis tract neighborhoods and rooftop package units. Some homes still use evaporative coolers.',
    issues: [
      {
        title: 'Rooftop package units',
        body: 'Sun-baked equipment needs regular electrical and coil checks.',
      },
      {
        title: 'Swamp cooler upgrades',
        body: 'Moving to refrigerated air can improve comfort on the hottest days.',
      },
      {
        title: 'Smoggy, dusty air',
        body: 'Better filters protect the system and keep cleaner air indoors.',
      },
    ],
    nearby: ['Clovis', 'Madera', 'Sanger'],
  },
  {
    slug: 'visalia',
    name: 'Visalia',
    region: 'central-valley',
    county: 'Tulare County',
    intro:
      'At the foot of the Sierra, Visalia has serious summer heat and some of the thickest winter fog in California. Your system needs to handle both.',
    climate:
      'Summer highs regularly reach triple digits, and dense Tule fog can settle in for days during winter.',
    homes:
      'Central Visalia older homes, newer subdivisions and rural properties with their own dust and airflow demands.',
    issues: [
      {
        title: 'Agricultural dust',
        body: 'Fine dust loads filters and coils faster than in urban areas.',
      },
      {
        title: 'Rural home sizing',
        body: 'Larger homes and long duct runs need a proper load calculation.',
      },
      {
        title: 'Winter heat pump frost',
        body: 'Foggy, cold conditions make working defrost controls important.',
      },
    ],
    nearby: ['Tulare', 'Exeter', 'Hanford'],
  },
  {
    slug: 'bakersfield',
    name: 'Bakersfield',
    region: 'central-valley',
    county: 'Kern County',
    intro:
      'Bakersfield is one of the hottest and driest cities we serve. Systems here earn their keep, and maintenance pays for itself in fewer breakdowns.',
    climate:
      'Very hot, dry summers and light rainfall mean dust, long run times and heavy strain on outdoor equipment.',
    homes:
      'Oildale and downtown older homes, large southwest tracts and newer northwest neighborhoods.',
    issues: [
      {
        title: 'Extreme condenser heat',
        body: 'Hot, dirty coils push pressure up and shorten compressor life.',
      },
      {
        title: 'Dust-clogged filters',
        body: 'Frequent filter changes keep airflow up and protect the blower.',
      },
      {
        title: 'Sun-damaged line insulation',
        body: 'Replacing worn insulation is a small fix that protects efficiency.',
      },
    ],
    nearby: ['Oildale', 'Shafter', 'Arvin'],
  },
];

export const getRegion = (slug: RegionSlug): Region => {
  const region = regions.find((r) => r.slug === slug);
  if (!region) throw new Error(`Unknown region: ${slug}`);
  return region;
};

export const citiesIn = (slug: RegionSlug): City[] => cities.filter((c) => c.region === slug);
