import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import type { PhotoKey } from '@/data/photos';

const WIDTHS = [480, 800, 1200, 1800, 2400];
const QUALITY = 72;
// Portrait files carry far more pixels at the same width, so they get a lower ceiling.
const PORTRAIT_MAX_WIDTH = 1200;

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/photos/*.jpg', {
  eager: true,
});

export function photoFile(name: PhotoKey): ImageMetadata {
  const file = files[`/src/assets/photos/${name}.jpg`];
  if (!file) throw new Error(`Missing photo file: ${name}.jpg`);
  return file.default;
}

/** Generates WebP versions at build time. Same output for <img> tags, preloads and islands. */
export async function responsivePhoto(name: PhotoKey, maxWidth = 1800) {
  const source = photoFile(name);
  const limit = source.height > source.width ? Math.min(maxWidth, PORTRAIT_MAX_WIDTH) : maxWidth;
  const widths = WIDTHS.filter((width) => width <= Math.min(limit, source.width));
  const image = await getImage({
    src: source,
    width: widths.at(-1),
    widths,
    format: 'webp',
    quality: QUALITY,
  });
  return { source, src: image.src, srcSet: image.srcSet.attribute };
}
