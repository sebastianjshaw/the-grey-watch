// Faction config for the Grey Watch. Everything faction-specific lives here,
// in content/grey-watch/ (prose) and in design-system/themes/grey-watch.css (look).
// To add a faction, copy this folder, change the values, and add a theme.

export default {
  id: 'grey-watch',
  theme: 'grey-watch',
  // Served at the root of the shared Pages site.
  path: '',
  name: 'The Grey Watch',
  subtitle: '14th Great Company of the Vlka Fenryka',
  tagline: 'The company that was lost and came back.',
  homeArmy: '14th Great Company',

  // Where the sheet lives. The build pulls a CSV from the URL in this env var
  // (a published-to-web CSV link for the tab). Without it, the committed
  // snapshot in data/grey-watch.sheet.json is used.
  sheet: {
    workbook: '40K Army Structures',
    tab: 'Space Wolves',
    csvUrlEnv: 'SHEET_CSV_URL_GREY_WATCH',
    // Published-to-web CSV of the Space Wolves tab. The env var above overrides it.
    csvUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRCmwFPD_CMKHlDU1BBgH9Gu0gVUhJlfYI_zeusSBa-Pup4IyC260Fm-rl6nNk6fOzm-KBHmPNt23oY/pub?output=csv',
    snapshot: 'data/grey-watch.sheet.json',
  },

  // Sheet header → field. Only the headers named here are read.
  // `id` is optional: add an "ID" column to the sheet to pin slugs (recommended).
  columns: {
    id: 'ID',
    army: 'Army',
    designation: 'Designation',
    group: 'Kindred',
    number: 'Pack number',
    type: 'Type',
    loreName: 'Lore Name',
    unitName: 'Pack Name',
    leader: 'Pack Leader',
    models: 'Models',
    leaderWeapons: 'Leader Weapons',
    weapons: 'Weapons',
    specialWeapons: 'Special Weapons',
    colour: 'Shoulder Color',
    insignia: 'Insignia',
    insigniaName: 'Column 13',
    meaning: 'Meaning',
    description: 'Description',
    notes: 'Column 1',
  },

  // Map the raw group cell to a group slug (or null for "above the kindreds").
  groupOf: (cell) => {
    const v = (cell || '').toLowerCase();
    if (v.startsWith('járn') || v.startsWith('jarn')) return 'jarnungar';
    if (v.startsWith('malm')) return 'malmungar';
    if (v.startsWith('eir')) return 'eirungar';
    return null;
  },

  characterDesignations: ['Character', 'Epic Hero'],

  labels: {
    group: 'Kindred',
    groups: 'Kindreds',
    unit: 'Pack',
    units: 'Packs and formations',
    leader: 'Pack leader',
    character: 'Character',
    characters: 'Characters',
    household: 'The Jarl’s household',
    ungrouped: 'Above the kindreds',
    guests: 'Guests and allies',
    sagas: 'Sagas',
    heraldry: 'Heraldry',
    gallery: 'Gallery',
    colour: 'Shoulder colour',
  },

  groups: [
    {
      slug: 'jarnungar',
      trim: 'Leadbelcher, Nuln Oil, Stormhost Silver edge',
      name: 'Járnungar',
      short: 'the Járn',
      metal: 'Iron',
      heirloom: 'The iron shield boss',
      swatch: 'var(--kindred-iron)',
    },
    {
      slug: 'malmungar',
      trim: 'Balthasar Gold, Agrax Earthshade, Gehenna’s Gold edge',
      name: 'Malmungar',
      short: 'the Malm',
      metal: 'Bronze',
      heirloom: 'The bronze war-horn',
      swatch: 'var(--kindred-bronze)',
    },
    {
      slug: 'eirungar',
      trim: 'Fulgurite Copper, Nihilakh Oxide in recesses',
      name: 'Eirungar',
      short: 'the Eir',
      metal: 'Copper',
      heirloom: 'The copper-sheathed standard pole',
      swatch: 'var(--kindred-copper)',
    },
  ],

  // Formations that sit outside the kindreds but get their own section,
  // split out of "Above the kindreds". Only rows with no kindred are considered.
  sections: [
    {
      slug: 'iron-hearth',
      name: 'The Iron Hearth',
      swatch: 'var(--kindred-iron)',
      description: 'Jarek Ironhand’s charge: the Iron Priest, his servitor, the company’s Dreadnought and the vehicles of the Iron Hearth.',
      match: (r) => r.unitName === 'The Iron Hearth' || r.number === '19',
    },
  ],

  // Heraldry page: the table of each pack's marking from the sheet.
  trims: {
    title: 'Kindred trims',
    column: 'Trim recipe',
    note: 'The trim marks the kindred. The runes are each pack’s own, from the army sheet.',
  },
  markings: {
    title: 'Pack shoulder runes',
    insignia: 'Rune',
    note: 'From the army sheet. The rune sits on the right pauldron as the pack marking.',
  },

  // Model photos: <photoDir>/<unit-or-character-slug>-<n>.jpg
  photoDir: 'photos/the-grey-watch',

  // Banner art shown on the heraldry page (paths under public/).
  banners: {
    caption: 'The ancient banners as print strips: each folds over at the dashed line, so the top half is the back of the banner.',
    images: [
      {
        src: 'banners/ancient-banners-1.png',
        alt: 'The company banner: a black strip edged in steel with XIV, the raven skull, the three kindred diamonds and a rune column, shown front and back.',
      },
      {
        src: 'banners/ancient-banners-2.png',
        alt: 'The Eirungar banner: a verdigris strip edged in copper with the raven skull on a black shield and a rune column, shown front and back.',
      },
    ],
  },

  // Character slugs shown on the household page, in order.
  // Site-side kindred overrides, by slug, for rows whose sheet kindred is their
  // origin rather than where they stand. null = above the kindreds.
  // Skorri came from the Járnungar, but as Jarl he leads none of them; Gunnar does.
  groupOverrides: { 'skorri-haldorsson': null },

  household: ['skorri-haldorsson', 'jarek-ironhand', 'ulfric-shadeborn'],

  // Invented names not yet confirmed by Seb. Any page mentioning one in its
  // frontmatter `unconfirmed` list, or any character with one of these names,
  // shows an "unconfirmed" marker.
  unconfirmed: [
    'Grimkel',
    'Kaldrvik',
    'Sölvi',
    'Hafgerding',
    'Hallvard Hornsong',
    'Bjarki Frostbane',
    'Sigvald Runeskin',
    'Kolbjorn Stillfrost',
  ],
};
