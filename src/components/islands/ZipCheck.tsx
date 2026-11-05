import { useId, useState, type SyntheticEvent } from 'react';
import { regionMeta, telHref } from '@/data/regionMeta';
import { track } from '@/lib/analytics';
import { setRegion } from '@/lib/region';
import { isValidZip, lookupZip, type ServiceAreaMatch } from '@/lib/serviceArea';

type Result =
  | { kind: 'idle' }
  | { kind: 'in'; zip: string; match: ServiceAreaMatch }
  | { kind: 'out'; zip: string };

export default function ZipCheck({ cta = 'Check my ZIP' }: { cta?: string }) {
  const id = useId();
  const [zip, setZip] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result>({ kind: 'idle' });

  function onSubmit(event: SyntheticEvent) {
    event.preventDefault();
    if (!isValidZip(zip)) {
      setError('Enter a 5-digit ZIP code');
      setResult({ kind: 'idle' });
      return;
    }
    setError('');
    const match = lookupZip(zip);
    if (match) {
      setRegion(match.region);
      setResult({ kind: 'in', zip, match });
      track({ name: 'zip_check', result: 'in_area', region: match.region });
    } else {
      setResult({ kind: 'out', zip });
      track({ name: 'zip_check', result: 'out_of_area' });
    }
  }

  return (
    <div className="rounded-lg bg-white p-4 text-ink shadow-lift sm:p-5">
      <form action="/book" method="get" onSubmit={onSubmit} noValidate>
        <label htmlFor={id} className="field-label">
          Enter your ZIP to see if we can come today
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id={id}
            name="zip"
            className="field num sm:flex-1"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            placeholder="e.g. 94607"
            value={zip}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            onChange={(event) => {
              setZip(event.target.value.replace(/\D/g, ''));
              setResult({ kind: 'idle' });
            }}
          />
          <button type="submit" className="btn btn-primary">
            {cta}
          </button>
        </div>
        {error && (
          <p id={`${id}-error`} className="field-error">
            {error}
          </p>
        )}
      </form>
      <div aria-live="polite">
        {result.kind === 'in' && (
          <div className="mt-3 rounded-md bg-success-soft p-3">
            <p className="font-bold text-success">
              Good news: we serve{' '}
              {result.match.city?.name ?? regionMeta[result.match.region].shortName}.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a className="btn btn-secondary" href={`/book?zip=${result.zip}`}>
                See open times
              </a>
              <a
                className="link num"
                data-phone-fixed
                href={telHref(regionMeta[result.match.region].phone)}
              >
                or call {regionMeta[result.match.region].phone}
              </a>
            </div>
          </div>
        )}
        {result.kind === 'out' && (
          <div className="mt-3 rounded-md bg-amber-100 p-3">
            <p className="font-bold">We don’t cover {result.zip} yet.</p>
            <a className="link" href={`/book?zip=${result.zip}`}>
              Tell us where you are and we’ll let you know if that changes
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
