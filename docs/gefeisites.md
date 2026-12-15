# GeFeiSites Export & Pre-Publish SEO Workflow

This template treats the local repository as the **single source of truth** for styling, structured data, and SEO validation before syncing to GeFeiSites.

## 1. Styling Single Source of Truth

- Customize brand colors via the 4 `--brand*` lines in `src/styles/globals.css`.
- Customize typography, radius, table surfaces, and verdict callouts in `src/styles/theme-tokens.css` (and optional `theme/style.css`).
- **Never bypass local source files** by editing remote `style.css` directly with `theme_put`; doing so causes theme-version conflicts on the next sync.
- `scripts/export-gefeisites.mjs` merges `theme-tokens.css`, optional `theme/style.css`, and compiled CSS without stripping `.prose`, `table`, or `@media (max-width: 640px)` rules.

## 2. Pre-Publish Command & Pure-Engine Sync

Run the local build, SEO HTML gates, and GeFeiSites export in one step:

```bash
pnpm gefei:prepare
```

This runs:
1. `pnpm build` — builds static pages into `dist/`.
2. `pnpm check-seo` (`scripts/check-seo-gates.ts`) — verifies every built route has 1 `<h1>`, no heading skips (`h1 -> h3`), no leaked `body>sources` strings, valid JSON-LD, `FAQPage` schema on populated `/faq/` routes, and `alt` attributes on all `<img>` tags (while explicitly allowing `alt=""` on decorative images).
3. `pnpm export:gefeisites` (`scripts/export-gefeisites.mjs`) — generates `gefeisites-export/theme/style.css`, per-route payloads preserving all `<script type="application/ld+json">` blocks in `headPatch`, and `manifest.json`.

When syncing and publishing to GeFeiSites, keep `--pure-engine` enabled and **always publish before running external SEO/GEO audits** so audits inspect the live public version rather than stale drafts.
