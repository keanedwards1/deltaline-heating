import { describe, expect, it } from 'vitest';
import { cities } from '@/data/regions';
import { isValidZip, lookupZip, serviceAreaCitySlugs } from '@/lib/serviceArea';

describe('lookupZip', () => {
  it.each([
    ['94102', 'bay-area', 'san-francisco'],
    ['94607', 'bay-area', 'oakland'],
    ['95112', 'bay-area', 'san-jose'],
    ['94538', 'bay-area', 'fremont'],
    ['94596', 'bay-area', 'walnut-creek'],
    ['94301', 'bay-area', 'palo-alto'],
    ['95814', 'central-valley', 'sacramento'],
    ['95202', 'central-valley', 'stockton'],
    ['95354', 'central-valley', 'modesto'],
    ['93721', 'central-valley', 'fresno'],
    ['93291', 'central-valley', 'visalia'],
    ['93301', 'central-valley', 'bakersfield'],
  ])('routes %s to %s / %s', (zip, region, city) => {
    const match = lookupZip(zip);
    expect(match?.region).toBe(region);
    expect(match?.city?.slug).toBe(city);
  });

  it('matches a region with no city for broad prefixes', () => {
    expect(lookupZip('94541')).toEqual({ region: 'bay-area' });
  });

  it.each(['90210', '10001', '92101'])('rejects out-of-area ZIP %s', (zip) => {
    expect(lookupZip(zip)).toBeNull();
  });

  it.each(['', '941', 'abcde', '941021'])('rejects malformed ZIP "%s"', (zip) => {
    expect(isValidZip(zip)).toBe(false);
    expect(lookupZip(zip)).toBeNull();
  });
});

describe('service area and city data', () => {
  it('points every rule at a city page that exists', () => {
    const known = new Set(cities.map((city) => city.slug));
    expect(serviceAreaCitySlugs().filter((slug) => !known.has(slug))).toEqual([]);
  });

  it('assigns each rule the same region as its city page', () => {
    const samples: Record<string, string> = {
      'san-francisco': '94102',
      oakland: '94607',
      'san-jose': '95112',
      fremont: '94538',
      'walnut-creek': '94596',
      'palo-alto': '94301',
      sacramento: '95814',
      stockton: '95202',
      modesto: '95354',
      fresno: '93721',
      visalia: '93291',
      bakersfield: '93301',
    };
    cities.forEach((city) => expect(lookupZip(samples[city.slug]!)?.region).toBe(city.region));
  });
});
