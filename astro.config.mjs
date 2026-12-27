import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://satingloves.org',
  output: 'static',
  trailingSlash: 'never',
  // Emits /partner.html etc., so clean URLs such as /partner match the existing site.
  build: { format: 'file' },
});
