import { expect, test, type Page } from '@playwright/test';
import { hydrated } from './helpers';

async function chooseSlotAndDetails(page: Page, confirm: string) {
  await page.locator('input[name="slot"]:not(:disabled)').first().check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('First name').fill('Sam');
  await page.getByLabel('Last name').fill('Lee');
  await page.getByLabel('Mobile phone').fill('4155550100');
  await page.getByLabel('Email').fill('sam@example.com');
  await page.getByLabel('Street address').fill('1 Example St');
  await page.getByRole('button', { name: confirm }).click();
  await expect(page).toHaveURL(/\/book\/confirmed/);
}

test.describe('urgent', () => {
  test('gas smell on the homepage leads with a phone call', async ({ page }) => {
    await page.goto('/');
    const chip = page.getByRole('button', { name: 'Gas or burning smell' });
    await chip.scrollIntoViewIfNeeded();
    await hydrated(chip);
    await chip.click();
    await expect(page.getByRole('alert')).toContainText('leave your home now');
    await expect(page.getByRole('link', { name: /^Call \(/ })).toHaveAttribute('href', /^tel:/);
    await page.getByRole('link', { name: /Request a callback/ }).click();
    await expect(page.getByRole('heading', { name: 'Please call us for this one' })).toBeVisible();
    await expect(page.getByLabel('ZIP code')).toHaveCount(0);
  });

  test('emergency service page puts the phone first, and a callback works', async ({ page }) => {
    await page.goto('/services/emergency-service');
    await expect(page.locator('.hero-copy a.btn-primary')).toHaveAttribute('href', /^tel:/);
    await page.getByRole('link', { name: 'Request a callback' }).first().click();
    await page.getByLabel('Full name').fill('Sam Lee');
    await page.getByLabel('Phone').fill('4155550100');
    await page.getByLabel('Phone').press('Enter');
    await expect(page.getByRole('status')).toContainText('call you back');
  });
});

test('repair: service page to confirmation shows the fee and next steps', async ({ page }) => {
  await page.goto('/services/ac-repair');
  await page
    .getByRole('link', { name: /Book service/ })
    .nth(1)
    .click();
  await hydrated(page.getByLabel('ZIP code'));
  await page.getByLabel('ZIP code').fill('94607');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByLabel('Your booking')).toContainText('$99');
  await chooseSlotAndDetails(page, 'Confirm booking');
  await expect(page.getByRole('heading', { name: /You’re booked in, Sam/ })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Add to calendar' })).toHaveAttribute(
    'href',
    /text\/calendar/,
  );
  await expect(page.getByText('Before we arrive')).toBeVisible();
});

test('estimate: new system gets free-estimate wording throughout', async ({ page }) => {
  await page.goto('/services/heat-pumps');
  await page
    .getByRole('link', { name: /Get a free estimate/ })
    .first()
    .click();
  await hydrated(page.getByLabel('ZIP code'));
  await page.getByLabel('ZIP code').fill('95814');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { name: 'Tell us about your project' })).toBeVisible();
  await page.getByLabel('Home size').selectOption('Over 2,500 sq ft');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByLabel('Your booking')).toContainText('Free, with no obligation');
  await chooseSlotAndDetails(page, 'Book my free estimate');
  await expect(page.getByText('Estimate booked')).toBeVisible();
  await expect(page.getByRole('link', { name: 'financing options' })).toBeVisible();
});

test('estimator carries its answers into booking', async ({ page }) => {
  await page.goto('/repair-or-replace');
  await hydrated(page.locator('#est-age'));
  await page.getByRole('link', { name: 'Get both prices' }).click();
  await hydrated(page.getByLabel('ZIP code'));
  await page.getByLabel('ZIP code').fill('94102');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByLabel('Your booking')).toContainText('11 years');
  await expect(page.getByLabel('Your booking')).toContainText('$400');
});

test.describe('offers', () => {
  test('a Bay Area offer is refused for a Valley ZIP, with an alternative', async ({ page }) => {
    await page.goto('/book?zip=93721&offer=ductless-bay&service=ductless-mini-splits');
    const summary = page.getByLabel('Your booking');
    await expect(summary).toContainText('isn’t available in the Central Valley');
    await summary.getByRole('button', { name: /instead/ }).click();
    await expect(summary).not.toContainText('isn’t available');
    await expect(summary).toContainText('Offer');
  });

  test('expired offers disappear everywhere and booking says so', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2028-01-15T20:00:00Z'));
    await page.goto('/offers');
    await expect(page.getByRole('link', { name: 'Claim offer' }).first()).toBeHidden();
    await expect(page.getByText('No offers are running right now')).toBeVisible();

    await page.goto('/book?zip=94102&offer=furnace-tune-up&service=hvac-maintenance');
    await expect(page.getByLabel('Your booking')).toContainText('That offer has ended');
  });

  test('a live offer reaches the summary from the banner', async ({ page }) => {
    await page.goto('/offers');
    await page.getByRole('link', { name: 'Claim offer' }).first().click();
    await expect(page.getByLabel('Your booking')).toContainText('Winter furnace tune-up');
  });
});

