import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://earlylayers.xyz',
  // Preserve pre-migration spacing between inline elements.
  compressHTML: true,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
