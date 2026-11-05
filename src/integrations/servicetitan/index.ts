import { lookupZip } from '@/lib/serviceArea';
import type { BookingInput, LeadInput } from '@/lib/schemas';
import { IntegrationNotConfiguredError, type Providers } from '../types';

export interface ServiceTitanConfig {
  clientId: string;
  clientSecret: string;
  appKey: string;
  tenantId: string;
}

type Env = Record<string, string | undefined>;

export function readServiceTitanConfig(env: Env): ServiceTitanConfig {
  const config = {
    clientId: env.SERVICETITAN_CLIENT_ID,
    clientSecret: env.SERVICETITAN_CLIENT_SECRET,
    appKey: env.SERVICETITAN_APP_KEY,
    tenantId: env.SERVICETITAN_TENANT_ID,
  };
  const missing = Object.entries(config)
    .filter(([, value]) => !value)
    .map(([key]) => key);
  if (missing.length) {
    throw new IntegrationNotConfiguredError(`ServiceTitan config missing: ${missing.join(', ')}`);
  }
  return config as ServiceTitanConfig;
}

/**
 * Field mappings from our payloads. Names are a starting point: confirm them against
 * the current ServiceTitan API reference and the tenant's business units and campaigns.
 */
export const toServiceTitanBooking = (booking: BookingInput) => ({
  source: 'website',
  name: `${booking.firstName} ${booking.lastName}`,
  summary: [
    booking.service,
    booking.symptom,
    booking.notes,
    ...Object.entries(booking.details ?? {}).map(([key, value]) => `${key}: ${value}`),
  ]
    .filter(Boolean)
    .join(' | '),
  contacts: [
    { type: 'MobilePhone', value: booking.phone },
    { type: 'Email', value: booking.email },
  ],
  address: { street: booking.address, zip: booking.zip, state: 'CA', country: 'USA' },
  externalId: booking.slotId,
  smsConsent: booking.smsConsent,
});

export const toServiceTitanLead = (lead: LeadInput) => ({
  source: 'website',
  name: lead.name,
  summary: `${lead.type}: ${lead.message ?? ''}`.trim(),
  contacts: [
    { type: 'MobilePhone', value: lead.phone },
    { type: 'Email', value: lead.email },
  ],
  zip: lead.zip,
});

const notConnected = (operation: string) =>
  new IntegrationNotConfiguredError(`ServiceTitan ${operation} is not connected yet`);

/** Stub: implement each method with authenticated API calls. See src/integrations/README.md. */
export function createServiceTitanProviders(env: Env): Providers {
  readServiceTitanConfig(env);
  return {
    name: 'servicetitan',
    booking: {
      getAvailability: async () => {
        throw notConnected('availability');
      },
      createBooking: async () => {
        throw notConnected('booking');
      },
    },
    leads: {
      submitLead: async () => {
        throw notConnected('lead submission');
      },
    },
    payments: {
      findInvoice: async () => {
        throw notConnected('invoice lookup');
      },
    },
    serviceArea: {
      lookup: async (zip) => lookupZip(zip),
    },
  };
}
