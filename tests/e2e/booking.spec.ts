import { expect, test } from '@playwright/test';
import { hydrated } from './helpers';

test('books a visit from ZIP to confirmation', async ({ page }) => {
  await page.goto('/book');
  await hydrated(page.getByLabel('ZIP code'));
  await page.getByLabel('ZIP code').fill('94607');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('radio', { name: /AC Repair/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.locator('input[name="slot"]:not(:disabled)').first().check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('First name').fill('Sam');
  await page.getByLabel('Last name').fill('Lee');
  await page.getByLabel('Mobile phone').fill('4155550100');
  await page.getByLabel('Email').fill('sam@example.com');
  await page.getByLabel('Street address').fill('1 Example St, Oakland');
  await page.getByRole('button', { name: 'Confirm booking' }).click();

  await expect(page).toHaveURL(/\/book\/confirmed/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Sam');
  await expect(page.getByText('Demo mode')).toBeVisible();
});

test('symptom picker carries its choice into booking', async ({ page }) => {
  await page.goto('/');
  const symptom = page.getByRole('button', { name: 'No heat' });
  await symptom.scrollIntoViewIfNeeded();
  await hydrated(symptom);
  await symptom.click();
  await page.getByRole('link', { name: 'Book a visit for this' }).click();
  await expect(page).toHaveURL(/service=heating-repair/);
  await expect(page.getByLabel('Your booking')).toContainText('Heating Repair');
  await expect(page.getByLabel('Your booking')).toContainText('No heat');
});

test('out-of-area ZIP goes to lead capture', async ({ page }) => {
  await page.goto('/book?zip=90210');
  await expect(page.getByRole('heading', { name: /don’t reach 90210/ })).toBeVisible();
  await page.getByLabel('Full name').fill('Sam Lee');
  await page.getByLabel('Phone').fill('4155550100');
  await page.getByLabel('Email').fill('sam@example.com');
  await page.getByRole('button', { name: 'Keep me posted' }).click();
  await expect(page.getByRole('status')).toContainText('Thanks');
});

test('ZIP form still reaches booking before JavaScript loads', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await page
    .locator('main')
    .getByLabel(/Enter your ZIP/)
    .fill('94607');
  await page.locator('main').getByRole('button', { name: 'Check my ZIP' }).click();
  await expect(page).toHaveURL(/\/book\?zip=94607/);
  await context.close();
});
