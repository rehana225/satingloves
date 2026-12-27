// Checks the built site against the rules in docs/website-build-spec.md. Run after `npm run build`.
import { readFileSync, existsSync } from 'node:fs';
const pages = { '/': 'index', '/pathways/ai-workforce-readiness': 'pathways/ai-workforce-readiness', '/pathways/entrepreneurship-financial-literacy': 'pathways/entrepreneurship-financial-literacy', '/about': 'about', '/partner': 'partner', '/partner/thank-you': 'partner/thank-you' };
let bad = 0;
const check = (ok, msg) => { if (!ok) { bad++; console.error('FAIL', msg); } };
const decode = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const target = (p) => p === '/' || [`dist${p}`, `dist${p}.html`].some(existsSync);
for (const [path, file] of Object.entries(pages)) {
  const html = readFileSync(`dist/${file}.html`, 'utf8');
  const text = decode(html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
  check(!/[\u2013\u2014]/.test(text + (html.match(/content="[^"]*"/g) ?? []).join()), `${path} contains a dash that is not allowed`);
  check(!/\$\s?\d|\d\s?%/.test(text), `${path} contains a price or percentage`);
  check((html.match(/<h1[\s>]/g) ?? []).length === 1, `${path} needs exactly one h1`);
  for (const tag of ['<title>', 'name="description"', 'rel="canonical"', 'property="og:image"', 'name="twitter:card"']) check(html.includes(tag), `${path} missing ${tag}`);
  for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) check(target(href.split(/[?#]/)[0]), `${path} links to missing ${href}`);
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) check(html.includes(`id="${id}"`), `${path} anchor #${id}`);
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (ld) for (const n of JSON.parse(ld[1])['@graph']) {
    if (n['@type'] === 'FAQPage') for (const q of n.mainEntity) check(text.includes(q.name) && text.includes(q.acceptedAnswer.text), `${path} FAQ schema does not match the page: ${q.name}`);
    if (n['@type'] === 'Service') check(text.includes(n.description), `${path} Service description is not on the page`);
    if (n.description && n['@type'] === 'Organization') check(text.includes(n.description), `${path} Organization description is not on the page`);
  }
}
for (const f of ['sitemap.xml', 'robots.txt', 'llms.txt', 'images/og-satin-gloves.jpg']) check(existsSync(`dist/${f}`), `missing ${f}`);
console.log(bad ? `${bad} problem(s)` : 'All checks passed');
process.exit(bad ? 1 : 0);
