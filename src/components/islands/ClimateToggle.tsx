import { useStore } from '@nanostores/react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { RegionSlug } from '@/data/regionMeta';
import { $region } from '@/lib/region';

interface ClimateRegion {
  slug: RegionSlug;
  shortName: string;
  headline: string;
  body: string;
  facts: { label: string; value: string }[];
  priorities: string[];
  photo: { src: string; srcSet: string; alt: string };
  caption: string;
}

export default function ClimateToggle({ regions }: { regions: ClimateRegion[] }) {
  const stored = useStore($region);
  const [active, setActive] = useState<RegionSlug>(stored);
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => setActive(stored), [stored]);

  const region = regions.find((item) => item.slug === active) ?? regions[0]!;

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const next = regions.find((item) => item.slug !== active)!;
    setActive(next.slug);
    tabs.current[next.slug]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Choose a region"
        onKeyDown={onKeyDown}
        className="flex flex-wrap gap-1 border-b-2 border-white/25"
      >
        {regions.map((item) => {
          const selected = item.slug === active;
          return (
            <button
              key={item.slug}
              ref={(element) => {
                tabs.current[item.slug] = element;
              }}
              id={`tab-${item.slug}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="climate-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(item.slug)}
              className={`min-h-12 rounded-t-md px-6 font-bold transition-colors ${
                selected ? 'bg-white text-blue-900' : 'text-white hover:bg-white/10'
              }`}
            >
              {item.shortName}
            </button>
          );
        })}
      </div>

      <div
        id="climate-panel"
        role="tabpanel"
        aria-labelledby={`tab-${region.slug}`}
        className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14"
      >
        <figure
          key={region.slug}
          className="fade-in -rotate-1 self-start border-8 border-white bg-white"
        >
          <img
            src={region.photo.src}
            srcSet={region.photo.srcSet}
            sizes="(min-width: 64rem) 45vw, 100vw"
            alt={region.photo.alt}
            width={1200}
            height={800}
            loading="lazy"
            className="aspect-[3/2] w-full bg-blue-100 object-cover"
          />
          <figcaption className="t-hand pt-1.5 text-center text-[1.375rem] text-ink">
            {region.caption}
          </figcaption>
        </figure>
        <div>
          <h3 key={region.slug} className="fade-in text-3xl font-extrabold sm:text-4xl">
            {region.headline}
          </h3>
          <p className="mt-3 max-w-[56ch] text-blue-100">{region.body}</p>
          <dl className="mt-6 grid gap-x-6 gap-y-4 border-y border-white/20 py-5 sm:grid-cols-2">
            {region.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm font-semibold text-blue-200">{fact.label}</dt>
                <dd className="leading-snug font-bold">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <h4 className="t-hand mt-5 text-2xl text-amber-400">What we focus on here</h4>
          <ul className="mt-1 space-y-1">
            {region.priorities.map((priority) => (
              <li key={priority} className="font-semibold">
                {priority}
              </li>
            ))}
          </ul>
          <a href={`/locations/${region.slug}`} className="btn btn-outline mt-6">
            Explore {region.shortName} service
          </a>
        </div>
      </div>
    </div>
  );
}
