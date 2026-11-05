import { useEffect, useState } from 'react';
import { buildIcs } from '@/lib/calendar';

interface Booking {
  reference: string;
  service: string;
  when: string;
  firstName: string;
  kind: 'repair' | 'estimate';
  phone: string;
  date?: string;
  startHour?: number;
  endHour?: number;
}

const nextSteps = {
  repair: [
    'We’ll text or call to confirm your arrival window.',
    'Your technician will let you know when they’re on the way.',
    'You’ll see a written price before any work begins.',
  ],
  estimate: [
    'We’ll call to confirm your visit and answer any early questions.',
    'A comfort advisor measures your home and checks your current system.',
    'You’ll get written options at different price points, with no pressure to decide.',
  ],
};

const prepare = {
  repair: [
    'Clear a path to your indoor and outdoor units',
    'Secure pets before your technician arrives',
    'Note when the problem started and any error codes',
  ],
  estimate: [
    'Have recent energy bills handy if you can',
    'Think about which rooms are least comfortable',
    'Allow about an hour, ideally with all decision-makers home',
  ],
};

export default function BookingConfirmation({ defaultPhone }: { defaultPhone: string }) {
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    try {
      setBooking(
        JSON.parse(sessionStorage.getItem('deltaline-booking') ?? 'null') as Booking | null,
      );
    } catch {
      // Fall back to the generic confirmation.
    }
  }, []);

  const kind = booking?.kind ?? 'repair';
  const phone = booking?.phone ?? defaultPhone;
  const hasTime =
    booking?.date !== undefined && booking.startHour !== undefined && booking.endHour !== undefined;
  const calendar =
    booking && hasTime
      ? `data:text/calendar;charset=utf-8,${encodeURIComponent(
          buildIcs({
            date: booking.date!,
            startHour: booking.startHour!,
            endHour: booking.endHour!,
            title: `Deltaline: ${booking.service}`,
            description: `Reference ${booking.reference}. To change this visit call ${phone}.`,
          }),
        )}`
      : undefined;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div className="ticket p-6 pt-9 sm:p-9 sm:pt-11">
        <span className="stamp text-success">
          {kind === 'estimate' ? 'Estimate booked' : 'Booked'}
        </span>
        <h1 className="t-h2 mt-3">
          {booking?.firstName ? `You’re booked in, ${booking.firstName}` : 'You’re booked in'}
        </h1>
        <p className="mt-2 text-ink-soft">
          {kind === 'estimate'
            ? 'Your free in-home estimate request is with our team.'
            : 'We’ve received your request and will confirm your arrival window shortly.'}
        </p>
        {booking && (
          <dl className="mt-5 space-y-2 border-y border-dashed border-ink/30 py-4">
            <div className="flex justify-between gap-4">
              <dt className="text-ink-soft">Reference</dt>
              <dd className="num font-bold">{booking.reference}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-soft">Service</dt>
              <dd className="text-right font-bold">{booking.service}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-soft">{kind === 'estimate' ? 'Visit' : 'Arrival'}</dt>
              <dd className="text-right font-bold">{booking.when}</dd>
            </div>
          </dl>
        )}
        <div className="mt-5 flex flex-wrap gap-3">
          {calendar && (
            <a className="btn btn-primary" href={calendar} download="deltaline-visit.ics">
              Add to calendar
            </a>
          )}
          <a
            className="btn btn-outline num"
            href={`tel:+1${phone.replace(/\D/g, '')}`}
            data-phone-fixed
          >
            Change it: {phone}
          </a>
        </div>
        <p className="mt-5 rounded-sm bg-amber-100 p-3 text-sm font-semibold">
          Demo mode: online booking is not connected yet, so no real appointment was created.
        </p>
      </div>

      <div className="space-y-6">
        <section>
          <h2 className="t-eyebrow">What happens next</h2>
          <ol className="mt-3 space-y-3">
            {nextSteps[kind].map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="num grid size-8 shrink-0 place-items-center rounded-sm border-[1.5px] border-ink bg-amber-400 font-display font-extrabold">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="t-eyebrow">Before we arrive</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-soft">
            {prepare[kind].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <p>
          {kind === 'estimate' ? (
            <>
              While you wait, see{' '}
              <a className="link" href="/financing">
                financing options
              </a>{' '}
              and{' '}
              <a className="link" href="/warranties">
                our warranties
              </a>
              .
            </>
          ) : (
            <>
              While you wait, read{' '}
              <a className="link" href="/blog/repair-or-replace-your-ac">
                should you repair or replace?
              </a>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
