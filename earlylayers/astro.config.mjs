import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://earlylayers.xyz',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
