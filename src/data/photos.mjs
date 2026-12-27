import images from './images.json' with { type: 'json' };

/** Where each teaching photo goes. Upload the file at this path and it appears on its page. */
export const TEACHING = {
  ai: { file: 'public/images/teaching-ai-workforce.jpg', alt: 'Rehana Mohamed teaching students' },
  money: { file: 'public/images/teaching-financial-literacy.jpg', alt: 'Rehana Mohamed teaching students' },
};
/** @type {Record<string, { src: string, srcset: string } | undefined>} */
export const teachingImages = images.teaching ?? {};
/** Empty slots show as marked placeholders in previews only, never on the live site. */
const preview = process.env.CONTEXT !== 'production';
/** @param {'ai' | 'money'} slot */
export const showSlot = (slot) => Boolean(teachingImages[slot]) || preview;
