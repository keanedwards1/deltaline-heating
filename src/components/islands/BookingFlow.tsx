import { zodResolver } from '@hookform/resolvers/zod';
import { useStore } from '@nanostores/react';
import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import { useForm } from 'react-hook-form';
import { diagnosticFee, formatMoney } from '@/data/pricing';
import { regionMeta, telHref, type RegionSlug } from '@/data/regionMeta';
import type { ServiceIntent } from '@/data/services';
import { symptoms } from '@/data/symptoms';
import type { TimeSlot } from '@/integrations/types';
import { track } from '@/lib/analytics';
import { activeOffers, offerStatus } from '@/lib/offers';
import { $region, setRegion } from '@/lib/region';
import {
  contactStepSchema,
  type BookingInput,
  type ContactStepInput,
  type ContactStepOutput,
} from '@/lib/schemas';
import { isValidZip, lookupZip, type ServiceAreaMatch } from '@/lib/serviceArea';
import LeadForm from './LeadForm';

const CONFIRMATION_KEY = 'deltaline-booking';
const DRAFT_KEY = 'deltaline-booking-draft';

interface BookableService {
  slug: string;
  name: string;
  blurb: string;
  intent: ServiceIntent;
  regions?: RegionSlug[];
}

interface Props {
  services: BookableService[];
  symptomLabels: Record<string, string>;
  offerTitles: Record<string, string>;
  cityNames?: Record<string, string>;
}

type Step = 0 | 1 | 2 | 3;

/** Choices only. Contact details and the address are deliberately never saved here. */
interface Draft {
  step: Step;
  zip: string;
  service: string;
  symptom?: string;
  offer?: string;
  slotId: string;
  details: Record<string, string>;
}

const estimateQuestions = [
  {
    key: 'Home size',
    options: ['Under 1,500 sq ft', '1,500 to 2,500 sq ft', 'Over 2,500 sq ft', 'Not sure'],
  },
  {
    key: 'System age',
    options: ['Under 10 years', '10 to 15 years', 'Over 15 years', 'No system today', 'Not sure'],
  },
  {
    key: 'What’s prompting this',
    options: [
      'It stopped working',
      'It’s old or unreliable',
      'High energy bills',
      'Adding cooling or comfort',
      'Planning ahead',
    ],
  },
];

const readDraft = (): Draft | null => {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? 'null') as Draft | null;
  } catch {
    return null;
  }
};

const clearDraft = () => {
  try {
    sessionStorage.removeItem(DRAFT_KEY);
  } catch {
    // Nothing to clear if storage is blocked.
  }
};

