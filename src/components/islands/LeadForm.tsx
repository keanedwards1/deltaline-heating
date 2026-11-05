import { zodResolver } from '@hookform/resolvers/zod';
import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import { regionMeta, telHref, DEFAULT_REGION } from '@/data/regionMeta';
import { track } from '@/lib/analytics';
import { leadSchema } from '@/lib/schemas';

type LeadFormInput = z.input<typeof leadSchema>;
type LeadFormOutput = z.output<typeof leadSchema>;

interface Props {
  type: LeadFormOutput['type'];
  submitLabel?: string;
  messageLabel?: string;
  zip?: string;
  message?: string;
  successMessage?: string;
  /** Name and phone only, for quick callback requests. */
  compact?: boolean;
}

const defaultSuccess: Record<LeadFormOutput['type'], string> = {
  contact: 'Thanks! We reply within one business day. If it’s urgent, please call us.',
  estimate: 'Thanks! A comfort advisor will call within one business day.',
  careers: 'Thanks for applying! Our hiring team will be in touch within a week.',
  'out-of-area': 'Thanks! We’ll contact you if we start serving your area.',
  callback:
    'Thanks! We’ll call you back as soon as we can, usually within 30 minutes during office hours.',
};

export default function LeadForm({
  type,
  submitLabel = 'Send message',
  messageLabel = 'How can we help?',
  zip = '',
  message = '',
  successMessage,
  compact = false,
}: Props) {
  const id = useId();
  const [status, setStatus] = useState<'idle' | 'sent' | 'failed'>('idle');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormInput, unknown, LeadFormOutput>({
    resolver: zodResolver(leadSchema),
    defaultValues: { type, zip, message, smsConsent: false },
  });
  const phone = regionMeta[DEFAULT_REGION].phone;

  async function onSubmit(values: LeadFormOutput) {
    setStatus('idle');
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Lead failed: ${response.status}`);
      setStatus('sent');
      track({ name: 'lead_submit', type });
    } catch {
      setStatus('failed');
    }
  }

  if (status === 'sent') {
    return (
      <p role="status" className="rounded-md bg-success-soft p-4 font-bold text-success">
        {successMessage ?? defaultSuccess[type]}
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={`grid gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}
    >
      <input type="hidden" {...register('type')} />
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Company
          <input tabIndex={-1} autoComplete="off" {...register('company')} />
        </label>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-name`} className="field-label">
          Full name
        </label>
        <input
          id={`${id}-name`}
          className="field"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          {...register('name')}
        />
        {errors.name && <p className="field-error">{errors.name.message}</p>}
      </div>
      <div className={compact ? 'sm:col-span-2' : undefined}>
        <label htmlFor={`${id}-phone`} className="field-label">
          Phone
        </label>
        <input
          id={`${id}-phone`}
          className="field"
          type="tel"
          autoComplete="tel"
          aria-invalid={Boolean(errors.phone)}
          {...register('phone')}
        />
        {errors.phone && <p className="field-error">{errors.phone.message}</p>}
      </div>
      {!compact && (
        <>
          <div>
            <label htmlFor={`${id}-email`} className="field-label">
              Email
            </label>
            <input
              id={`${id}-email`}
              className="field"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              {...register('email')}
            />
            {errors.email && <p className="field-error">{errors.email.message}</p>}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor={`${id}-message`} className="field-label">
              {messageLabel}
            </label>
            <textarea id={`${id}-message`} className="field min-h-28" {...register('message')} />
          </div>
          <label className="flex items-start gap-2.5 text-sm text-ink-soft sm:col-span-2">
            <input
              type="checkbox"
              className="mt-0.5 size-5 accent-blue-700"
              {...register('smsConsent')}
            />
            <span>
              Optional: text me about this request. Message and data rates may apply. Reply STOP to
              opt out. Consent isn’t required to use our services.
            </span>
          </label>
        </>
      )}
      <div className="sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full sm:w-auto">
          {isSubmitting ? 'Sending…' : submitLabel}
        </button>
        {status === 'failed' && (
          <p role="alert" className="field-error">
            We couldn’t send that. Please call{' '}
            <a className="underline" href={telHref(phone)}>
              {phone}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
