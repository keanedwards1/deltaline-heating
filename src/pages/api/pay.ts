import type { APIRoute } from 'astro';
import { payLookupSchema } from '@/lib/schemas';
import { json, readJson, withProviders } from './_respond';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const parsed = payLookupSchema.safeParse(await readJson(request));
  if (!parsed.success) return json({ error: 'Invalid lookup' }, 400);

  return withProviders(async ({ payments }) => {
    const invoice = await payments.findInvoice(parsed.data);
    return invoice ? json(invoice) : json({ error: 'Not found' }, 404);
  });
};
