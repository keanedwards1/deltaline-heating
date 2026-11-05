import { atom } from 'nanostores';
import {
  DEFAULT_REGION,
  isRegionSlug,
  regionMeta,
  telHref,
  type RegionSlug,
} from '@/data/regionMeta';

export const REGION_KEY = 'deltaline-region';

export const $region = atom<RegionSlug>(DEFAULT_REGION);

function applyRegion(region: RegionSlug) {
  document.documentElement.dataset.region = region;
  const { phone } = regionMeta[region];
  document.querySelectorAll<HTMLAnchorElement>('a[data-sms-link]').forEach((link) => {
    link.href = telHref(phone).replace('tel:', 'sms:');
  });
  document
    .querySelectorAll<HTMLAnchorElement>('a[data-phone-link]:not([data-phone-fixed])')
    .forEach((link) => {
      link.href = telHref(phone);
      const label = link.querySelector('[data-phone-text]');
      if (label) label.textContent = phone;
    });
}

export function setRegion(region: RegionSlug) {
  $region.set(region);
  applyRegion(region);
  try {
    localStorage.setItem(REGION_KEY, region);
  } catch {
    // Private windows can block storage. The choice still applies to this page.
  }
}

export function initRegion() {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(REGION_KEY);
  } catch {
    // Fall through to the default region.
  }
  const region = isRegionSlug(stored) ? stored : DEFAULT_REGION;
  $region.set(region);
  applyRegion(region);
}
