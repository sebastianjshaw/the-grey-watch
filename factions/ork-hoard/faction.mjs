// Faction config for the Ork Hoard. Proves the white-label setup:
// same code, different sheet columns, groups, labels and theme.

export default {
  id: 'ork-hoard',
  theme: 'ork-hoard',
  name: 'Waaagh! Gorgrot',
  subtitle: 'Da Big Detour',
  tagline: 'Went into da warp for da Third War. Came out for da Fourth.',
  homeArmy: 'Waaagh! Gorgrot (Da Big Detour)',

  sheet: {
    workbook: '40K Army Structures',
    tab: 'Ork Hoard',
    csvUrlEnv: 'SHEET_CSV_URL_ORK_HOARD',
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
      name: 'Da Lost Lot',
      short: 'the Lost Lot',
      metal: 'Clean, bright metal',
      swatch: 'var(--ork-lost)',
    },
    {
      slug: 'da-armageddon-boyz',
      name: 'Da Armageddon Boyz',
      short: 'the locals',
      metal: 'Ash, chips and rust',
      swatch: 'var(--ork-armageddon)',
    },
  ],

  photoDir: 'photos/ork-hoard',

  household: ['warboss-gorgrot', 'gloomgob'],

  unconfirmed: [],
};
