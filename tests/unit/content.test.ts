import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { faqs } from '@/data/faqs';
import { localPages } from '@/data/localPages';
import { photos, postPhotos, regionPhotos, servicePhotos } from '@/data/photos';
import { offers } from '@/data/offers';
import { posts } from '@/data/posts';
import { regionMeta } from '@/data/regionMeta';
import { cities, citiesIn, regions } from '@/data/regions';
import { services } from '@/data/services';
import { symptoms } from '@/data/symptoms';
import { breadcrumbJsonLd, businessJsonLd, faqJsonLd } from '@/lib/jsonld';

const unique = (values: string[]) => new Set(values).size === values.length;

describe('content integrity', () => {
  it('has unique slugs and ids', () => {
    expect(unique(services.map((item) => item.slug))).toBe(true);
    expect(unique(cities.map((item) => item.slug))).toBe(true);
    expect(unique(posts.map((item) => item.slug))).toBe(true);
    expect(unique(offers.map((item) => item.id))).toBe(true);
    expect(unique(symptoms.map((item) => item.id))).toBe(true);
  });

  it('places six launch cities in each region', () => {
    regions.forEach((region) => expect(citiesIn(region.slug)).toHaveLength(6));
  });

  it('keeps long and short region data in sync', () => {
    regions.forEach((region) => expect(region.phone).toBe(regionMeta[region.slug].phone));
  });

  it('points symptoms and offers at real services', () => {
    const known = new Set(services.map((item) => item.slug));
    symptoms.forEach((item) => expect(known).toContain(item.service));
    offers.forEach((item) => expect(known).toContain(item.service));
  });

  it('gives every city its own local copy', () => {
    expect(unique(cities.map((city) => city.intro))).toBe(true);
    expect(unique(cities.map((city) => city.climate))).toBe(true);
    expect(unique(cities.flatMap((city) => city.issues.map((issue) => issue.title)))).toBe(true);
  });

  it('has only fictional 555-01xx phone numbers until launch', () => {
    Object.values(regionMeta).forEach(({ phone }) => expect(phone).toMatch(/555-01\d\d$/));
  });

  it('includes a safety instruction on gas and burning smells', () => {
    expect(symptoms.find((item) => item.id === 'smell')?.safety).toMatch(/leave your home/i);
  });
});

describe('local landing pages', () => {
  it('builds the core 4 services in all 12 cities', () => {
    expect(localPages).toHaveLength(48);
  });

  it('gives every page its own local note', () => {
    expect(unique(localPages.map((page) => page.note))).toBe(true);
    localPages.forEach((page) => expect(page.note.length).toBeGreaterThan(50));
  });
});

describe('photos', () => {
  it('assigns a photo to every service, region and post', () => {
    services.forEach((item) => expect(photos).toHaveProperty(servicePhotos[item.slug]!));
    regions.forEach((item) => expect(photos).toHaveProperty(regionPhotos[item.slug]!));
    posts.forEach((item) => expect(photos).toHaveProperty(postPhotos[item.slug]!));
  });

  it('has a self-hosted file for every photo', () => {
    Object.keys(photos).forEach((key) =>
      expect(existsSync(`src/assets/photos/${key}.jpg`)).toBe(true),
    );
  });

  it('gives every photo useful alt text', () => {
    Object.values(photos).forEach(({ alt }) => expect(alt.length).toBeGreaterThan(10));
  });
});

describe('JSON-LD builders', () => {
  it('never publishes an aggregate rating from placeholder data', () => {
    expect(JSON.stringify(businessJsonLd('https://example.com'))).not.toContain('aggregateRating');
  });

  it('numbers breadcrumbs from 1 with absolute URLs', () => {
    const data = breadcrumbJsonLd('https://example.com', [
      { name: 'Home', href: '/' },
      { name: 'Offers', href: '/offers' },
    ]);
    expect(data.itemListElement[1]).toMatchObject({
      position: 2,
      item: 'https://example.com/offers',
    });
  });

  it('builds an FAQ entry for each question', () => {
    expect(faqJsonLd(faqs).mainEntity).toHaveLength(faqs.length);
  });
});
