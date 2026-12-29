// Faction config for the Ork Hoard. Proves the white-label setup:
// same code, different sheet columns, groups, labels and theme.

export default {
  id: 'ork-hoard',
  theme: 'ork-hoard',
  // Served at /the-grey-watch/orks/ on the shared Pages site, for now.
  path: 'orks',
  name: 'Waaagh! Gorgrot',
  subtitle: 'Da Big Detour',
  tagline: 'Went into da warp for da Third War. Came out for da Fourth.',
  homeArmy: 'Waaagh! Gorgrot (Da Big Detour)',

  sheet: {
    workbook: '40K Army Structures',
    tab: 'Ork Hoard',
    csvUrlEnv: 'SHEET_CSV_URL_ORK_HOARD',
    // The same published workbook, Ork Hoard tab (gid 346208580).
    csvUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRCmwFPD_CMKHlDU1BBgH9Gu0gVUhJlfYI_zeusSBa-Pup4IyC260Fm-rl6nNk6fOzm-KBHmPNt23oY/pub?gid=346208580&single=true&output=csv',
    snapshot: 'data/ork-hoard.sheet.json',
  },

  columns: {
    id: 'ID',
    army: 'Army',
    designation: 'Designation',
    group: 'Clan',
    number: 'Mob number',
    type: 'Type',
    loreName: 'Lore Name',
    unitName: 'Mob Name',
    leader: 'Mob Leader',
    models: 'Models',
    leaderWeapons: 'Leader Weapons',
    weapons: 'Weapons',
    specialWeapons: 'Special Weapons',
    colour: 'Colours',
    insignia: 'Insignia',
    description: 'Description',
  },

  // "Evil Sunz (Da Lost Lot)" → da-lost-lot; "Da Armageddon Boyz" → da-armageddon-boyz.
  groupOf: (cell) => {
    const v = (cell || '').toLowerCase();
    if (v.includes('lost lot')) return 'da-lost-lot';
    if (v.includes('armageddon')) return 'da-armageddon-boyz';
    return null;
  },

  characterDesignations: ['Character', 'Epic Hero'],

  labels: {
    group: 'Lot',
    groups: 'Da Lots',
    unit: 'Mob',
    units: 'Mobz',
    leader: 'Mob boss',
    character: 'Big Ork',
    characters: 'Bosses and Big Orks',
    household: 'Gorgrot’s Command',
    ungrouped: 'Unattached',
    guests: 'Visitors',
    sagas: 'Tales',
    heraldry: 'Glyphs and colours',
    gallery: 'Gallery',
    colour: 'Colours',
  },

  groups: [
    {
      slug: 'da-lost-lot',
      trim: 'Bright yellow-green skin (Warboss Green, Skarsnik Green highlights); clean, saturated finish; bright metal, minimal rust.',
      name: 'Da Lost Lot',
      short: 'the Lost Lot',
      metal: 'Clean, bright metal',
      swatch: 'var(--ork-lost)',
    },
    {
      slug: 'da-armageddon-boyz',
      trim: 'Dark olive skin (Waaagh! Flesh, Warboss Green highlights); ash dust, chipped paint over rust, mud and faded cloth.',
      name: 'Da Armageddon Boyz',
      short: 'the locals',
      metal: 'Ash, chips and rust',
      swatch: 'var(--ork-armageddon)',
    },
  ],

  trims: {
    title: 'How to tell da lots apart',
    column: 'Skin and finish',
    note: 'Clan colours vary mob by mob. What marks the lot is the skin and the wear, from the army sheet.',
  },
  markings: {
    title: 'Mob colours and glyphs',
    insignia: 'Glyph',
    note: 'From the army sheet: each mob’s colours and glyph.',
  },

  photoDir: 'photos/ork-hoard',

  household: ['warboss-gorgrot', 'gloomgob'],

  // Names the site gives to sheet rows with an empty Mob Leader. Invented, so
  // also listed as unconfirmed. Type a name into the sheet and it wins.
  fillLeaders: [
    { group: 'da-armageddon-boyz', type: 'Warboss in Mega Armour', leader: 'Warboss Krogg Ironbelly' },
    { group: 'da-armageddon-boyz', type: 'Warboss', leader: 'Warboss Snagga Ashmaw' },
  ],

  unconfirmed: ['Krogg Ironbelly', 'Snagga Ashmaw'],
};
