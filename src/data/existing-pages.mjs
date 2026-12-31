/** Pages already live on satingloves.org, kept at the same addresses. */
export const EXISTING_PAGES = [
  '/schools', '/schools/cte', '/schools/curriculum', '/schools/arizona', '/schools/louisiana', '/schools/texas',
  '/schools/colorado', '/schools/tennessee', '/schools/california', '/programs', '/programs/entrepreneurship',
  '/programs/paycheck', '/resources', '/resources/funding-guide', '/resources/standards-guide',
  '/resources/procurement-faq', '/impact', '/impact/maricopa', '/about/educator-pd', '/about/multi-school',
  '/events', '/community', '/community/youth-organizations', '/community/workforce', '/community/families',
  '/community/sponsorship', '/community/summer-camps', '/community/teen-business-idea', '/workshop', '/speaking', '/books/satin-gloves', '/privacy',
];

export const EXISTING_FILES = [...EXISTING_PAGES.map((p) => `${p.slice(1)}.html`), '404.html', 'assets', 'favicon.png'];

export const KEEP_EXISTING = process.env.KEEP_EXISTING_PAGES !== 'false';
