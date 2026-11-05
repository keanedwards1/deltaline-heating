import { IntegrationNotConfiguredError } from '@/integrations/types';
import { getProviders } from '@/integrations';
import type { Providers } from '@/integrations/types';

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

/** Runs a handler with providers, turning integration failures into a 503 the UI can act on. */
export async function withProviders(handler: (providers: Providers) => Promise<Response>) {
  try {
    return await handler(getProviders());
  } catch (error) {
    console.error('Integration error', error);
    const message =
      error instanceof IntegrationNotConfiguredError
        ? 'Online booking is unavailable right now'
        : 'Something went wrong';
    return json({ error: message }, 503);
  }
}

export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