export default function BookingFlow({
  services,
  symptomLabels,
  offerTitles,
  cityNames = {},
}: Props) {
  const region = useStore($region);
  const [step, setStepState] = useState<Step>(0);
  const [zip, setZip] = useState('');
  const [zipError, setZipError] = useState('');
  const [area, setArea] = useState<ServiceAreaMatch | null>(null);
  const [outOfArea, setOutOfArea] = useState(false);
  const [service, setService] = useState('');
  const [serviceError, setServiceError] = useState('');
  const [symptom, setSymptom] = useState<string>();
  const [offer, setOffer] = useState<string>();
  const [slots, setSlots] = useState<TimeSlot[] | null>(null);
  const [slotsFailed, setSlotsFailed] = useState(false);
  const [slotId, setSlotId] = useState('');
  const [slotError, setSlotError] = useState('');
  const [submitFailed, setSubmitFailed] = useState(false);
  const [details, setDetails] = useState<Record<string, string>>({});
  const [cityName, setCityName] = useState<string>();
  const [urgentDismissed, setUrgentDismissed] = useState(false);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [serviceLocked, setServiceLocked] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);

  const activeRegion = area?.region ?? region;
  const phone = regionMeta[activeRegion].phone;
  const selected = services.find((item) => item.slug === service);
  const serviceName = selected?.name;
  const intent: ServiceIntent = selected?.intent ?? 'repair';
  const isEstimate = intent === 'estimate';
  const slot = slots?.find((item) => item.id === slotId);
  const available = services.filter(
    (item) => !area || !item.regions || item.regions.includes(area.region),
  );
  const serviceBlocked = Boolean(selected && area && !available.includes(selected));
  const urgentSymptom = symptoms.find((item) => item.id === symptom && item.urgency === 'urgent');
  const urgent = (intent === 'urgent' || Boolean(urgentSymptom)) && !urgentDismissed;

  const steps = [
    'Your area',
    isEstimate ? 'Your project' : 'Your issue',
    'Your time',
    'Your details',
  ];
  const stepHeading: Record<Step, string> = {
    0: cityName ? `Where in ${cityName} do you need us?` : 'Where do you need service?',
    1: isEstimate ? 'Tell us about your project' : 'What do you need help with?',
    2: isEstimate ? 'When should we come by?' : 'When works for you?',
    3: isEstimate ? 'Where should we meet you?' : 'Where should we send your technician?',
  };

  const offerState = offer ? offerStatus(offer, area?.region, new Date()) : undefined;
  const validOffer = offerState === 'ok' ? offer : undefined;
  const replacementOffer = area
    ? activeOffers(new Date(), area.region).find((item) => item.id !== offer)
    : undefined;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactStepInput, unknown, ContactStepOutput>({
    resolver: zodResolver(contactStepSchema),
    defaultValues: { smsConsent: false },
  });

  function setStep(next: Step) {
    setStepState(next);
    track({ name: 'booking_step', step: steps[next]! });
  }

  function applyZip(value: string): ServiceAreaMatch | null {
    const match = lookupZip(value);
    setArea(match);
    setOutOfArea(!match);
    if (match) setRegion(match.region);
    return match;
  }

  // The page is static, so links and saved progress can only be read after hydration.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const draft = params.size === 0 ? readDraft() : null;
    const prefillService = params.get('service') ?? draft?.service ?? '';
    const prefillZip = params.get('zip') ?? draft?.zip ?? '';
    const prefill = services.find((item) => item.slug === prefillService);
    const prefillDetails: Record<string, string> = { ...draft?.details };
    if (params.get('age')) prefillDetails['System age'] = `${params.get('age')} years`;
    if (params.get('quote')) prefillDetails['Repair quote'] = `$${params.get('quote')}`;

    if (prefill) setService(prefill.slug);
    setServiceLocked(prefill?.intent === 'estimate');
    setDetails(prefillDetails);
    setSymptom(params.get('symptom') ?? draft?.symptom);
    setOffer(params.get('offer') ?? draft?.offer);
    setCityName(cityNames[params.get('city') ?? '']);
    setSlotId(draft?.slotId ?? '');
    if (isValidZip(prefillZip)) {
      setZip(prefillZip);
      const match = applyZip(prefillZip);
      const blocked = match && prefill?.regions && !prefill.regions.includes(match.region);
      if (draft) setStepState(draft.step);
      else if (match) setStepState(prefill && prefill.intent !== 'estimate' && !blocked ? 2 : 1);
    }
    setReady(true);
    // Runs once on load. Later edits come from the form itself.
  }, []);

  useEffect(() => {
    if (!ready || (!zip && !service)) return;
    try {
      const draft: Draft = { step, zip, service, symptom, offer, slotId, details };
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // Progress just won't survive a refresh.
    }
  }, [ready, step, zip, service, symptom, offer, slotId, details]);

  useEffect(() => {
    if (!selected) return;
    track({ name: 'booking_intent', intent, service: selected.slug });
  }, [selected, intent]);

  useEffect(() => {
    if (urgent) track({ name: 'urgent_path', action: 'shown' });
  }, [urgent]);

  useEffect(() => {
    if (offer && offerState && offerState !== 'ok') {
      track({ name: 'offer_rejected', offer, reason: offerState });
    }
  }, [offer, offerState]);

  useEffect(() => {
    if (mounted.current) heading.current?.focus();
    mounted.current = true;
  }, [step]);

  const needsSlots = step >= 2 && Boolean(service) && Boolean(zip) && !urgent;

  useEffect(() => {
    if (!needsSlots) return;
    let cancelled = false;
    setSlots(null);
    setSlotsFailed(false);
    fetch(`/api/availability?zip=${zip}&service=${encodeURIComponent(service)}`)
      .then(async (response) => {
        if (!response.ok) throw new Error(`Availability failed: ${response.status}`);
        const data = (await response.json()) as { slots: TimeSlot[] };
        if (cancelled) return;
        setSlots(data.slots);
        if (slotId && !data.slots.some((item) => item.id === slotId && item.available)) {
          setSlotId('');
          setStepState(2);
        }
      })
      .catch(() => {
        if (!cancelled) setSlotsFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [needsSlots, service, zip]);

  function submitZip(event: SyntheticEvent) {
    event.preventDefault();
    if (!isValidZip(zip)) {
      setZipError('Enter a 5-digit ZIP code');
      return;
    }
    setZipError('');
    const match = applyZip(zip);
    if (!match) return;
    const blocked = selected?.regions && !selected.regions.includes(match.region);
    setStep(service && !isEstimate && !blocked ? 2 : 1);
  }

  function submitService(event: SyntheticEvent) {
    event.preventDefault();
    if (!service || serviceBlocked) {
      setServiceError('Choose what you need help with');
      return;
    }
    setServiceError('');
    setStep(2);
  }

  function submitSlot(event: SyntheticEvent) {
    event.preventDefault();
    if (!slot) {
      setSlotError('Choose a time window');
      return;
    }
    setSlotError('');
    setStep(3);
  }

  async function submitBooking(contact: ContactStepOutput) {
    setSubmitFailed(false);
    const booking: BookingInput = {
      ...contact,
      zip,
      service,
      symptom,
      offer: validOffer,
      slotId,
      details: Object.keys(details).length ? details : undefined,
    };
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(booking),
      });
      if (!response.ok) throw new Error(`Booking failed: ${response.status}`);
      const { reference } = (await response.json()) as { reference: string };
      track({ name: 'booking_complete', service, region: area?.region });
      try {
        sessionStorage.setItem(
          CONFIRMATION_KEY,
          JSON.stringify({
            reference,
            service: serviceName,
            when: slot ? `${slot.label}, ${slot.window}` : '',
            firstName: contact.firstName,
            kind: isEstimate ? 'estimate' : 'repair',
            phone,
            date: slot?.date,
            startHour: slot?.startHour,
            endHour: slot?.endHour,
          }),
        );
      } catch {
        // The confirmation page has a generic fallback.
      }
      clearDraft();
      window.location.assign('/book/confirmed');
    } catch {
      setSubmitFailed(true);
    }
  }

  const days = [...new Set(slots?.map((item) => item.label) ?? [])];

  const intro = urgent
    ? { title: 'Let’s get you help now', lead: 'A person is on the line 24/7.' }
    : isEstimate
      ? {
          title: 'Book your free estimate',
          lead: 'Written options at your home, with no obligation.',
        }
      : {
          title: 'Book your visit',
          lead: 'It takes about a minute. You’ll get a clear price before any work begins.',
        };
  const header = (
    <header className="mb-6">
      <h1 className="t-h1">{intro.title}</h1>
      <p className="t-lead mt-2 text-ink-soft">{intro.lead}</p>
    </header>
  );

  function dismissUrgent() {
    setUrgentDismissed(true);
    setService('');
    setStepState(area ? 1 : 0);
  }

  if (urgent) {
    return (
      <>
        {header}
        <div className="ticket max-w-3xl p-5 pt-8 sm:p-8 sm:pt-10">
          <span className="stamp text-urgent">Call now</span>
          <h2 className="mt-3 text-3xl font-extrabold">Please call us for this one</h2>
          {urgentSymptom?.safety && (
            <p role="alert" className="mt-4 rounded-sm bg-urgent-soft p-3 font-bold text-urgent">
              {urgentSymptom.safety}
            </p>
          )}
          <p className="mt-3 text-ink-soft">
            Urgent problems shouldn’t wait in an online queue. Our emergency line is open 24/7, and
            a real person will tell you what to do and when we can be there.
          </p>
          <a
            href={telHref(phone)}
            data-phone-fixed
            onClick={() => track({ name: 'urgent_path', action: 'call' })}
            className="btn btn-primary num mt-5 w-full text-xl sm:w-auto"
          >
            Call {phone}
          </a>
          <div className="mt-7 border-t border-line pt-6">
            <h3 className="t-h3">Can’t talk right now?</h3>
            <p className="mb-4 text-ink-soft">
              Leave your number and we’ll call you straight back.
            </p>
            <LeadForm type="callback" compact zip={zip} submitLabel="Call me back" />
          </div>
          {!urgentSymptom && (
            <button type="button" className="link mt-5 min-h-11" onClick={dismissUrgent}>
              This can wait, so book a regular visit
            </button>
          )}
        </div>
      </>
    );
  }

  if (outOfArea) {
    return (
      <>
        {header}
        <div className="card p-5 sm:p-8">
          <h2 className="t-h3 text-2xl">We don’t reach {zip} yet</h2>
          <p className="mt-2 text-ink-soft">
            Leave your details and we’ll let you know if we expand to your area.
          </p>
          <div className="mt-5">
            <LeadForm
              type="out-of-area"
              zip={zip}
              submitLabel="Keep me posted"
              messageLabel="Anything we should know? (optional)"
              successMessage="Thanks! We’ll contact you if we start serving your area."
            />
          </div>
          <button
            type="button"
            className="link mt-5 min-h-11"
            onClick={() => {
              setOutOfArea(false);
              setStepState(0);
            }}
          >
            Try a different ZIP
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      {header}
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
        <div className="card p-5 sm:p-8">
          <ol className="mb-6 grid grid-cols-4 gap-1.5" aria-label="Booking progress">
            {steps.map((label, index) => (
              <li key={label} aria-current={index === step ? 'step' : undefined}>
                <span
                  className={`block h-1.5 rounded-full ${index <= step ? 'bg-blue-700' : 'bg-blue-100'} transition-colors duration-500`}
                />
                <span
                  className={`mt-1.5 hidden text-sm sm:block ${index === step ? 'font-bold' : 'text-ink-soft'}`}
                >
                  {label}
                </span>
              </li>
            ))}
          </ol>
          <p className="text-sm font-semibold text-ink-soft sm:hidden">
            Step {step + 1} of {steps.length}
          </p>
          <h2 key={step} ref={heading} tabIndex={-1} className="fade-in t-h3 text-2xl outline-none">
            {stepHeading[step]}
          </h2>

          {step === 0 && (
            <form action="/book" method="get" onSubmit={submitZip} noValidate className="mt-5">
              <label htmlFor="book-zip" className="field-label">
                ZIP code
              </label>
              <input
                id="book-zip"
                name="zip"
                className="field num max-w-48"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                value={zip}
                aria-invalid={Boolean(zipError)}
                onChange={(event) => setZip(event.target.value.replace(/\D/g, ''))}
              />
              {zipError && <p className="field-error">{zipError}</p>}
              <button type="submit" className="btn btn-primary mt-5">
                Continue
              </button>
            </form>
          )}

          {step === 1 && (
            <form onSubmit={submitService} noValidate className="mt-5">
              {serviceLocked && serviceName ? (
                <p className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-blue-50 p-3 font-bold">
                  {serviceName}
                  <button
                    type="button"
                    className="link font-semibold"
                    onClick={() => setServiceLocked(false)}
                  >
                    Change
                  </button>
                </p>
              ) : (
                <fieldset>
                  <legend className="sr-only">Service needed</legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {available.map((item) => (
                      <label
                        key={item.slug}
                        className={`flex min-h-16 items-start gap-3 rounded-md border-[1.5px] p-3 ${service === item.slug ? 'border-blue-700 bg-blue-50' : 'border-line hover:border-blue-700'}`}
                      >
                        <input
                          type="radio"
                          name="service"
                          value={item.slug}
                          checked={service === item.slug}
                          onChange={() => setService(item.slug)}
                          className="mt-1 size-4 accent-blue-700"
                        />
                        <span>
                          <span className="block font-bold">{item.name}</span>
                          <span className="block text-sm leading-snug text-ink-soft">
                            {item.blurb}
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
              {serviceBlocked && (
                <p role="status" className="mt-3 rounded-md bg-amber-100 p-3 font-semibold">
                  {serviceName} isn’t offered in the {regionMeta[area!.region].shortName} yet.
                  Choose another service or call us for advice.
                </p>
              )}
              {isEstimate && !serviceBlocked && (
                <fieldset className="mt-6 border-t border-line pt-5">
                  <legend className="font-bold">A few quick questions (optional)</legend>
                  <div className="mt-3 grid gap-4 sm:grid-cols-3">
                    {estimateQuestions.map(({ key, options }) => (
                      <div key={key}>
                        <label htmlFor={`book-${key}`} className="field-label">
                          {key}
                        </label>
                        <select
                          id={`book-${key}`}
                          className="field"
                          value={details[key] ?? ''}
                          onChange={(event) =>
                            setDetails((current) => ({ ...current, [key]: event.target.value }))
                          }
                        >
                          <option value="">Choose one</option>
                          {details[key] && !options.includes(details[key]) && (
                            <option value={details[key]}>{details[key]}</option>
                          )}
                          {options.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                </fieldset>
              )}
              {serviceError && <p className="field-error">{serviceError}</p>}
              <div className="mt-5 flex gap-3">
                <button type="button" className="btn btn-outline" onClick={() => setStep(0)}>
                  Back
                </button>
                <button type="submit" className="btn btn-primary">
                  Continue
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={submitSlot} noValidate className="mt-5">
              {!slots && !slotsFailed && <p role="status">Checking open times…</p>}
              {slotsFailed && (
                <p role="alert" className="rounded-md bg-amber-100 p-3 font-semibold">
                  We can’t load online times right now. Please call{' '}
                  <a className="link" href={telHref(phone)}>
                    {phone}
                  </a>{' '}
                  and we’ll book you in.
                </p>
              )}
              {slots && (
                <fieldset className="space-y-4">
                  <legend className="sr-only">
                    {isEstimate ? 'Estimate window' : 'Arrival window'}
                  </legend>
                  {days.map((day) => (
                    <div key={day}>
                      <p className="font-bold">{day}</p>
                      <div className="mt-1.5 grid gap-2 sm:grid-cols-3">
                        {slots
                          .filter((item) => item.label === day)
                          .map((item) => (
                            <label
                              key={item.id}
                              className={`flex min-h-12 items-center gap-2 rounded-md border-[1.5px] px-3 py-2 text-[0.9375rem] font-semibold ${!item.available ? 'cursor-not-allowed border-line text-ink-soft line-through opacity-60' : slotId === item.id ? 'border-blue-700 bg-blue-50' : 'border-line hover:border-blue-700'}`}
                            >
                              <input
                                type="radio"
                                name="slot"
                                value={item.id}
                                disabled={!item.available}
                                checked={slotId === item.id}
                                onChange={() => setSlotId(item.id)}
                                className="size-4 accent-blue-700"
                              />
                              {item.window}
                            </label>
                          ))}
                      </div>
                    </div>
                  ))}
                </fieldset>
              )}
              {slotError && <p className="field-error">{slotError}</p>}
              <div className="mt-5 flex gap-3">
                <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>
                  Back
                </button>
                <button type="submit" className="btn btn-primary" disabled={!slots}>
                  Continue
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form
              onSubmit={handleSubmit(submitBooking)}
              noValidate
              className="mt-5 grid gap-4 sm:grid-cols-2"
            >
              <div>
                <label htmlFor="book-first" className="field-label">
                  First name
                </label>
                <input
                  id="book-first"
                  className="field"
                  autoComplete="given-name"
                  aria-invalid={Boolean(errors.firstName)}
                  {...register('firstName')}
                />
                {errors.firstName && <p className="field-error">{errors.firstName.message}</p>}
              </div>
              <div>
                <label htmlFor="book-last" className="field-label">
                  Last name
                </label>
                <input
                  id="book-last"
                  className="field"
                  autoComplete="family-name"
                  aria-invalid={Boolean(errors.lastName)}
                  {...register('lastName')}
                />
                {errors.lastName && <p className="field-error">{errors.lastName.message}</p>}
              </div>
              <div>
                <label htmlFor="book-phone" className="field-label">
                  Mobile phone
                </label>
                <input
                  id="book-phone"
                  className="field"
                  type="tel"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  {...register('phone')}
                />
                {errors.phone && <p className="field-error">{errors.phone.message}</p>}
              </div>
              <div>
                <label htmlFor="book-email" className="field-label">
                  Email
                </label>
                <input
                  id="book-email"
                  className="field"
                  type="email"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  {...register('email')}
                />
                {errors.email && <p className="field-error">{errors.email.message}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="book-address" className="field-label">
                  Street address
                </label>
                <input
                  id="book-address"
                  className="field"
                  autoComplete="street-address"
                  aria-invalid={Boolean(errors.address)}
                  {...register('address')}
                />
                {errors.address && <p className="field-error">{errors.address.message}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="book-notes" className="field-label">
                  Anything else we should know? (optional)
                </label>
                <textarea id="book-notes" className="field min-h-24" {...register('notes')} />
              </div>
              <label className="flex items-start gap-2.5 text-sm text-ink-soft sm:col-span-2">
                <input
                  type="checkbox"
                  className="mt-0.5 size-5 accent-blue-700"
                  {...register('smsConsent')}
                />
                <span>
                  Optional: text me appointment updates. Message and data rates may apply. Reply
                  STOP to opt out. Consent isn’t required to book.
                </span>
              </label>
              {submitFailed && (
                <p role="alert" className="rounded-md bg-amber-100 p-3 font-semibold sm:col-span-2">
                  We couldn’t complete your booking online. Please call{' '}
                  <a className="link" href={telHref(phone)}>
                    {phone}
                  </a>
                  .
                </p>
              )}
              <div className="flex gap-3 sm:col-span-2">
                <button type="button" className="btn btn-outline" onClick={() => setStep(2)}>
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary flex-1 sm:flex-none"
                >
                  {isSubmitting
                    ? 'Booking…'
                    : isEstimate
                      ? 'Book my free estimate'
                      : 'Confirm booking'}
                </button>
              </div>
            </form>
          )}
        </div>

        <aside className="card p-5" aria-label="Your booking">
          <h2 className="font-extrabold">{isEstimate ? 'Your estimate' : 'Your visit'}</h2>
          <dl className="mt-3 space-y-2.5 text-[0.9375rem]">
            <div>
              <dt className="text-sm text-ink-soft">Area</dt>
              <dd className="font-semibold">
                {area
                  ? (area.city?.name ?? regionMeta[area.region].shortName)
                  : (cityName ?? 'Not set yet')}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-ink-soft">Service</dt>
              <dd className="font-semibold">{serviceName ?? 'Not set yet'}</dd>
            </div>
            {symptom && symptomLabels[symptom] && (
              <div>
                <dt className="text-sm text-ink-soft">Issue</dt>
                <dd className="font-semibold">{symptomLabels[symptom]}</dd>
              </div>
            )}
            {Object.entries(details)
              .filter(([, value]) => value)
              .map(([key, value]) => (
                <div key={key}>
                  <dt className="text-sm text-ink-soft">{key}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            <div>
              <dt className="text-sm text-ink-soft">
                {isEstimate ? 'Visit window' : 'Arrival window'}
              </dt>
              <dd className="font-semibold">
                {slot ? `${slot.label}, ${slot.window}` : 'Not set yet'}
              </dd>
            </div>
            {validOffer && offerTitles[validOffer] && (
              <div>
                <dt className="text-sm text-ink-soft">Offer</dt>
                <dd className="font-semibold text-success">{offerTitles[validOffer]}</dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-ink-soft">
                {isEstimate ? 'Estimate' : 'Diagnostic visit'}
              </dt>
              <dd className="font-semibold">
                {isEstimate ? 'Free, with no obligation' : formatMoney(diagnosticFee.amount)}
              </dd>
              {!isEstimate && <dd className="text-sm text-ink-soft">{diagnosticFee.note}</dd>}
            </div>
          </dl>
          {offerState && offerState !== 'ok' && offerState !== 'unknown' && (
            <div role="status" className="mt-4 rounded-md bg-amber-100 p-3 text-sm">
              <p className="font-semibold">
                {offerState === 'expired'
                  ? 'That offer has ended.'
                  : `That offer isn’t available in the ${regionMeta[activeRegion].shortName}.`}
              </p>
              {replacementOffer && (
                <button
                  type="button"
                  className="link mt-1 text-left"
                  onClick={() => setOffer(replacementOffer.id)}
                >
                  Use {replacementOffer.value} {replacementOffer.title.toLowerCase()} instead
                </button>
              )}
            </div>
          )}
          <ul className="mt-4 space-y-1 border-t border-line pt-4 text-sm font-semibold">
            <li>✓ Price agreed before any work</li>
            <li>✓ Licensed and insured</li>
            <li>✓ Change or cancel by phone</li>
          </ul>
          <div className="mt-4 border-t border-line pt-4">
            <p className="text-sm text-ink-soft">Prefer to talk it through?</p>
            <a
              href={telHref(phone)}
              data-phone-fixed
              onClick={() => track({ name: 'call_instead', step: steps[step]! })}
              className="num font-extrabold text-blue-700"
            >
              {phone}
            </a>
            {callbackOpen ? (
              <div className="mt-3">
                <LeadForm type="callback" compact zip={zip} submitLabel="Call me back" />
              </div>
            ) : (
              <button
                type="button"
                className="link mt-1 block min-h-11 text-left"
                onClick={() => {
                  setCallbackOpen(true);
                  track({ name: 'call_instead', step: steps[step]! });
                }}
              >
                Or have us call you
              </button>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
