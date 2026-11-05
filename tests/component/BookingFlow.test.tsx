import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import BookingFlow from '@/components/islands/BookingFlow';
import { server } from '../msw';

const services = [
  { slug: 'ac-repair', name: 'AC Repair', blurb: 'Fix it', intent: 'repair' as const },
  { slug: 'heating-repair', name: 'Heating Repair', blurb: 'Warm it', intent: 'repair' as const },
  { slug: 'ac-installation', name: 'AC Installation', blurb: 'New', intent: 'estimate' as const },
  { slug: 'emergency-service', name: 'Emergency', blurb: 'Now', intent: 'urgent' as const },
  {
    slug: 'radiant-heating',
    name: 'Radiant',
    blurb: 'Floors',
    intent: 'repair' as const,
    regions: ['bay-area' as const],
  },
];

const setup = () =>
  render(
    <BookingFlow
      services={services}
      symptomLabels={{ 'no-heat': 'No heat' }}
      offerTitles={{ 'furnace-tune-up': '$89: Tune-up', 'ductless-bay': '$500 off ductless' }}
      cityNames={{ fresno: 'Fresno' }}
    />,
  );

const goTo = (query: string) => window.history.replaceState({}, '', `/book${query}`);

async function completeZipAndService(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('ZIP code'), '94102');
  await user.click(screen.getByRole('button', { name: 'Continue' }));
  await user.click(await screen.findByRole('radio', { name: /AC Repair/ }));
  await user.click(screen.getByRole('button', { name: 'Continue' }));
}

