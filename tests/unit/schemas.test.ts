import { describe, expect, it } from 'vitest';
import { bookingSchema, leadSchema } from '@/lib/schemas';

const booking = {
  firstName: 'Sam',
  lastName: 'Lee',
  phone: '(415) 555-0100',
  email: 'sam@example.com',
  zip: '94102',
  address: '1 Example St',
  service: 'ac-repair',
  slotId: 'd1-am',
};
const lead = { type: 'contact', name: 'Sam Lee', phone: '4155550100', email: 'sam@example.com' };

describe('bookingSchema', () => {
  it('accepts a complete booking and defaults SMS consent to false', () => {
    expect(bookingSchema.parse(booking).smsConsent).toBe(false);
  });

  it('does not require SMS consent to book', () => {
    expect(bookingSchema.safeParse({ ...booking, smsConsent: false }).success).toBe(true);
  });

  it.each([
    ['phone', '555-0100'],
    ['email', 'nope'],
    ['zip', '941'],
    ['address', 'x'],
    ['slotId', ''],
  ])('rejects an invalid %s', (field, value) => {
    expect(bookingSchema.safeParse({ ...booking, [field]: value }).success).toBe(false);
  });

  it('accepts a phone with a leading country code', () => {
    expect(bookingSchema.safeParse({ ...booking, phone: '+1 415 555 0100' }).success).toBe(true);
  });
});

describe('leadSchema', () => {
  it('accepts a lead with a blank ZIP', () => {
    expect(leadSchema.safeParse({ ...lead, zip: '' }).success).toBe(true);
  });

  it('rejects a filled honeypot', () => {
    expect(leadSchema.safeParse({ ...lead, company: 'Spam LLC' }).success).toBe(false);
  });

  it('rejects unknown lead types', () => {
    expect(leadSchema.safeParse({ ...lead, type: 'other' }).success).toBe(false);
  });
});
