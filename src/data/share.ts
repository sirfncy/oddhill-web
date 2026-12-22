import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

/** Bilden som visas när en sida delas och i sökresultat. JPG, eftersom alla tjänster inte visar webp. */
export const shareImage = async (src: ImageMetadata, site?: URL) =>
  new URL((await getImage({ src, width: 1200, format: 'jpg', layout: 'none' })).src, site);
