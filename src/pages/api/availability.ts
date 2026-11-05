import type { APIRoute } from 'astro';
import { availabilityQuerySchema } from '@/lib/schemas';
import { json, withProviders } from './_respond';

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
  const parsed = availabilityQuerySchema.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) return Promise.resolve(json({ error: 'Invalid ZIP or service' }, 400));

  return withProviders(async ({ booking, serviceArea }) => {
    if (!(await serviceArea.lookup(parsed.data.zip))) return json({ error: 'Out of area' }, 422);
    return json({ slots: await booking.getAvailability(parsed.data) });
  });
};
