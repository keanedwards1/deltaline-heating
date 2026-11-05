import type { APIRoute } from 'astro';
import { leadSchema } from '@/lib/schemas';
import { json, readJson, withProviders } from './_respond';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const parsed = leadSchema.safeParse(await readJson(request));
  if (!parsed.success) return json({ error: 'Invalid submission' }, 400);

  return withProviders(async ({ leads }) => json(await leads.submitLead(parsed.data), 201));
};
