import type { APIRoute } from 'astro';
import { offerStatus } from '@/lib/offers';
import { bookingSchema } from '@/lib/schemas';
import { json, readJson, withProviders } from './_respond';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const parsed = bookingSchema.safeParse(await readJson(request));
  if (!parsed.success) return json({ error: 'Invalid booking' }, 400);

  return withProviders(async ({ booking, serviceArea }) => {
    const area = await serviceArea.lookup(parsed.data.zip);
    if (!area) return json({ error: 'Out of area' }, 422);
    const { offer, ...rest } = parsed.data;
    const validOffer =
      offer && offerStatus(offer, area.region, new Date()) === 'ok' ? offer : undefined;
    return json(await booking.createBooking({ ...rest, offer: validOffer }), 201);
  });
};
