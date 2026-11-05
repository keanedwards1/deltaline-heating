import { useEffect, useRef, useState } from 'react';
import { regionMeta, type RegionSlug } from '@/data/regionMeta';
import type { Review, ReviewKind } from '@/data/reviews';

type Filter = 'all' | RegionSlug;
type KindFilter = 'all' | ReviewKind;

const PAGE_SIZE = 9;

const kindOptions: { value: KindFilter; label: string }[] = [
  { value: 'all', label: 'All jobs' },
  { value: 'repair', label: 'Repairs' },
  { value: 'install', label: 'New systems' },
  { value: 'maintenance', label: 'Maintenance' },
];

const options: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All reviews' },
  ...Object.entries(regionMeta).map(([slug, { shortName }]) => ({
    value: slug as RegionSlug,
    label: shortName,
  })),
];

interface Props {
  reviews: Review[];
  limit?: number;
  filters?: boolean;
  byKind?: boolean;
}

export default function ReviewsList({ reviews, limit, filters = true, byKind = false }: Props) {
  const [filter, setFilter] = useState<Filter>('all');
  const [kind, setKind] = useState<KindFilter>('all');
  const [visible, setVisible] = useState(PAGE_SIZE);
  // Set when "Show more" is used, so keyboard users land on the first new review.
  const focusIndex = useRef<number | null>(null);
  const firstNew = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (focusIndex.current === null) return;
    firstNew.current?.focus({ preventScroll: true });
    focusIndex.current = null;
  }, [visible]);

  const matches = reviews
    .filter((review) => filter === 'all' || review.region === filter)
    .filter((review) => kind === 'all' || review.kind === kind)
    .slice(0, limit);
  const shown = matches.slice(0, visible);
  const remaining = matches.length - shown.length;

  const showMore = () => {
    focusIndex.current = shown.length;
    setVisible(shown.length + PAGE_SIZE);
  };

  return (
    <div>
      {filters && (
        <div
          role="group"
          aria-label="Filter reviews by region"
          className="mb-6 flex flex-wrap gap-2"
        >
          {options.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => {
                setFilter(value);
                setVisible(PAGE_SIZE);
              }}
              className={`min-h-11 rounded-md border-[1.5px] px-4 font-bold transition-colors ${
                filter === value
                  ? 'border-blue-700 bg-blue-700 text-white'
                  : 'border-line bg-white hover:border-blue-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {byKind && (
        <div
          role="group"
          aria-label="Filter reviews by job type"
          className="mb-6 flex flex-wrap gap-2"
        >
          {kindOptions.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={kind === value}
              onClick={() => {
                setKind(value);
                setVisible(PAGE_SIZE);
              }}
              className={`min-h-11 rounded-md border-[1.5px] px-4 font-bold transition-colors ${
                kind === value
                  ? 'border-ink bg-ink text-white'
                  : 'border-line bg-white hover:border-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <ul key={`${filter}-${kind}`} className="fade-in grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((review, index) => (
          <li
            key={review.id}
            ref={index === focusIndex.current ? firstNew : undefined}
            tabIndex={index === focusIndex.current ? -1 : undefined}
            className={`ticket flex flex-col p-5 pt-7 xl:odd:-rotate-[0.6deg] xl:even:rotate-[0.6deg] ${
              index >= PAGE_SIZE ? 'fade-in' : ''
            }`}
          >
            <p className="text-lg text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
              {'★'.repeat(review.rating)}
            </p>
            <blockquote className="mt-2 flex-1 text-[1.0625rem]">“{review.quote}”</blockquote>
            <p className="t-hand mt-4 text-[1.625rem] text-blue-800">{review.name}</p>
            <p className="text-sm text-ink-soft">
              {review.city} · {review.service}
            </p>
          </li>
        ))}
      </ul>
      {remaining > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <button type="button" className="btn btn-outline" onClick={showMore}>
            Show more reviews
          </button>
          <p role="status" className="text-sm text-ink-soft">
            Showing {shown.length} of {matches.length}
          </p>
        </div>
      )}
      <p className="mt-5 text-sm text-ink-soft">
        Sample reviews shown for layout. Replace with verified customer reviews before launch.
      </p>
    </div>
  );
}
