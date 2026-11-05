import type { City } from './regions';
import { cities } from './regions';
import { getService, type Service } from './services';

export const coreServiceSlugs = [
  'ac-repair',
  'ac-installation',
  'heating-repair',
  'heat-pumps',
] as const;

export type CoreServiceSlug = (typeof coreServiceSlugs)[number];

/** Written per pairing so these stay useful local pages rather than swapped-in city names. */
export const localNotes: Record<string, Record<CoreServiceSlug, string>> = {
  'san-francisco': {
    'ac-repair':
      'Most San Francisco homes with cooling use compact ductless or rooftop units, so we carry parts for tight access and shared walls.',
    'ac-installation':
      'Adding cooling here usually means working around light wells, rear yards and neighbors, so placement and noise come first.',
    'heating-repair':
      'Wall furnaces and older gravity systems are common here, and they need a careful safety check as well as a repair.',
    'heat-pumps':
      'Mild winters suit heat pumps well in the city, and a compact unit can replace an aging wall furnace and add cooling too.',
  },
  oakland: {
    'ac-repair':
      'Hill homes run far warmer than the flats, so systems up there often fail on the same few hot afternoons each year.',
    'ac-installation':
      'Many Oakland bungalows have undersized ducts or none at all, so we check airflow before recommending central air.',
    'heating-repair':
      'Floor furnaces are still common in older Oakland homes, and many are overdue for inspection or replacement.',
    'heat-pumps':
      'Replacing a floor furnace with a heat pump can add cooling for hot hillside afternoons and smoke-season days with windows shut.',
  },
  'san-jose': {
    'ac-repair':
      'San Jose systems work through long warm summers, and many original units in postwar tracts are running on borrowed time.',
    'ac-installation':
      'Plenty of ranch homes here have attic ducts worth sealing at the same time as a new system goes in.',
    'heating-repair':
      'Cool Santa Clara Valley nights mean furnaces get regular use, and ignition faults tend to appear with the first cold week.',
    'heat-pumps':
      'Warm days and cool nights make San Jose a strong fit, especially when an old AC and furnace are both due for replacement.',
  },
  fremont: {
    'ac-repair':
      'Attic air handlers are the norm in Fremont, so we check drain lines and duct connections as part of any cooling repair.',
    'ac-installation':
      'Second floors in Fremont two-stories often run hot, so we look at zoning and returns before quoting new equipment.',
    'heating-repair':
      'Attic furnaces from the 1980s are common here, and access and venting matter as much as the failed part.',
    'heat-pumps':
      'Fremont’s mild climate suits heat pumps, and homes with solar panels can offset much of the added electric use.',
  },
  'walnut-creek': {
    'ac-repair':
      'East of the hills, a weak capacitor rarely survives the first real heat wave, and pool-side condensers collect debris quickly.',
    'ac-installation':
      'Larger Walnut Creek homes are often oversized, so a proper load calculation can mean a smaller, smoother-running system.',
    'heating-repair':
      'Inland winter nights get cold here, so we prioritize heat exchanger and safety checks on older furnaces.',
    'heat-pumps':
      'With hot summers and cool nights, a variable-speed heat pump earns its keep across most of the year in Walnut Creek.',
  },
  'palo-alto': {
    'ac-repair':
      'Quiet operation matters on Palo Alto’s closely spaced lots, so we repair with noise and clearances in mind.',
    'ac-installation':
      'Many Palo Alto homes need a plan around Eichler layouts or new-build insulation, so no two systems look alike here.',
    'heating-repair':
      'From radiant Eichlers to older ranch homes, heating here varies by street, so we confirm what you have before quoting.',
    'heat-pumps':
      'Many Palo Alto owners are moving to electric heat, and we check your panel and utility setup before recommending a system.',
  },
  sacramento: {
    'ac-repair':
      'Sacramento’s first run of triple-digit days exposes every weak motor and capacitor, so morning appointments go first.',
    'ac-installation':
      'Roof-mounted and attic equipment is common here, and sizing for peak afternoon heat keeps summer bills in check.',
    'heating-repair':
      'Winter fog brings cold, damp mornings, and flame sensor faults tend to show up with the first chilly week.',
    'heat-pumps':
      'Hot summers and moderate winters suit heat pumps in Sacramento, especially where peak-hour electric rates matter.',
  },
  stockton: {
    'ac-repair':
      'Cottonwood fluff and farm dust clog Stockton condensers, and a dirty coil is behind many summer shutdowns.',
    'ac-installation':
      'Humidity near the Delta makes correct sizing important, because oversized systems leave homes clammy.',
    'heating-repair':
      'Damp Delta winters keep furnaces busy, and ignition and flame sensor problems are the usual cold-morning calls.',
    'heat-pumps':
      'Delta breezes ease the peak heat, so a well-sized heat pump can comfortably cover Stockton’s full year.',
  },
  modesto: {
    'ac-repair':
      'Long Modesto summers put heavy hours on contactors and fan motors, so wear parts fail sooner than on the coast.',
    'ac-installation':
      'Homes from the 1950s and 60s often have undersized returns, which we correct so a new system can breathe.',
    'heating-repair':
      'Tule fog brings days of damp cold here, and older furnaces can struggle after sitting idle all summer.',
    'heat-pumps':
      'A heat pump can replace a tired AC and furnace in one job, which suits Modesto’s many aging matched systems.',
  },
  fresno: {
    'ac-repair':
      'When Fresno stays above 100°F for days, an AC failure is a health issue, so we triage homes with seniors and infants first.',
    'ac-installation':
      'Rooftop package units are common in Fresno and Clovis, and replacements need careful sizing for extreme afternoon heat.',
    'heating-repair':
      'Furnaces here sit unused for months, so dust and seized parts often cause problems on the first cold night.',
    'heat-pumps':
      'High-efficiency heat pumps are built for this heat now, and they can replace both an aging AC and furnace.',
  },
  visalia: {
    'ac-repair':
      'Agricultural dust loads Visalia coils and filters quickly, which is why a cleaning is often part of the fix.',
    'ac-installation':
      'Rural properties and long duct runs need a proper load calculation, not a replacement sized by guesswork.',
    'heating-repair':
      'Dense Tule fog can settle for days, and that steady damp chill is when failing furnaces finally quit.',
    'heat-pumps':
      'Foggy, near-freezing mornings make working defrost controls essential for heat pumps in Visalia, so we test them.',
  },
  bakersfield: {
    'ac-repair':
      'Bakersfield’s heat and dust push condenser pressure up, and compressors suffer when a dirty coil goes unnoticed.',
    'ac-installation':
      'We size for some of California’s hottest afternoons here, and replace sun-damaged line insulation at the same time.',
    'heating-repair':
      'Dry dust settles on burners and sensors over a long summer, so first-use problems are common here in the fall.',
    'heat-pumps':
      'Very hot summers and short winters mean a Bakersfield heat pump mostly cools, so high summer efficiency matters most.',
  },
};

export interface LocalPage {
  city: City;
  service: Service;
  note: string;
}

export const localPages: LocalPage[] = cities.flatMap((city) =>
  coreServiceSlugs.map((slug) => ({
    city,
    service: getService(slug)!,
    note: localNotes[city.slug]![slug],
  })),
);

export const localPath = (city: Pick<City, 'region' | 'slug'>, serviceSlug: string) =>
  `/locations/${city.region}/${city.slug}/${serviceSlug}`;

export const isCoreService = (slug: string): slug is CoreServiceSlug =>
  (coreServiceSlugs as readonly string[]).includes(slug);
