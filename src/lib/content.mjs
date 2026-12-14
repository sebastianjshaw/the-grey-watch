// Markdown prose for the active faction, keyed by sheet-derived slugs.
// content/<faction>/<kind>/<slug>.md, where kind is pages, groups, characters, units or sagas.
import { factionId } from '../../factions/index.mjs';

const modules = import.meta.glob('/content/*/*/*.md', { eager: true });

const entries = Object.entries(modules)
  .map(([path, mod]) => {
    const [, , faction, kind, file] = path.split('/');
    return { faction, kind, slug: file.replace(/\.md$/, ''), frontmatter: mod.frontmatter || {}, Content: mod.Content };
  })
  .filter((e) => e.faction === factionId);

export const getEntry = (kind, slug) => entries.find((e) => e.kind === kind && e.slug === slug);
export const getEntries = (kind) =>
  entries.filter((e) => e.kind === kind).sort((a, b) => (a.frontmatter.order ?? 99) - (b.frontmatter.order ?? 99));

// Sagas that tag a character or group slug in their frontmatter.
export const sagasFor = (field, slug) => getEntries('sagas').filter((s) => (s.frontmatter[field] || []).includes(slug));
