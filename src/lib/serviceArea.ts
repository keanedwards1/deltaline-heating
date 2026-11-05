import type { RegionSlug } from '@/data/regionMeta';

export interface ServiceAreaMatch {
  region: RegionSlug;
  city?: { slug: string; name: string };
}

type Rule = [prefix: string, region: RegionSlug, citySlug?: string, cityName?: string];

/** Matched longest prefix first, so specific ZIPs win over broad ones. Confirm against real dispatch zones. */
const rules: Rule[] = [
  ['941', 'bay-area', 'san-francisco', 'San Francisco'],
  ['940', 'bay-area', 'palo-alto', 'Palo Alto'],
  ['943', 'bay-area', 'palo-alto', 'Palo Alto'],
  ['944', 'bay-area', 'palo-alto', 'Palo Alto'],
  ['945', 'bay-area'],
  ['94536', 'bay-area', 'fremont', 'Fremont'],
  ['94537', 'bay-area', 'fremont', 'Fremont'],
  ['94538', 'bay-area', 'fremont', 'Fremont'],
  ['94539', 'bay-area', 'fremont', 'Fremont'],
  ['94555', 'bay-area', 'fremont', 'Fremont'],
  ['94595', 'bay-area', 'walnut-creek', 'Walnut Creek'],
  ['94596', 'bay-area', 'walnut-creek', 'Walnut Creek'],
  ['94597', 'bay-area', 'walnut-creek', 'Walnut Creek'],
  ['94598', 'bay-area', 'walnut-creek', 'Walnut Creek'],
  ['946', 'bay-area', 'oakland', 'Oakland'],
  ['947', 'bay-area', 'oakland', 'Oakland'],
  ['948', 'bay-area', 'oakland', 'Oakland'],
  ['950', 'bay-area', 'san-jose', 'San Jose'],
  ['951', 'bay-area', 'san-jose', 'San Jose'],
  ['956', 'central-valley', 'sacramento', 'Sacramento'],
  ['957', 'central-valley', 'sacramento', 'Sacramento'],
  ['958', 'central-valley', 'sacramento', 'Sacramento'],
  ['952', 'central-valley', 'stockton', 'Stockton'],
  ['953', 'central-valley', 'modesto', 'Modesto'],
  ['936', 'central-valley', 'fresno', 'Fresno'],
  ['937', 'central-valley', 'fresno', 'Fresno'],
  ['932', 'central-valley', 'visalia', 'Visalia'],
  ['933', 'central-valley', 'bakersfield', 'Bakersfield'],
];

const byLongestPrefix = [...rules].sort((a, b) => b[0].length - a[0].length);

export const isValidZip = (zip: string) => /^\d{5}$/.test(zip);

export function lookupZip(zip: string): ServiceAreaMatch | null {
  if (!isValidZip(zip)) return null;
  const rule = byLongestPrefix.find(([prefix]) => zip.startsWith(prefix));
  if (!rule) return null;
  const [, region, slug, name] = rule;
  return slug && name ? { region, city: { slug, name } } : { region };
}

export const serviceAreaCitySlugs = () => [
  ...new Set(rules.flatMap(([, , slug]) => (slug ? [slug] : []))),
];
