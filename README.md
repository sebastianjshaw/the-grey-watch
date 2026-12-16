# The Grey Watch

A static site for the Grey Watch, 14th Great Company of the Space Wolves, built so the same code can run another army (the Ork Hoard is wired in as the second faction).

- **Data:** the "40K Army Structures" Google Sheet, pulled at build time. Never live.
- **Prose:** Markdown in `content/<faction>/`, keyed to the slugs the sheet produces.
- **Look:** a separate design system in `design-system/` (tokens, per-faction themes, components).
- **Hosting:** GitHub Pages via GitHub Actions.

## Run it

```bash
npm install
npm run dev            # Grey Watch
npm run dev:orks       # same site, Ork Hoard faction and theme
npm run build          # pulls the sheet (if configured), then builds to dist/
```

Node 22.23 or later (Astro 7).

## How it fits together

| Path | What it is |
|---|---|
| `factions/<id>/faction.mjs` | Everything faction-specific: name, sheet tab, column map, group definitions (kindreds or clans), labels, household, unconfirmed names, theme |
| `factions/index.mjs` | Picks the faction from `FACTION` (default `grey-watch`) |
| `data/<id>.sheet.json` | Snapshot of the sheet tab. Used whenever a live fetch isn't configured or fails |
| `scripts/fetch-sheet.mjs` | Fetches the tab as CSV from the faction's `SHEET_CSV_URL_*` variable and refreshes the snapshot |
| `src/lib/army.mjs` | Turns sheet rows into units, characters and groups using the column map |
| `content/<id>/pages/` | Home, household and heraldry prose |
| `content/<id>/groups/<slug>.md` | One per kindred or clan |
| `content/<id>/characters/<slug>.md` | Optional extra lore for a character |
| `content/<id>/units/<slug>.md` | Optional extra lore for a pack |
| `content/<id>/sagas/<slug>.md` | Sagas. Frontmatter `characters:` and `groups:` list slugs to cross-link |
| `design-system/` | Tokens and themes. See its README. Live reference at `/design-system/` |

### Photos

Drop photos in the faction's `photoDir` (`photos/the-grey-watch/` for the Wolves), named by the unit or character slug plus a number: `hallvard-hornsong-1.jpg`, `the-horn-riders-2.jpg`. Case and spaces don't matter. The build resizes them, adds them to that unit's or character's page and to the gallery, and lists any file it can't match. The slug is the last part of the page's URL.

### Unconfirmed names

Invented names that Seb hasn't confirmed are listed in `unconfirmed` in the faction config and in each Markdown file's frontmatter. Pages show them in a warning callout and character cards carry an "unconfirmed" badge. Remove a name from both places once it's settled.

### Adding a faction

1. Copy `factions/grey-watch/` to `factions/<new-id>/` and edit it. The `columns` map is how a differently laid-out sheet tab is read.
2. Register it in `factions/index.mjs`.
3. Add `design-system/themes/<new-id>.css` and import it in `src/layouts/Base.astro`.
4. Add a snapshot in `data/` and prose in `content/<new-id>/`.
5. Give it a `path` in its config. Every faction is built into the same Pages site: the Grey Watch at the root, the Ork Hoard at `/orks/` (`path: 'orks'`). Add a build step for it in `.github/workflows/deploy.yml`, after the root faction, since each build empties its own output folder.

## Pulling the sheet at build time

GitHub Actions can't read a private sheet. Two options, in order of effort:

1. **Publish the tab to the web as CSV** (File → Share → Publish to web → the tab → CSV). Anyone with the link can read that tab, but it isn't listed anywhere. Put the link in a repository secret named `SHEET_CSV_URL_GREY_WATCH` (or `SHEET_CSV_URL_ORK_HOARD` for the Orks; each faction reads its own).
2. **Service account.** Share the sheet with a Google service account and fetch with its key. Keeps the sheet private; more setup. Not built yet.

The Grey Watch's published CSV link is set as `csvUrl` in its faction config, so no secret is needed; a secret overrides it. With no URL at all, the build uses the committed snapshot, so the site still deploys. To refresh the snapshot by hand, run `SHEET_CSV_URL_GREY_WATCH=… npm run fetch-sheet` and commit `data/`.

## Deploying

The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`, on demand, and nightly (to pick up sheet edits). One-off setup: in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.

The site is served at `https://sebastianjshaw.github.io/the-grey-watch/`. The Ork Hoard is at `https://sebastianjshaw.github.io/the-grey-watch/orks/`. For a custom domain, set `SITE_ROOT=/` in the workflow.
