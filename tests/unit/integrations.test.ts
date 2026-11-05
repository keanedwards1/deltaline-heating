import { describe, expect, it } from 'vitest';
import { getProviders } from '@/integrations';
import { buildSlots } from '@/integrations/mock';
import { toServiceTitanBooking } from '@/integrations/servicetitan';
import { IntegrationNotConfiguredError } from '@/integrations/types';

const stEnv = {
  INTEGRATION_PROVIDER: 'servicetitan',
  SERVICETITAN_CLIENT_ID: 'id',
  SERVICETITAN_CLIENT_SECRET: 'secret',
  SERVICETITAN_APP_KEY: 'key',
  SERVICETITAN_TENANT_ID: 'tenant',
};

describe('getProviders', () => {
  it('defaults to mock with an empty environment', () => {
    expect(getProviders({}).name).toBe('mock');
  });

  it('selects ServiceTitan from the environment alone', () => {
    expect(getProviders(stEnv).name).toBe('servicetitan');
  });

  it('names the missing variables when ServiceTitan is misconfigured', () => {
    expect(() => getProviders({ INTEGRATION_PROVIDER: 'servicetitan' })).toThrow(
      /SERVICETITAN_APP_KEY|appKey/,
    );
  });

  it('rejects an unknown provider', () => {
    expect(() => getProviders({ INTEGRATION_PROVIDER: 'other' })).toThrow(/Unknown/);
  });

  it('reports unimplemented ServiceTitan calls with the expected error type', async () => {
    await expect(
      getProviders(stEnv).booking.getAvailability({ zip: '94102', service: 'ac-repair' }),
    ).rejects.toBeInstanceOf(IntegrationNotConfiguredError);
  });
});

describe('mock availability', () => {
  it('skips Sundays and offers three windows over five days', () => {
    const slots = buildSlots(new Date('2026-11-07T18:00:00Z'));
    expect(slots).toHaveLength(15);
    expect(slots.some((slot) => slot.label.startsWith('Sun'))).toBe(false);
  });

  it('is stable for a given date', () => {
    const from = new Date('2026-11-05T18:00:00Z');
    expect(buildSlots(from)).toEqual(buildSlots(from));
  });
});

describe('mock payments', () => {
  it('finds demo invoices and returns no card handling', async () => {
    const { payments } = getProviders({});
    expect(await payments.findInvoice({ invoice: 'DL-1001', zip: '94102' })).toMatchObject({
      live: false,
    });
    expect(await payments.findInvoice({ invoice: 'X', zip: '94102' })).toBeNull();
  });
});

describe('toServiceTitanBooking', () => {
  it('maps a booking without losing the customer details', () => {
    const mapped = toServiceTitanBooking({
      firstName: 'Sam',
      lastName: 'Lee',
      phone: '4155550100',
      email: 'sam@example.com',
      zip: '94102',
      address: '1 Example St',
      service: 'ac-repair',
      slotId: 'd1-am',
      smsConsent: true,
    });
    expect(mapped.name).toBe('Sam Lee');
    expect(mapped.address.zip).toBe('94102');
    expect(mapped.contacts).toContainEqual({ type: 'Email', value: 'sam@example.com' });
    expect(mapped.smsConsent).toBe(true);
  });
});