describe('BookingFlow', () => {
  beforeEach(() => goTo(''));

  it('blocks an invalid ZIP', async () => {
    const user = userEvent.setup();
    setup();
    await user.type(screen.getByLabelText('ZIP code'), '941');
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    expect(screen.getByText('Enter a 5-digit ZIP code')).toBeInTheDocument();
  });

  it('switches to lead capture for an out-of-area ZIP', async () => {
    const user = userEvent.setup();
    setup();
    await user.type(screen.getByLabelText('ZIP code'), '90210');
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    expect(await screen.findByText(/don’t reach 90210/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Keep me posted' })).toBeInTheDocument();
  });

  it('requires a service before moving on', async () => {
    const user = userEvent.setup();
    setup();
    await user.type(screen.getByLabelText('ZIP code'), '94102');
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await user.click(await screen.findByRole('button', { name: 'Continue' }));
    expect(screen.getByText('Choose what you need help with')).toBeInTheDocument();
  });

  it('skips to times when the URL prefills ZIP and service', async () => {
    goTo('?zip=94102&service=heating-repair&symptom=no-heat&offer=furnace-tune-up');
    setup();
    expect(await screen.findByRole('radio', { name: '8am to 11am' })).toBeInTheDocument();
    expect(screen.getByText('Heating Repair')).toBeInTheDocument();
    expect(screen.getByText('No heat')).toBeInTheDocument();
    expect(screen.getByText('$89: Tune-up')).toBeInTheDocument();
  });

  it('ignores an unknown prefilled service', async () => {
    goTo('?zip=94102&service=not-a-service');
    setup();
    expect(await screen.findByText('What do you need help with?')).toBeInTheDocument();
  });

  it('disables time windows that are not available', async () => {
    const user = userEvent.setup();
    setup();
    await completeZipAndService(user);
    expect(await screen.findByRole('radio', { name: '2pm to 5pm' })).toBeDisabled();
  });

  it('shows the phone fallback when availability fails', async () => {
    server.use(http.get('*/api/availability', () => HttpResponse.json({}, { status: 503 })));
    const user = userEvent.setup();
    setup();
    await completeZipAndService(user);
    expect(await screen.findByRole('alert')).toHaveTextContent('(415) 555-0142');
  });

  async function fillContact(user: ReturnType<typeof userEvent.setup>) {
    await user.click(await screen.findByRole('radio', { name: '8am to 11am' }));
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await user.type(await screen.findByLabelText('First name'), 'Sam');
    await user.type(screen.getByLabelText('Last name'), 'Lee');
    await user.type(screen.getByLabelText('Mobile phone'), '4155550100');
    await user.type(screen.getByLabelText('Email'), 'sam@example.com');
    await user.type(screen.getByLabelText('Street address'), '1 Example St');
  }

  it('submits the whole booking and redirects to confirmation', async () => {
    const assign = vi.fn();
    vi.stubGlobal('location', { ...window.location, search: '', assign });
    let body: Record<string, unknown> = {};
    server.use(
      http.post('*/api/bookings', async ({ request }) => {
        body = (await request.json()) as Record<string, unknown>;
        return HttpResponse.json({ reference: 'DL-TEST' }, { status: 201 });
      }),
    );
    const user = userEvent.setup();
    setup();
    await completeZipAndService(user);
    await fillContact(user);
    await user.click(screen.getByRole('button', { name: 'Confirm booking' }));

    await waitFor(() => expect(assign).toHaveBeenCalledWith('/book/confirmed'));
    expect(body).toMatchObject({
      zip: '94102',
      service: 'ac-repair',
      slotId: 'd1-am',
      smsConsent: false,
    });
    expect(JSON.parse(sessionStorage.getItem('deltaline-booking')!)).toMatchObject({
      reference: 'DL-TEST',
      service: 'AC Repair',
    });
    vi.unstubAllGlobals();
  });

  it('keeps the form and offers the phone when booking fails', async () => {
    server.use(http.post('*/api/bookings', () => HttpResponse.json({}, { status: 503 })));
    const user = userEvent.setup();
    setup();
    await completeZipAndService(user);
    await fillContact(user);
    await user.click(screen.getByRole('button', { name: 'Confirm booking' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('(415) 555-0142');
    expect(screen.getByLabelText('First name')).toHaveValue('Sam');
  });

  it('sends emergencies to the phone, not a form', async () => {
    goTo('?service=emergency-service');
    setup();
    expect(await screen.findByRole('heading', { name: /Please call us/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Call \(415\)/ })).toBeInTheDocument();
    expect(screen.queryByLabelText('ZIP code')).not.toBeInTheDocument();
  });

  it('shows safety advice and no way around it for a gas smell', async () => {
    goTo('?service=emergency-service&symptom=smell');
    setup();
    expect(await screen.findByRole('alert')).toHaveTextContent(/leave your home now/i);
    expect(screen.queryByRole('button', { name: /can wait/ })).not.toBeInTheDocument();
  });

  it('lets a non-urgent problem drop back to a regular booking', async () => {
    goTo('?service=emergency-service');
    const user = userEvent.setup();
    setup();
    await user.click(await screen.findByRole('button', { name: /can wait/ }));
    expect(await screen.findByLabelText('ZIP code')).toBeInTheDocument();
  });

  it('asks estimate questions and uses estimate wording', async () => {
    goTo('?zip=94102&service=ac-installation');
    const user = userEvent.setup();
    setup();
    expect(
      await screen.findByRole('heading', { name: 'Tell us about your project' }),
    ).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText('Home size'), 'Over 2,500 sq ft');
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    expect(
      await screen.findByRole('heading', { name: 'When should we come by?' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Free, with no obligation')).toBeInTheDocument();
    expect(screen.getByText('Over 2,500 sq ft')).toBeInTheDocument();
  });

  it('keeps a chosen service collapsed, with a way to change it', async () => {
    goTo('?zip=94102&service=ac-installation');
    const user = userEvent.setup();
    setup();
    expect(
      await screen.findByRole('heading', { name: 'Book your free estimate', level: 1 }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('radio', { name: /AC Repair/ })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Change' }));
    expect(screen.getByRole('radio', { name: /AC Repair/ })).toBeInTheDocument();
  });

  it('never tells an urgent visitor to book online', async () => {
    goTo('?service=emergency-service');
    setup();
    expect(
      await screen.findByRole('heading', { name: 'Let’s get you help now', level: 1 }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/takes about a minute/)).not.toBeInTheDocument();
  });

  it('carries estimator answers into the summary', async () => {
    goTo('?zip=94102&service=ac-repair&age=11&quote=400');
    setup();
    expect(await screen.findByText('11 years')).toBeInTheDocument();
    expect(screen.getByText('$400')).toBeInTheDocument();
  });

  it('blocks a regional offer outside its region and offers another', async () => {
    goTo('?zip=93721&service=ac-repair&offer=ductless-bay');
    const user = userEvent.setup();
    setup();
    expect(await screen.findByText(/isn’t available in the Central Valley/)).toBeInTheDocument();
    expect(screen.queryByText('$500 off ductless')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /instead/ }));
    expect(screen.queryByText(/isn’t available/)).not.toBeInTheDocument();
  });

  it('hides a Bay Area service for a Valley ZIP', async () => {
    goTo('?zip=93721&service=radiant-heating');
    setup();
    expect(await screen.findByText(/isn’t offered in the Central Valley/)).toBeInTheDocument();
    expect(screen.queryByRole('radio', { name: /Radiant/ })).not.toBeInTheDocument();
  });

  it('uses the city from a local page', async () => {
    goTo('?city=fresno&service=ac-repair');
    setup();
    expect(
      await screen.findByRole('heading', { name: 'Where in Fresno do you need us?' }),
    ).toBeInTheDocument();
  });

  it('restores progress after a refresh without storing contact details', async () => {
    const user = userEvent.setup();
    const first = setup();
    await completeZipAndService(user);
    await user.click(await screen.findByRole('radio', { name: '8am to 11am' }));
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await user.type(await screen.findByLabelText('First name'), 'Sam');
    first.unmount();

    setup();
    expect(await screen.findByLabelText('Street address')).toBeInTheDocument();
    expect(screen.getByText('AC Repair')).toBeInTheDocument();
    expect(sessionStorage.getItem('deltaline-booking-draft')).not.toContain('Sam');
  });

  it('offers a callback at any step', async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByRole('button', { name: 'Or have us call you' }));
    await user.type(screen.getByLabelText('Full name'), 'Sam Lee');
    await user.type(screen.getByLabelText('Phone'), '4155550100');
    await user.click(screen.getByRole('button', { name: 'Call me back' }));
    expect(await screen.findByRole('status')).toHaveTextContent(/call you back/);
  });
});
