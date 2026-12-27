import { existsSync } from 'node:fs';
import images from './images.json' with { type: 'json' };

/**
 * Pictures of Rehana at work and of the book. Each is a still at public/images/<file>.jpg.
 * Add a silent clip at public/video/<file>.mp4 and it plays in place of the still, on a loop.
 * @type {Record<'ai' | 'money' | 'book' | 'founder' | 'stage' | 'classroom', { file: string, alt: string }>}
 */
export const MEDIA = {
  ai: { file: 'teaching-ai-students', alt: 'Rehana Mohamed on stage teaching a lecture hall of Maricopa High School students, some with laptops open' },
  money: { file: 'teaching-financial-literacy', alt: 'Rehana Mohamed teaching at a flip chart' },
  book: { file: 'satin-gloves-book', alt: 'The book Satin Gloves by Rehana Mohamed' },
  founder: { file: 'founder-seated', alt: 'Rehana Mohamed, founder of Satin Gloves, seated and smiling' },
  stage: { file: 'founder-on-stage', alt: 'Rehana Mohamed speaking on stage at the EWF 2026 Annual Conference' },
  classroom: { file: 'founder-classroom', alt: 'Rehana Mohamed on stage in front of a room of students at Maricopa High School' },
};
/** @type {Record<string, { src: string, srcset: string, width: number, height: number } | undefined>} */
export const stills = images.media ?? {};
/** @param {'ai' | 'money' | 'book' | 'founder' | 'stage' | 'classroom'} spot */
export const clip = (spot) => (existsSync(`public/video/${MEDIA[spot].file}.mp4`) ? `/video/${MEDIA[spot].file}.mp4` : undefined);
/** @param {'ai' | 'money' | 'book' | 'founder' | 'stage' | 'classroom'} spot */
export const has = (spot) => Boolean(stills[spot]);
