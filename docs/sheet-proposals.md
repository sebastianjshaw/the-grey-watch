# Proposed sheet changes

The site reads the sheet as it is today; nothing in it has been changed. These are suggestions, roughly in order of value. Each one is optional.

## 1. Add an `ID` column (both tabs)

Slugs are currently derived from Pack Name, Lore Name or Type. If a pack is renamed, its URL and any Markdown file keyed to it move too. An `ID` column (any short unique value, such as `hrafnfang` or `iron-hearth-predator`) pins them. The importer already reads it when present and fails the build on duplicates.

## 2. Conflicts between the sheet and the lore doc

The site follows the sheet for now. Each needs a decision:

| What | Sheet says | Lore doc says |
|---|---|---|
| The Long Shadow (Wolf Scouts 2006) | Malmungar | Eirungar |
| The Ashen Wolves (Wolf Scouts 2000) | Eirungar | Malmungar |
| The Pale Hunters' description | Begins "The Long Shadow move ahead of fate itself…" | n/a; looks copied from The Long Shadow |
| Hrafnfang | Pack Name for Skorri, Hallvard, Bjarki and the Terminators | Arvid Krayr's Wolf Guard Terminators only |

## 3. Rows to tidy

- **Duplicate Iron Priest.** Row 28 is a second "Iron Priest" with no leader and 0 models. It shows on the site as a unit called "Forgemaster". Delete it, or give it a name if it's meant to be a second priest.
- **Unassigned Rhino.** Row 29 (pack 19, bronze, Mannaz) has no pack name or kindred, while row 16's Rhino is Hadr's Guard's. Who does the second Rhino carry?
- **Pack numbers are reused.** 19 covers the whole Iron Hearth plus the Rhino; 9, 10 and 14 are shared by a pack and its transport or outriders. Fine if "pack number" means "formation"; otherwise number them uniquely.
- **Iron Hearth vehicles** (Predator, Whirlwind, Stormhawk, Servitor) list Jarek Ironhand as Pack Leader. The site treats them as members of The Iron Hearth formation, not as Jarek's own units.
- **Headers.** `Column 13` holds the rune name and `Column 1` holds model notes and links; `Column 2` and `Column 3` are empty. Renaming them (e.g. `Rune name`, `Model notes`) would make the column map self-explanatory. Update `factions/grey-watch/faction.mjs` if you do.
- **Typos the site shows as-is:** "Assasins", "Ordo Mallus Inquistor", "Storm Sheild", "MIssile Launcher", "Astreaus" (Astraeus), "Landspeeder".

## 4. Ork Hoard tab

- Clan cells mix the clan and the lot, e.g. "Evil Sunz (Da Lost Lot)". The site groups by the lot in brackets. Separate `Clan` and `Lot` columns would be cleaner.
- Most Lost Lot mobs have no Mob Name, so the site titles them by type and shows the mob number.

## 5. Optional later

- A painting status column (from a fixed list) if you ever want a "left to paint" view. Not built, since painting tracking lives in Liber Pigmenta.
- Separate tabs per entity (Units, Characters, Wargear) as originally proposed. Not needed yet: one tab per army works with the column map.
