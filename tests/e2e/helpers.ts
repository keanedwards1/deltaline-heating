import { expect, type Locator } from '@playwright/test';

/** Astro removes the `ssr` attribute from an island once it has hydrated. */
export async function hydrated(locator: Locator) {
  const island = locator.locator('xpath=ancestor::astro-island[1]');
  await expect(island).not.toHaveAttribute('ssr', /.*/);
}
