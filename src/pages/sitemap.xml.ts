import { EXISTING_PAGES, KEEP_EXISTING } from '../data/existing-pages.mjs';
import { PATHWAY_1, PATHWAY_2, SITE_URL } from '../data/site';

export function GET() {
  const pages = ['/', PATHWAY_1.href, PATHWAY_2.href, '/about', '/partner', ...(KEEP_EXISTING ? EXISTING_PAGES : [])];
  const urls = pages.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
