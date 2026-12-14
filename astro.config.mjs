import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://<user>.github.io/<repo>/
// Override with SITE / BASE_PATH (e.g. BASE_PATH=/ for a custom domain,
// or a second Pages site for another faction).
export default defineConfig({
  site: process.env.SITE || 'https://sebastianjshaw.github.io',
  base: process.env.BASE_PATH ?? '/the-grey-watch',
  trailingSlash: 'always',
});
