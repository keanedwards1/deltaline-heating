import type { BookingInput, LeadInput, PayLookupInput } from '@/lib/schemas';
import type { ServiceAreaMatch } from '@/lib/serviceArea';

export interface TimeSlot {
  id: string;
  date: string;
  label: string;
  window: string;
  /** 24-hour clock, used for calendar files. */
  startHour: number;
  endHour: number;
  available: boolean;
}

export interface BookingResult {
  reference: string;
}

export interface LeadResult {
  reference: string;
}

export interface BookingProvider {
  getAvailability(query: { zip: string; service: string }): Promise<TimeSlot[]>;
  createBooking(booking: BookingInput): Promise<BookingResult>;
}

export interface InvoiceResult {
  /** Where the customer pays. Always the provider's hosted page: this site never takes card details. */
  paymentUrl: string;
  live: boolean;
}

export interface PaymentProvider {
  findInvoice(lookup: PayLookupInput): Promise<InvoiceResult | null>;
}

export interface LeadProvider {
  submitLead(lead: LeadInput): Promise<LeadResult>;
}

export interface ServiceAreaProvider {
  lookup(zip: string): Promise<ServiceAreaMatch | null>;
}

export interface Providers {
  name: string;
  booking: BookingProvider;
  leads: LeadProvider;
  payments: PaymentProvider;
  serviceArea: ServiceAreaProvider;
}

export type AnalyticsEvent =
  | { name: 'call_click'; region: string; location: string }
  | { name: 'zip_check'; result: 'in_area' | 'out_of_area'; region?: string }
  | { name: 'symptom_select'; symptom: string; urgency: string }
  | { name: 'estimator_result'; verdict: string }
  | { name: 'offer_click'; offer: string }
  | { name: 'booking_step'; step: string }
  | { name: 'booking_complete'; service: string; region?: string }
  | { name: 'lead_submit'; type: string }
  | { name: 'booking_intent'; intent: string; service: string }
  | { name: 'urgent_path'; action: string }
  | { name: 'call_instead'; step: string }
  | { name: 'offer_rejected'; offer: string; reason: string }
  | { name: 'financing_estimate'; plan: string }
  | { name: 'bill_lookup'; result: string };

export interface AnalyticsProvider {
  track(event: AnalyticsEvent): void;
}

export class IntegrationNotConfiguredError extends Error {}
