import type { AnalyticsEvent, AnalyticsProvider } from '@/integrations/types';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** Pushes to the Google Tag Manager data layer. Swap this for another AnalyticsProvider if needed. */
const dataLayerProvider: AnalyticsProvider = {
  track({ name, ...properties }) {
    window.dataLayer ??= [];
    window.dataLayer.push({ event: name, ...properties });
  },
};

export const track = (event: AnalyticsEvent) => {
  if (typeof window !== 'undefined') dataLayerProvider.track(event);
};
