import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { services } from '../../src/data/services';
import { cities } from '../../src/data/regions';
import { categorySlug, postCategories, posts } from '../../src/data/posts';
import { roles } from '../../src/data/careers';
import { localPages, localPath } from '../../src/data/localPages';

const staticRoutes = [
  '/',
  '/book',
  '/book/confirmed',
  '/contact',
  '/about',
  '/reviews',
  '/faq',
  '/services',
  '/locations',
  '/locations/bay-area',
  '/locations/central-valley',
  '/offers',
  '/financing',
  '/repair-or-replace',
  '/careers',
  '/pricing',
  '/pay',
  '/warranties',
  '/blog',
  '/privacy',
  '/terms',
  '/accessibility',
];

const routes = [
  ...staticRoutes,
  ...services.map((service) => `/services/${service.slug}`),
  ...cities.map((city) => `/locations/${city.region}/${city.slug}`),
  ...posts.map((post) => `/blog/${post.slug}`),
  ...postCategories.map((category) => `/blog/category/${categorySlug(category)}`),
  ...roles.map((role) => `/careers/${role.slug}`),
  ...localPages.map(({ city, service }) => localPath(city, service.slug)),
];

test.describe('every route', () => {
  test.skip(({ isMobile }) => isMobile, 'One pass is enough');

  test('loads without errors and with only working internal links', async ({ page, request }) => {
    test.setTimeout(420_000);
    const checked = new Map<string, number>();
    const failures: string[] = [];

    for (const route of routes) {
      const errors: string[] = [];
      const onError = (error: Error) => errors.push(error.message);
      page.on('pageerror', onError);
      const response = await page.goto(route);
      expect(response?.status(), route).toBe(200);
      await expect(page.locator('h1').first(), route).toBeVisible();
      page.off('pageerror', onError);
      expect(errors, route).toEqual([]);

      const hrefs = await page
        .locator('a[href^="/"]')
        .evaluateAll((links) =>
          links.map((link) => (link.getAttribute('href') ?? '').split(/[?#]/)[0]!),
        );
      for (const href of new Set(hrefs)) {
        if (!checked.has(href)) checked.set(href, (await request.get(href)).status());
        if (checked.get(href) !== 200) failures.push(`${route} -> ${href}`);
      }
    }
    expect(failures).toEqual([]);
  });

  test('returns a real 404 for unknown pages', async ({ request }) => {
    expect((await request.get('/no-such-page')).status()).toBe(404);
  });
});

test.describe('accessibility', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  for (const route of [
    '/',
    '/book',
    '/services/ac-repair',
    '/locations/central-valley/fresno',
    '/offers',
    '/contact',
    '/pricing',
    '/pay',
    '/financing',
    '/reviews',
    '/faq',
    '/about',
    '/careers/install-lead',
    '/locations/central-valley/fresno/ac-repair',
    '/services/radiant-heating',
    '/book?service=emergency-service',
  ]) {
    test(`no serious violations on ${route}`, async ({ page }) => {
      await page.goto(route);
      await page.waitForLoadState('networkidle');
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const serious = violations.filter((item) =>
        ['serious', 'critical'].includes(item.impact ?? ''),
      );
      expect(
        serious.map((item) => `${item.id}: ${item.nodes.map((node) => node.target).join(' | ')}`),
      ).toEqual([]);
    });
  }
});

test.describe('layout', () => {
  for (const route of [
    '/',
    '/book',
    '/pricing',
    '/financing',
    '/reviews',
    '/services/ac-repair',
    '/locations/bay-area',
    '/locations/central-valley/fresno/ac-repair',
  ]) {
    test(`no horizontal scroll on ${route}`, async ({ page }) => {
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

test('all images are self-hosted and load', async ({ page, baseURL }) => {
  await page.goto('/');
  const images = page.locator('img');
  await expect(images.first()).toBeVisible();
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveJSProperty('complete', true);
    expect(
      await image.evaluate((element: HTMLImageElement) => element.naturalWidth),
    ).toBeGreaterThan(0);
    const src = await image.evaluate((element: HTMLImageElement) => element.currentSrc);
    expect(new URL(src).origin).toBe(baseURL);
  }
});

test('API endpoints validate input', async ({ request }) => {
  expect((await request.get('/api/availability?zip=abc&service=ac-repair')).status()).toBe(400);
  expect((await request.get('/api/availability?zip=90210&service=ac-repair')).status()).toBe(422);
  expect((await request.get('/api/availability?zip=94102&service=ac-repair')).status()).toBe(200);
  expect((await request.post('/api/leads', { data: { type: 'contact' } })).status()).toBe(400);
  expect((await request.post('/api/bookings', { data: {} })).status()).toBe(400);
});

test('site files expose no ServiceTitan secrets to the browser', () => {
  const example = readFileSync('.env.example', 'utf8');
  expect(example).not.toMatch(/PUBLIC_SERVICETITAN/);
});

test.describe('motion preferences', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('reduced motion turns off entrance and scroll animations', async ({ page }) => {
    await page.goto('/');
    const names = await page.evaluate(() =>
      ['.hero-copy > h1', '.hero-photo', '.hero-dial', '.scribble', '.section h2'].map(
        (selector) => getComputedStyle(document.querySelector(selector)!).animationName,
      ),
    );
    expect(names.every((name) => name === 'none')).toBe(true);
  });
});

test('content below the fold ends fully visible after scrolling to it', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('.section .card').last();
  await card.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 300));
  await expect
    .poll(() => card.evaluate((element) => Number(getComputedStyle(element).opacity)))
    .toBeGreaterThan(0.95);
});
