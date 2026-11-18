import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://earlylayers.xyz',
  // Keep local development and static preview listeners on this Mac.
  server: { host: '127.0.0.1' },
  // Preserve pre-migration spacing between inline elements.
  compressHTML: true,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
