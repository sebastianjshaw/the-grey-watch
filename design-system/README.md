# Design system

Edit the look here without touching pages or data.

| File | What it holds | Edit it when |
|---|---|---|
| `tokens.css` | Faction-agnostic scales: space, type sizes, radii, layout widths, motion | You want different rhythm or sizing everywhere |
| `themes/<faction>.css` | Colours, fonts and banner shape for one faction, scoped to `[data-theme="<faction>"]` | You want a faction to look different |
| `components.css` | Base elements and `ds-*` components. Reads tokens only | You want a component to behave differently |

Rules:

- Components never use raw colours or font names. If a component needs a new value, add a token to every theme.
- Every theme sets the same semantic tokens (`--color-*`, `--font-*`, `--heading-*`, `--banner-notch`). Raw palette tokens (`--palette-*`) are private to a theme.
- A new faction needs a theme file here, an import in `src/layouts/Base.astro`, and `theme` set in its faction config.

The live reference is the `/design-system/` page on the site, which renders every token and component in both themes.
