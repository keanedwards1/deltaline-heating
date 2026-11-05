import { pacificDate } from '@/lib/offers';
import { lookupZip } from '@/lib/serviceArea';
import type { Providers, TimeSlot } from '../types';

const WINDOWS = [
  { id: 'am', window: '8am to 11am', startHour: 8, endHour: 11 },
  { id: 'mid', window: '11am to 2pm', startHour: 11, endHour: 14 },
  { id: 'pm', window: '2pm to 5pm', startHour: 14, endHour: 17 },
];
const DAYS_SHOWN = 5;

const reference = (prefix: string) =>
  `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

/** Deterministic per date, so a slot doesn't vanish between loading the list and booking it. */
export function buildSlots(from: Date): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const day = new Date(from);
  for (let shown = 0; shown < DAYS_SHOWN; day.setDate(day.getDate() + 1)) {
    const label = day.toLocaleDateString('en-US', {
      timeZone: 'America/Los_Angeles',
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
    if (label.startsWith('Sun')) continue;
    const date = pacificDate(day);
    WINDOWS.forEach(({ id, window, startHour, endHour }, index) => {
      slots.push({
        id: `${date}-${id}`,
        date,
        label,
        window,
        startHour,
        endHour,
        available: (Number(date.slice(-2)) + index) % 4 !== 0,
      });
    });
    shown += 1;
  }
  return slots;
}

export const mockProviders: Providers = {
  name: 'mock',
  booking: {
    getAvailability: async () => buildSlots(new Date()),
    createBooking: async () => ({ reference: reference('DL') }),
  },
  leads: {
    submitLead: async () => ({ reference: reference('LD') }),
  },
  payments: {
    // Demo rule so both outcomes can be tested: invoice numbers starting DL are found.
    findInvoice: async ({ invoice }) =>
      /^DL/i.test(invoice) ? { paymentUrl: '/pay', live: false } : null,
  },
  serviceArea: {
    lookup: async (zip) => lookupZip(zip),
  },
};
