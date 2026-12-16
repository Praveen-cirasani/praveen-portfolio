import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Deployed as a GitHub Pages project site: https://praveen-cirasani.github.io/praveen-portfolio/
export default defineConfig({
  site: 'https://praveen-cirasani.github.io',
  base: '/praveen-portfolio',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
