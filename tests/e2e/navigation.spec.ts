import { expect, test } from '@playwright/test';
import { hydrated } from './helpers';

test.describe('desktop navigation', () => {
  test.skip(({ isMobile }) => isMobile, 'Desktop header only');

  test('mega menus work from the keyboard', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'Services' });
    await trigger.focus();
    await page.keyboard.press('Enter');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');

    await page.keyboard.press('ArrowDown');
    await expect(page.locator('#menu-services a').first()).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toBeFocused();
  });

  test('hovering then clicking keeps a mega menu open', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'Services' });
    await trigger.hover();
    await expect(page.locator('#menu-services')).toBeVisible();
    await trigger.click();
    await expect(page.locator('#menu-services')).toBeVisible();

    await page
      .getByRole('link', { name: /Heat Pumps/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/services\/heat-pumps/);
  });

  test('a second click closes a mega menu', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: 'Locations' });
    await trigger.click();
    await expect(page.locator('#menu-locations')).toBeVisible();
    await trigger.click();
    await expect(page.locator('#menu-locations')).toBeHidden();
  });

  test('moving between menus leaves the new one open', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Services' }).hover();
    await page.getByRole('button', { name: 'Locations' }).hover();
    await page.waitForTimeout(300);
    await expect(page.locator('#menu-locations')).toBeVisible();
    await expect(page.locator('#menu-services')).toBeHidden();
  });

  test('region switch updates phone number and offer copy', async ({ page }) => {
    await page.goto('/');
    await hydrated(page.getByLabel('Your area:').first());
    await page.getByLabel('Your area:').first().selectOption('central-valley');
    await expect(page.locator('header [data-phone-text]').first()).toHaveText('(209) 555-0167');
    await expect(page.getByText('Tule fog cold snap')).toBeVisible();

    await page.reload();
    await expect(page.locator('header [data-phone-text]').first()).toHaveText('(209) 555-0167');
  });

  test('region-specific offers follow the selection', async ({ page }) => {
    await page.goto('/offers');
    await expect(page.getByText('On a new ductless system')).toBeVisible();
    await hydrated(page.getByLabel('Your area:').first());
    await page.getByLabel('Your area:').first().selectOption('central-valley');
    await expect(page.getByText('On a new ductless system')).toBeHidden();
    await expect(page.getByText('On a full system replacement')).toBeVisible();
  });
});

test.describe('mobile navigation', () => {
  test.skip(({ isMobile }) => !isMobile, 'Mobile menu only');

  test('opens the menu and reaches a city page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.getByRole('dialog', { name: 'Menu' });
    await menu.getByText('Locations', { exact: true }).click();
    await menu.getByRole('link', { name: 'Fresno' }).click();
    await expect(page).toHaveURL(/\/locations\/central-valley\/fresno/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Fresno');
  });

  test('keeps call and book actions on screen', async ({ page }) => {
    await page.goto('/services/ac-repair');
    await page.evaluate(() => window.scrollTo(0, 2000));
    await expect(page.locator('a[data-phone-location="mobile-bar"]')).toBeInViewport();
  });
});

test('ZIP check selects the region and links to booking', async ({ page }) => {
  await page.goto('/');
  const hero = page.locator('main');
  await hydrated(hero.getByLabel(/Enter your ZIP/));
  await hero.getByLabel(/Enter your ZIP/).fill('93721');
  await hero.getByRole('button', { name: 'Check my ZIP' }).click();
  await expect(hero.getByText('Good news: we serve Fresno.')).toBeVisible();
  await expect(hero.getByRole('link', { name: 'See open times' })).toHaveAttribute(
    'href',
    '/book?zip=93721',
  );
});
