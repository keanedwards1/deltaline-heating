import { site } from '@/data/site';
import type { City, Region } from '@/data/regions';
import type { Service } from '@/data/services';

type Crumb = { name: string; href: string };

const absolute = (origin: string, path: string) => new URL(path, origin).toString();

export const businessJsonLd = (origin: string, region?: Region, city?: City) => ({
  '@context': 'https://schema.org',
  '@type': 'HVACBusiness',
  name: site.name,
  description: site.description,
  url: origin,
  email: site.email,
  ...(region && { telephone: region.phone }),
  areaServed: city
    ? { '@type': 'City', name: `${city.name}, CA` }
    : ['San Francisco Bay Area', 'Central Valley, California'],
});

export const serviceJsonLd = (origin: string, service: Service, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.name,
  description: service.blurb,
  url: absolute(origin, path),
  serviceType: service.name,
  provider: { '@type': 'HVACBusiness', name: site.name, url: origin },
  areaServed: ['San Francisco Bay Area', 'Central Valley, California'],
});

export const breadcrumbJsonLd = (origin: string, crumbs: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: absolute(origin, crumb.href),
  })),
});

export const faqJsonLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
});
