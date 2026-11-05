import { describe, expect, it } from 'vitest';
import { offers } from '@/data/offers';
import { financingPlans, formatRange, priceRanges } from '@/data/pricing';
import { services, servicesIn } from '@/data/services';
import { buildIcs } from '@/lib/calendar';
import { monthlyPayment } from '@/lib/financing';
import { openStatus } from '@/lib/hours';
import { activeOffers, isOfferActive, offerStatus, pacificDate } from '@/lib/offers';
import { leadSchema } from '@/lib/schemas';

describe('openStatus', () => {
  it.each([
    ['2026-11-04T15:00:00Z', true], // Wed 7am Pacific: opening time
    ['2026-11-04T14:59:00Z', false], // Wed 6:59am
    ['2026-11-05T02:59:00Z', true], // Wed 6:59pm
    ['2026-11-05T03:00:00Z', false], // Wed 7pm: closing time
    ['2026-11-07T20:00:00Z', true], // Saturday noon
    ['2026-11-08T20:00:00Z', false], // Sunday noon
  ])('at %s open is %s', (time, open) => {
    expect(openStatus(new Date(time)).open).toBe(open);
  });

  it('points to the emergency line when closed', () => {
    expect(openStatus(new Date('2026-11-08T20:00:00Z')).label).toMatch(/Emergency line/);
  });
});

describe('offers', () => {
  const offer = offers.find((item) => item.id === 'ductless-bay')!;
  const during = new Date('2027-01-15T20:00:00Z');

  it('lasts through the final day in California', () => {
    expect(isOfferActive(offer, new Date('2027-03-01T07:59:00Z'))).toBe(true); // Feb 28, 11:59pm PT
    expect(isOfferActive(offer, new Date('2027-03-01T08:01:00Z'))).toBe(false); // Mar 1, 12:01am PT
    expect(pacificDate(new Date('2027-03-01T07:59:00Z'))).toBe('2027-02-28');
  });

  it('separates each reason an offer can fail', () => {
    expect(offerStatus('ductless-bay', 'bay-area', during)).toBe('ok');
    expect(offerStatus('ductless-bay', 'central-valley', during)).toBe('wrong-region');
    expect(offerStatus('ductless-bay', 'bay-area', new Date('2027-06-01T20:00:00Z'))).toBe(
      'expired',
    );
    expect(offerStatus('nope', 'bay-area', during)).toBe('unknown');
  });

  it('allows any region before the ZIP is known', () => {
    expect(offerStatus('ductless-bay', undefined, during)).toBe('ok');
  });

  it('lists only active offers for a region', () => {
    expect(activeOffers(during, 'central-valley').map((item) => item.id)).not.toContain(
      'ductless-bay',
    );
    expect(activeOffers(new Date('2028-01-01T20:00:00Z'))).toEqual([]);
  });

  it('has a machine-readable date on every offer', () => {
    offers.forEach((item) => expect(item.expiresOn).toMatch(/^\d{4}-\d{2}-\d{2}$/));
  });
});

describe('monthlyPayment', () => {
  it('matches the standard loan formula', () => {
    expect(monthlyPayment(10000, 9.99, 60)).toBe(212);
  });

  it('handles 0% APR and empty amounts', () => {
    expect(monthlyPayment(12000, 0, 60)).toBe(200);
    expect(monthlyPayment(0, 9.99, 60)).toBe(0);
  });

  it('has a usable sample for each plan', () => {
    financingPlans.forEach(({ apr, months }) =>
      expect(monthlyPayment(10000, apr, months)).toBeGreaterThan(0),
    );
  });
});

describe('services and pricing', () => {
  it('prices every service', () => {
    services.forEach((service) => expect(priceRanges).toHaveProperty(service.slug));
  });

  it('never publishes an inverted range', () => {
    Object.values(priceRanges).forEach(({ from, to }) => expect(to).toBeGreaterThanOrEqual(from));
  });

  it('formats a single price without a range', () => {
    expect(formatRange({ from: 149, to: 149 })).toBe('$149');
    expect(formatRange({ from: 150, to: 1200 })).toBe('$150 to $1,200');
  });

  it('offers radiant heating in the Bay Area only', () => {
    expect(servicesIn('bay-area').map((item) => item.slug)).toContain('radiant-heating');
    expect(servicesIn('central-valley').map((item) => item.slug)).not.toContain('radiant-heating');
  });

  it('sends every emergency down the urgent path', () => {
    expect(services.find((item) => item.slug === 'emergency-service')?.intent).toBe('urgent');
  });
});

describe('leadSchema callbacks', () => {
  const base = { name: 'Sam Lee', phone: '4155550100' };

  it('needs only a name and number for a callback', () => {
    expect(leadSchema.safeParse({ ...base, type: 'callback' }).success).toBe(true);
  });

  it('still requires an email on other forms', () => {
    expect(leadSchema.safeParse({ ...base, type: 'contact' }).success).toBe(false);
  });
});

describe('buildIcs', () => {
  const ics = buildIcs({
    date: '2026-11-05',
    startHour: 8,
    endHour: 11,
    title: 'Deltaline: AC Repair',
    description: 'Reference DL-1',
  });

  it('uses Pacific time for the visit window', () => {
    expect(ics).toContain('DTSTART;TZID=America/Los_Angeles:20261105T080000');
    expect(ics).toContain('DTEND;TZID=America/Los_Angeles:20261105T110000');
  });

  it('uses the line endings calendars require', () => {
    expect(ics.split('\r\n')[0]).toBe('BEGIN:VCALENDAR');
  });
});
