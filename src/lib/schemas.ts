import { z } from 'zod';
import { isValidZip } from './serviceArea';

const phone = z
  .string()
  .trim()
  .refine(
    (value) => value.replace(/\D/g, '').replace(/^1/, '').length === 10,
    'Enter a 10-digit phone number',
  );

const zip = z.string().trim().refine(isValidZip, 'Enter a 5-digit ZIP code');

export const contactSchema = z.object({
  firstName: z.string().trim().min(1, 'Enter your first name').max(80),
  lastName: z.string().trim().min(1, 'Enter your last name').max(80),
  phone,
  email: z.email('Enter a valid email address'),
  // SMS consent must stay optional: it can't be a condition of receiving service.
  smsConsent: z.boolean().default(false),
});

export const bookingSchema = contactSchema.extend({
  zip,
  address: z.string().trim().min(5, 'Enter your street address').max(160),
  service: z.string().min(1, 'Choose what you need help with'),
  symptom: z.string().optional(),
  offer: z.string().optional(),
  notes: z.string().trim().max(1000).optional(),
  /** Answers gathered along the way, such as estimate questions or estimator results. */
  details: z.record(z.string(), z.string().max(200)).optional(),
  slotId: z.string().min(1, 'Choose a time window'),
});

export const leadTypes = ['contact', 'estimate', 'careers', 'out-of-area', 'callback'] as const;

const leadFields = z.object({
  type: z.enum(leadTypes),
  name: z.string().trim().min(2, 'Enter your name').max(120),
  phone,
  email: z.email('Enter a valid email address').optional().or(z.literal('')),
  zip: zip.optional().or(z.literal('')),
  message: z.string().trim().max(2000).optional(),
  smsConsent: z.boolean().default(false),
  // Honeypot: hidden from people, filled in by simple bots.
  company: z.string().max(0).optional(),
});

// A callback only needs a name and number, so that form can stay as short as possible.
export const leadSchema = leadFields.superRefine((lead, context) => {
  if (lead.type !== 'callback' && !lead.email) {
    context.addIssue({ code: 'custom', path: ['email'], message: 'Enter a valid email address' });
  }
});

export const payLookupSchema = z.object({
  invoice: z.string().trim().min(3, 'Enter your invoice number').max(40),
  zip,
});

export const availabilityQuerySchema = z.object({ zip, service: z.string().min(1) });

export type BookingInput = z.infer<typeof bookingSchema>;
export type LeadInput = z.infer<typeof leadSchema>;
export type PayLookupInput = z.infer<typeof payLookupSchema>;

export const contactStepSchema = bookingSchema.pick({
  firstName: true,
  lastName: true,
  phone: true,
  email: true,
  address: true,
  notes: true,
  smsConsent: true,
});

export type ContactStepInput = z.input<typeof contactStepSchema>;
export type ContactStepOutput = z.output<typeof contactStepSchema>;
