import { offers, type Offer } from '@/data/offers';
import type { RegionSlug } from '@/data/regionMeta';

export type OfferStatus = 'ok' | 'expired' | 'wrong-region' | 'unknown';

/** YYYY-MM-DD in Pacific time, so an offer lasts until the end of its final day in California. */
export const pacificDate = (now: Date) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(now);

export const isOfferActive = (offer: Pick<Offer, 'expiresOn'>, now: Date) =>
  pacificDate(now) <= offer.expiresOn;

export function offerStatus(id: string, region: RegionSlug | undefined, now: Date): OfferStatus {
  const offer = offers.find((item) => item.id === id);
  if (!offer) return 'unknown';
  if (!isOfferActive(offer, now)) return 'expired';
  if (region && !offer.regions.includes(region)) return 'wrong-region';
  return 'ok';
}

export const activeOffers = (now: Date, region?: RegionSlug) =>
  offers.filter(
    (offer) => isOfferActive(offer, now) && (!region || offer.regions.includes(region)),
  );
