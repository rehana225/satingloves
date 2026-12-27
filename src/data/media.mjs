import { existsSync } from 'node:fs';
import images from './images.json' with { type: 'json' };

/**
 * Pictures of Rehana at work and of the book. Each is a still at public/images/<file>.jpg.
 * Add a silent clip at public/video/<file>.mp4 and it plays in place of the still, on a loop.
 * @type {Record<'ai' | 'money' | 'book', { file: string, alt: string }>}
 */
export const MEDIA = {
  ai: { file: 'teaching-ai-workforce', alt: 'Rehana Mohamed working at a laptop with a notebook beside her' },
  money: { file: 'teaching-financial-literacy', alt: 'Rehana Mohamed writing on a flip chart as she teaches' },
  book: { file: 'satin-gloves-book', alt: 'Hands holding a copy of the book Satin Gloves by Rehana Mohamed' },
};
/** @type {Record<string, { src: string, srcset: string, width: number, height: number } | undefined>} */
export const stills = images.media ?? {};
/** @param {'ai' | 'money' | 'book'} spot */
export const clip = (spot) => (existsSync(`public/video/${MEDIA[spot].file}.mp4`) ? `/video/${MEDIA[spot].file}.mp4` : undefined);
/** @param {'ai' | 'money' | 'book'} spot */
export const has = (spot) => Boolean(stills[spot]);
