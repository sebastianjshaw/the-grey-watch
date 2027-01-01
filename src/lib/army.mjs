// Turns the raw sheet rows into units, characters and groups using the
// active faction's column map. Pure data: no Astro imports.
import { readFileSync } from 'node:fs';
import { faction } from '../../factions/index.mjs';

export function slugify(s) {
  return String(s || '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const clean = (s) => (s == null ? '' : String(s).trim());
const list = (s) => clean(s).split(/\n|,(?![^()]*\))/).map((x) => x.trim()).filter(Boolean);

function loadRows() {
  const raw = JSON.parse(readFileSync(faction.sheet.snapshot, 'utf8'));
  const [header, ...rows] = raw.values;
  const index = {};
  for (const [field, heading] of Object.entries(faction.columns)) {
    const i = header.findIndex((h) => clean(h) === heading);
    if (i >= 0) index[field] = i;
  }
  return rows
    .map((r, rowIndex) => {
      const get = (f) => (index[f] == null ? '' : clean(r[index[f]]));
      return {
        sheetRow: rowIndex + 2, // 1-based, after the header
        id: get('id'),
        army: get('army'),
        designation: get('designation'),
        groupCell: get('group'),
        clan: get('clan'),
        group: faction.groupOf(get('group')),
        number: get('number'),
        type: get('type'),
        loreName: get('loreName'),
        unitName: get('unitName'),
        leader: get('leader'),
        models: Number.parseInt(get('models'), 10) || 0,
        leaderWeapons: list(get('leaderWeapons')),
        weapons: list(get('weapons')),
        specialWeapons: list(get('specialWeapons')),
        colour: get('colour'),
        insignia: get('insignia'),
        insigniaName: get('insigniaName'),
        // A short insignia (a rune) is drawn as a glyph; a long one ("White Waaagh! glyph") is text.
        glyph: [...get('insignia')].length <= 3 ? get('insignia') : '',
        meaning: get('meaning'),
        description: get('description'),
        notes: get('notes'),
      };
    })
    .filter((r) => r.type || r.leader || r.unitName)
    .map((r) => {
      // Site-side names for sheet rows that have none yet (see the faction's fillLeaders).
      const fill = !r.leader && (faction.fillLeaders || []).find((f) => f.group === r.group && f.type === r.type);
      return fill ? { ...r, leader: fill.leader } : r;
    });
}

// Short display name for a character: "Skorri Haldorsson, the Grey Witness" → "Skorri Haldorsson".
const personName = (leader) => leader.split(',')[0].trim();

// Give every row a slug. An explicit ID column wins; otherwise derive one and
// disambiguate collisions. Derived slugs move if the sheet changes, which is why
// an ID column is recommended. Duplicate explicit IDs fail the build.
function assignSlugs(rows, baseOf, kind) {
  const explicit = new Map();
  for (const r of rows) {
    if (!r.id) continue;
    const s = slugify(r.id);
    if (explicit.has(s)) throw new Error(`Duplicate ${kind} ID "${r.id}" on sheet rows ${explicit.get(s)} and ${r.sheetRow}`);
    explicit.set(s, r.sheetRow);
  }
  const used = new Set(explicit.keys());
  const bases = rows.map((r) => (r.id ? null : baseOf(r)));
  const counts = {};
  for (const b of bases) if (b) counts[b] = (counts[b] || 0) + 1;
  rows.forEach((r, i) => {
    if (r.id) { r.slug = slugify(r.id); r.slugSource = 'id'; return; }
    let s = bases[i];
    if ((counts[s] > 1 || used.has(s)) && kind === 'unit' && !r.unitName && !r.loreName && r.number) {
      // Unnamed mobs of the same type (five lots of Boyz): tell them apart by number.
      s = `${s}-${slugify(r.number)}`;
    } else if (counts[s] > 1 || used.has(s)) {
      // Shared name (e.g. every vehicle of The Iron Hearth): use what tells them apart.
      const extra = slugify(distinguisher(r));
      if (extra) s = extra;
    }
    let n = 2;
    const stem = s;
    while (used.has(s)) s = `${stem}-${n++}`;
    used.add(s);
    r.slug = s;
    r.slugSource = 'derived';
  });
}

const rows = loadRows();
const isCharacter = (r) => faction.characterDesignations.includes(r.designation) && r.leader;
const characterNames = new Set(rows.filter(isCharacter).map((r) => personName(r.leader)));
// What separates rows that share a unit name: a lore name, a leader who is not
// a character in their own right, or the model type.
const distinguisher = (r) =>
  r.loreName || (r.leader && !characterNames.has(personName(r.leader)) ? r.leader : '') || r.type;

export const characters = rows.filter(isCharacter).map((r) => ({ ...r, name: personName(r.leader), title: r.leader.includes(',') ? r.leader.split(',').slice(1).join(',').trim() : '' }));
export const units = rows.filter((r) => !isCharacter(r)).map((r) => ({ ...r }));

assignSlugs(characters, (r) => slugify(personName(r.leader)), 'character');
// Faction overrides: a sheet kindred that is someone's origin, not their place.
for (const c of characters) {
  if (faction.groupOverrides && c.slug in faction.groupOverrides) c.group = faction.groupOverrides[c.slug];
}
const groupName = (r) => faction.groups.find((g) => g.slug === r.group)?.name || '';
// An unnamed unit (a transport, say) takes its name from the named unit it shares a
// number with: Hadr's Guard's Rhino → hadrs-guard-rhino. Otherwise kindred + type.
const parentOf = (r) => units.find((x) => x !== r && x.unitName && x.number && x.number === r.number && (x.group === r.group || !r.group));
const unitBase = (r) => {
  if (r.unitName || r.loreName) return slugify(r.unitName || r.loreName);
  const parent = parentOf(r);
  return slugify([parent ? parent.unitName : groupName(r), r.type].filter(Boolean).join(' '));
};
assignSlugs(units, unitBase, 'unit');

for (const u of units) {
  const shared = u.unitName && units.filter((x) => x.unitName === u.unitName).length > 1;
  const parent = !u.unitName && !u.loreName ? parentOf(u) : null;
  u.name = shared ? distinguisher(u) : u.unitName || u.loreName || (parent ? `${u.type} (${parent.unitName})` : u.type);
  u.formation = shared ? u.unitName : '';
}
// Unnamed units that would read the same ("Boyz", "Boyz") get their number.
const nameCount = {};
for (const u of units) nameCount[u.name] = (nameCount[u.name] || 0) + 1;
for (const u of units) {
  if (nameCount[u.name] > 1 && !u.unitName && !u.loreName && u.number) u.name = `${u.name} (${faction.labels.unit.toLowerCase()} ${u.number})`;
}

export const isHome = (r) => r.army === faction.homeArmy;
export const isUnconfirmed = (name) => faction.unconfirmed.some((u) => name && name.includes(u));

export const groups = faction.groups.map((g) => ({
  ...g,
  units: units.filter((u) => isHome(u) && u.group === g.slug),
  characters: characters.filter((c) => isHome(c) && c.group === g.slug),
}));

// Faction-defined sections for kindredless formations (e.g. the Iron Hearth).
const sectionDefs = faction.sections || [];
for (const r of [...units, ...characters]) {
  if (isHome(r) && !r.group) r.section = sectionDefs.find((s) => s.match(r))?.slug || null;
}
export const sections = sectionDefs.map((s) => ({
  ...s,
  units: units.filter((u) => u.section === s.slug),
  characters: characters.filter((c) => c.section === s.slug),
}));

export const ungrouped = {
  units: units.filter((u) => isHome(u) && !u.group && !u.section),
  characters: characters.filter((c) => isHome(c) && !c.group && !c.section),
};

// Where a record sits: its kindred, a faction section, above the kindreds, or a guest.
export function placeOf(r) {
  const g = faction.groups.find((x) => x.slug === r.group);
  if (g) return { key: g.slug, name: g.name, swatch: g.swatch, href: `groups/${g.slug}/` };
  const s = sectionDefs.find((x) => x.slug === r.section);
  if (s) return { key: s.slug, name: s.name, swatch: s.swatch, href: `units/#${s.slug}` };
  if (isHome(r)) return { key: 'none', name: faction.labels.ungrouped };
  return { key: 'guests', name: faction.labels.guests };
}

export const guests = {
  units: units.filter((u) => !isHome(u)),
  characters: characters.filter((c) => !isHome(c)),
};

// Named pack leaders who aren't characters in their own right (Arvid Krayr, Torr Leifson…).
const characterNameSet = new Set(characters.map((c) => c.name));
export const packLeaders = units
  .filter((u) => isHome(u) && u.leader && !characterNameSet.has(u.leader.split(',')[0].trim()))
  .map((u) => ({ name: u.leader, unit: u }));

export const findCharacter = (slug) => characters.find((c) => c.slug === slug);
export const findUnit = (slug) => units.find((u) => u.slug === slug);
export const groupBySlug = (slug) => groups.find((g) => g.slug === slug);

export const totals = {
  models: rows.filter(isHome).reduce((n, r) => n + r.models, 0),
  units: units.filter(isHome).length,
  characters: characters.filter(isHome).length,
};

// Characters attached to a unit by sharing its unit name (e.g. Skorri → Hrafnfang).
export const attachedTo = (unit) => characters.filter((c) => unit.unitName && c.unitName === unit.unitName);
// Only when the name picks out one unit; a shared formation name (The Iron Hearth) links nowhere.
export const unitFor = (character) => {
  const matches = units.filter((u) => character.unitName && u.unitName === character.unitName);
  return matches.length === 1 ? matches[0] : undefined;
};
