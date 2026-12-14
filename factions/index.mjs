import greyWatch from './grey-watch/faction.mjs';
import orkHoard from './ork-hoard/faction.mjs';

export const factions = { 'grey-watch': greyWatch, 'ork-hoard': orkHoard };

export const factionId = process.env.FACTION || 'grey-watch';

if (!factions[factionId]) {
  throw new Error(`Unknown FACTION "${factionId}". Known: ${Object.keys(factions).join(', ')}`);
}

export const faction = factions[factionId];
