// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL and BASE_PATH are set by the GitHub Pages preview workflow; the defaults are the real domain.
export default defineConfig({
  site: process.env.SITE_URL || 'https://vanessaburke.com',
  base: process.env.BASE_PATH || '/',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
