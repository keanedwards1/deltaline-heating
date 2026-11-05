import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { regionMeta, telHref, DEFAULT_REGION } from '@/data/regionMeta';
import type { InvoiceResult } from '@/integrations/types';
import { track } from '@/lib/analytics';
import { payLookupSchema, type PayLookupInput } from '@/lib/schemas';

type Status = 'idle' | 'not-found' | 'failed';

export default function PayBill() {
  const [invoice, setInvoice] = useState<InvoiceResult | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PayLookupInput>({ resolver: zodResolver(payLookupSchema) });
  const phone = regionMeta[DEFAULT_REGION].phone;

  async function onSubmit(values: PayLookupInput) {
    setStatus('idle');
    setInvoice(null);
    try {
      const response = await fetch('/api/pay', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (response.status === 404) {
        setStatus('not-found');
        track({ name: 'bill_lookup', result: 'not_found' });
        return;
      }
      if (!response.ok) throw new Error(`Lookup failed: ${response.status}`);
      setInvoice((await response.json()) as InvoiceResult);
      track({ name: 'bill_lookup', result: 'found' });
    } catch {
      setStatus('failed');
    }
  }

  if (invoice) {
    return invoice.live ? (
      <a className="btn btn-primary" href={invoice.paymentUrl}>
        Continue to secure payment
      </a>
    ) : (
      <p role="status" className="rounded-sm bg-amber-100 p-4 font-semibold">
        Demo mode: we found this invoice. Once payments are connected, this step opens your secure
        payment page.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="pay-invoice" className="field-label">
          Invoice number
        </label>
        <input
          id="pay-invoice"
          className="field"
          autoComplete="off"
          aria-invalid={Boolean(errors.invoice)}
          {...register('invoice')}
        />
        {errors.invoice && <p className="field-error">{errors.invoice.message}</p>}
      </div>
      <div>
        <label htmlFor="pay-zip" className="field-label">
          Service ZIP code
        </label>
        <input
          id="pay-zip"
          className="field num"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={5}
          aria-invalid={Boolean(errors.zip)}
          {...register('zip')}
        />
        {errors.zip && <p className="field-error">{errors.zip.message}</p>}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full sm:w-auto">
          {isSubmitting ? 'Finding your invoice…' : 'Find my invoice'}
        </button>
        {status === 'not-found' && (
          <p role="alert" className="field-error">
            We couldn’t find that invoice. Check the number on your receipt, or call{' '}
            <a className="underline" href={telHref(phone)}>
              {phone}
            </a>
            .
          </p>
        )}
        {status === 'failed' && (
          <p role="alert" className="field-error">
            Online payment is unavailable right now. Please call{' '}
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
