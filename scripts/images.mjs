// Builds responsive WebP/AVIF files from the two source images Rehana uploads.
// Layout cropping and resizing only. No retouching, sharpening, or color change.
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const LOGO = 'public/images/satin-gloves-logo.png';
const FOUNDER = 'public/images/rehana-mohamed-founder.jpg';
const OUT = 'public/images/generated';
// Where the shield sits inside the official logo file, as fractions of its size.
const CREST = { left: 0.253, top: 0.098, width: 0.486, height: 0.6 };

await mkdir(OUT, { recursive: true });
const manifest = { logo: null, crest: null, founder: null };
const clear = { r: 0, g: 0, b: 0, alpha: 0 };

if (existsSync(LOGO)) {
  const { width, height } = await sharp(LOGO).metadata();
  const crest = await sharp(LOGO)
    .extract({
      left: Math.round(width * CREST.left),
      top: Math.round(height * CREST.top),
      width: Math.round(width * CREST.width),
      height: Math.round(height * CREST.height),
    })
    .png().toBuffer();
  const c = await sharp(crest).resize({ height: 144 }).webp({ quality: 90 }).toFile(`${OUT}/crest.webp`);
  manifest.crest = { src: '/images/generated/crest.webp', width: c.width, height: c.height };
  for (const size of [32, 180]) {
    await sharp(crest)
      .resize({ width: size, height: size, fit: 'contain', background: size === 180 ? '#F4F1E9' : clear })
      .png().toFile(`${OUT}/favicon-${size}.png`);
  }
  const full = await sharp(LOGO).trim().toBuffer();
  const l = await sharp(full).resize({ width: 440 }).webp({ quality: 88 }).toFile(`${OUT}/logo.webp`);
  manifest.logo = { src: '/images/generated/logo.webp', width: l.width, height: l.height };
} else console.warn(`MISSING ASSET: ${LOGO}. Header and footer fall back to the text wordmark.`);

if (existsSync(FOUNDER)) {
  const { width, height } = await sharp(FOUNDER).metadata();
  const widths = [320, 440, 640, 880, 1200].filter((w) => w < width).concat(Math.min(width, 1200));
  const set = { avif: [], webp: [] };
  for (const w of [...new Set(widths)]) {
    await sharp(FOUNDER).toColorspace('srgb').resize({ width: w }).avif({ quality: 62 }).toFile(`${OUT}/founder-${w}.avif`);
    await sharp(FOUNDER).toColorspace('srgb').resize({ width: w }).webp({ quality: 84 }).toFile(`${OUT}/founder-${w}.webp`);
    for (const f of ['avif', 'webp']) set[f].push(`/images/generated/founder-${w}.${f} ${w}w`);
  }
  manifest.founder = { src: '/images/rehana-mohamed-founder.jpg', width, height, avif: set.avif.join(', '), webp: set.webp.join(', ') };
  if (Math.max(width, height) < 1600) console.warn(`NOTE: ${FOUNDER} is ${width}x${height}. The brief asks for 1600px or more on the longest side.`);
} else console.warn(`MISSING ASSET: ${FOUNDER}. The photo is left out.`);

// Stills listed in src/data/media.mjs.
manifest.media = {};
for (const [spot, file] of Object.entries({ ai: 'teaching-ai-workforce', money: 'teaching-financial-literacy', book: 'satin-gloves-book', founder: 'founder-seated', stage: 'founder-on-stage', classroom: 'founder-classroom' })) {
  const src = `public/images/${file}.jpg`;
  if (!existsSync(src)) continue;
  const full = Math.min((await sharp(src).metadata()).width, 1200);
  const sizes = [...new Set([Math.min(640, full), full])];
  let last;
  for (const width of sizes) last = await sharp(src).rotate().toColorspace('srgb').resize({ width }).webp({ quality: 84 }).toFile(`${OUT}/${file}-${width}.webp`);
  manifest.media[spot] = {
    src: `/images/generated/${file}-${full}.webp`, width: last.width, height: last.height,
    srcset: sizes.map((w) => `/images/generated/${file}-${w}.webp ${w}w`).join(', '),
  };
}

await writeFile('src/data/images.json', JSON.stringify(manifest, null, 2));
