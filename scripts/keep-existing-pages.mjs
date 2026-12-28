// The pages already live on satingloves.org are the .html files in the repo root.
// This copies them into dist unchanged so their links keep working after launch.
// The new homepage, /partner, robots.txt, llms.txt and sitemap.xml always win.
import { cp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { EXISTING_FILES, KEEP_EXISTING } from '../src/data/existing-pages.mjs';

if (KEEP_EXISTING) {
  for (const f of EXISTING_FILES) {
    if (existsSync(f)) await cp(f, `dist/${f}`, { recursive: true, force: false, errorOnExist: false });
  }
  // Same two typefaces as the newer pages.
  for (const font of ['fraunces', 'inter']) {
    await cp(`node_modules/@fontsource-variable/${font}/files/${font}-latin-wght-normal.woff2`, `dist/assets/fonts/${font}-latin-wght-normal.woff2`);
  }
  console.log('Existing satingloves.org pages carried into dist.');
}
