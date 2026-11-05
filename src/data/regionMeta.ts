/** Small enough to ship to the browser. Long-form region content stays in regions.ts. */
export type RegionSlug = 'bay-area' | 'central-valley';

export const DEFAULT_REGION: RegionSlug = 'bay-area';

export const regionMeta: Record<RegionSlug, { shortName: string; phone: string }> = {
  'bay-area': { shortName: 'Bay Area', phone: '(415) 555-0142' },
  'central-valley': { shortName: 'Central Valley', phone: '(209) 555-0167' },
};

export const isRegionSlug = (value: unknown): value is RegionSlug =>
  value === 'bay-area' || value === 'central-valley';

export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, '')}`;
