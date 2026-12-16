import greyWatch from './grey-watch/faction.mjs';
import orkHoard from './ork-hoard/faction.mjs';

export const factions = { 'grey-watch': greyWatch, 'ork-hoard': orkHoard };

export const factionId = process.env.FACTION || 'grey-watch';

if (!factions[factionId]) {
  throw new Error(`Unknown FACTION "${factionId}". Known: ${Object.keys(factions).join(', ')}`);
}

export const faction = factions[factionId];

// Where the shared Pages site lives. Each faction is served at siteRoot + its `path`.
export const siteRoot = process.env.SITE_ROOT ?? '/the-grey-watch';

// Link to another faction's site on the same Pages host.
export const factionHref = (f) => `${siteRoot.replace(/\/$/, '')}/${f.path ? `${f.path}/` : ''}`;
