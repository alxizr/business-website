// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Hosted as a GitHub Pages project site: https://alxizr.github.io/business-website/
  site: 'https://alxizr.github.io',
  base: '/business-website',
  integrations: [
    // Generates /sitemap-index.xml + /sitemap-0.xml on every build.
    sitemap(),
  ],
});
