# satingloves.org

The website for Satin Gloves.

Live at https://satingloves.org since Dec 27, 2026. Built with Astro from `src/`, `public/` and `scripts/`, and published by Netlify whenever `main` changes. The `.html` files and `assets/` in the repo root are the earlier site; the build carries its other pages along at the same addresses. The brief is in `docs/website-build-spec.md`.

## Commands

    npm install
    npm run dev      # local preview
    npm run build    # builds to dist/
    npm test         # checks dist/ against the brief

## Common changes

- **Logo:** replace `public/images/satin-gloves-logo.png`. The header uses the shield from that file; its position is set by `CREST` in `scripts/images.mjs`.
- **Founder photo:** replace `public/images/rehana-mohamed-founder.jpg`. Web sizes are made at build time, by resizing only.
- **Teaching and book pictures:** stills are in `public/images/` and listed in `src/data/media.mjs`. Add a silent clip with the same name in `public/video/` and it plays instead.
- **Shared copy, bio and pathways:** `src/data/site.ts`.
- **Booking link and analytics:** environment variables in Netlify, listed in `.env.example`. Blank means off.
- **Existing pages:** the build carries the current site's other pages along at the same addresses. Set `KEEP_EXISTING_PAGES=false` to stop.

## Partnership form

`/partner` uses Netlify Forms with a honeypot and reCAPTCHA. In Netlify, turn on form detection, then add an email notification for `partnership-inquiry`.

Alert emails list fields in the order they appear in the form, with labels made from the field names. The subject line, blank answers and `visit_details` (UTM source, medium, campaign, landing page, pathway link) are handled in the `formdata` listener in `src/components/PartnerForm.astro`.
