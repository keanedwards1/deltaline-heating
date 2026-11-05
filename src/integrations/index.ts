import { mockProviders } from './mock';
import { createServiceTitanProviders } from './servicetitan';
import type { Providers } from './types';

type Env = Record<string, string | undefined>;

export function getProviders(env: Env = process.env): Providers {
  switch (env.INTEGRATION_PROVIDER ?? 'mock') {
    case 'mock':
      return mockProviders;
    case 'servicetitan':
      return createServiceTitanProviders(env);
    default:
      throw new Error(`Unknown INTEGRATION_PROVIDER: ${env.INTEGRATION_PROVIDER}`);
  }
}
