import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

export const slots = [
  {
    id: 'd1-am',
    date: '2026-11-05',
    label: 'Thu, Nov 5',
    window: '8am to 11am',
    startHour: 8,
    endHour: 11,
    available: true,
  },
  {
    id: 'd1-pm',
    date: '2026-11-05',
    label: 'Thu, Nov 5',
    window: '2pm to 5pm',
    startHour: 14,
    endHour: 17,
    available: false,
  },
];

export const handlers = [
  http.get('*/api/availability', () => HttpResponse.json({ slots })),
  http.post('*/api/bookings', () => HttpResponse.json({ reference: 'DL-TEST' }, { status: 201 })),
  http.post('*/api/pay', async ({ request }) => {
    const { invoice } = (await request.json()) as { invoice: string };
    return invoice.startsWith('DL')
      ? HttpResponse.json({ paymentUrl: '/pay', live: false })
      : HttpResponse.json({ error: 'Not found' }, { status: 404 });
  }),
  http.post('*/api/leads', () => HttpResponse.json({ reference: 'LD-TEST' }, { status: 201 })),
];

export const server = setupServer(...handlers);