test.describe('local', () => {
  test('city page to local service to booking keeps the city', async ({ page }) => {
    await page.goto('/locations/central-valley/fresno');
    await page.getByRole('link', { name: /AC Repair in Fresno/ }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('AC Repair in Fresno');
    await expect(page.locator('.hero-copy')).toContainText('(209) 555-0167');
    await page
      .locator('.hero-copy')
      .getByRole('link', { name: /Book service/ })
      .click();
    await expect(
      page.getByRole('heading', { name: 'Where in Fresno do you need us?' }),
    ).toBeVisible();
    await expect(page.getByLabel('Your booking')).toContainText('AC Repair');
  });

  test('radiant heating is hidden in the Valley', async ({ page }) => {
    await page.goto('/locations/central-valley');
    await expect(page.locator('main').getByRole('link', { name: /Radiant Heating/ })).toHaveCount(
      0,
    );
    await page.goto('/book?zip=93721&service=radiant-heating');
    await expect(page.getByText('isn’t offered in the Central Valley')).toBeVisible();
  });
});

test('financing calculator leads to an estimate', async ({ page }) => {
  await page.goto('/financing');
  const cost = page.locator('#fin-cost');
  await cost.scrollIntoViewIfNeeded();
  await hydrated(cost);
  await expect(page.getByText('Example monthly payment')).toBeVisible();
  await page.getByText('120 months').click();
  await expect(page.getByText(/over 120 months/)).toBeVisible();
  await page.getByRole('link', { name: 'Get a real quote' }).click();
  await expect(page).toHaveURL(/service=ac-installation/);
});

test('out-of-area ZIP captures the lead, and another ZIP can be tried', async ({ page }) => {
  await page.goto('/book?zip=90210');
  await expect(page.getByRole('heading', { name: /don’t reach 90210/ })).toBeVisible();
  await page.getByRole('button', { name: 'Try a different ZIP' }).click();
  await expect(page.getByLabel('ZIP code')).toBeVisible();
});

test('booking survives a refresh', async ({ page }) => {
  await page.goto('/book');
  await hydrated(page.getByLabel('ZIP code'));
  await page.getByLabel('ZIP code').fill('94607');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('radio', { name: /AC Repair/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('input[name="slot"]').first()).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'When works for you?' })).toBeVisible();
  await expect(page.getByLabel('Your booking')).toContainText('AC Repair');
});

test('pay my bill finds an invoice without asking for card details', async ({ page }) => {
  await page.goto('/pay');
  await hydrated(page.getByLabel('Invoice number'));
  await page.getByLabel('Invoice number').fill('NOPE-1');
  await page.getByLabel('Service ZIP code').fill('94102');
  await page.getByRole('button', { name: 'Find my invoice' }).click();
  await expect(page.getByRole('alert')).toContainText('couldn’t find');
  await page.getByLabel('Invoice number').fill('DL-1001');
  await page.getByRole('button', { name: 'Find my invoice' }).click();
  await expect(page.getByRole('status').first()).toContainText('Demo mode');
  await expect(page.locator('input[autocomplete^="cc-"]')).toHaveCount(0);
});

test('careers: role page prefills the application', async ({ page }) => {
  await page.goto('/careers');
  await page.getByRole('link', { name: /Install Lead/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Install Lead');
  await page.getByRole('link', { name: 'Apply now' }).click();
  await hydrated(page.getByLabel('Full name'));
  await expect(page.getByLabel('Tell us about your experience')).toHaveValue(/Install Lead/);
  await page.getByLabel('Full name').fill('Sam Lee');
  await page.getByLabel('Phone').fill('4155550100');
  await page.getByLabel('Email').fill('sam@example.com');
  await page.getByRole('button', { name: 'Send application' }).click();
  await expect(page.getByRole('status')).toContainText('Thanks for applying');
});

test('contact page routes each need', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.getByRole('link', { name: /Pay a bill/ })).toHaveAttribute('href', '/pay');
  await expect(page.getByRole('link', { name: /Get a quote on a new system/ })).toHaveAttribute(
    'href',
    /ac-installation/,
  );
  await expect(page.locator('a[data-phone-location="contact-urgent"]')).toBeVisible();
});

test('FAQ search narrows results and helps when nothing matches', async ({ page }) => {
  await page.goto('/faq');
  await hydrated(page.getByLabel('Search our answers'));
  await page.getByLabel('Search our answers').fill('permit');
  await expect(page.getByText(/answers? found/)).toBeVisible();
  await page.getByLabel('Search our answers').fill('zzzz');
  await expect(page.getByRole('link', { name: 'Ask us directly' })).toBeVisible();
});

test('FAQ cards open and close again', async ({ page }) => {
  await page.goto('/faq');
  const card = page.locator('details.faq').first();
  const answer = card.locator('p');
  await expect(answer).toBeHidden();
  await card.locator('summary').click();
  await expect(answer).toBeVisible();
  await card.locator('summary').click();
  await expect(answer).toBeHidden();
});

test('every conversion page keeps a way to call or book in view', async ({ page, isMobile }) => {
  for (const path of ['/pricing', '/warranties', '/locations/bay-area/oakland/heat-pumps']) {
    await page.goto(path);
    const action = isMobile
      ? page.locator('a[data-phone-location="mobile-bar"]')
      : page.locator('#site-header').getByRole('link', { name: 'Book service' });
    await expect(action, path).toBeInViewport();
  }
});
