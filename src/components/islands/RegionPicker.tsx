import { useStore } from '@nanostores/react';
import { useId } from 'react';
import { isRegionSlug, regionMeta } from '@/data/regionMeta';
import { $region, setRegion } from '@/lib/region';

export default function RegionPicker({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const region = useStore($region);
  const id = useId();

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className={tone === 'dark' ? 'text-blue-200' : 'font-semibold text-ink'}>
        Your area:
      </label>
      <select
        id={id}
        value={region}
        onChange={(event) => {
          if (isRegionSlug(event.target.value)) setRegion(event.target.value);
        }}
        className={
          tone === 'dark'
            ? 'min-h-8 rounded-sm bg-transparent font-semibold text-white [&>option]:text-ink'
            : 'field'
        }
      >
        {Object.entries(regionMeta).map(([slug, { shortName }]) => (
          <option key={slug} value={slug}>
            {shortName}
          </option>
        ))}
      </select>
    </div>
  );
}
