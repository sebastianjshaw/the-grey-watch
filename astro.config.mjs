import { defineConfig } from 'astro/config';
import { faction, siteRoot } from './factions/index.mjs';

// GitHub Pages project site: https://<user>.github.io/<repo>/
// Every faction shares one Pages site. The first sits at the root; the others
// sit in a sub-folder named by their config's `path` (the Orks at /orks/).
// Override the root with SITE_ROOT (e.g. SITE_ROOT=/ for a custom domain).
const sub = faction.path ? `/${faction.path}` : '';

export default defineConfig({
  site: process.env.SITE || 'https://sebastianjshaw.github.io',
  base: `${siteRoot.replace(/\/$/, '')}${sub}` || '/',
  outDir: `./dist${sub}`,
  trailingSlash: 'always',
});
