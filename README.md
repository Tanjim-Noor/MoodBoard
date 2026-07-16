# MoodBoard Editorial Folio

MoodBoard V2.1 is a mobile-first, installable visual-news prototype. It turns a finite dated snapshot into two primary experiences: a context-led Mosaic and a focused Reader with retained sources, uncertainty, next steps, and correction history.

The active immutable snapshot is **2026-07-16-v2-1**. It retains the 36-story legacy corpus and adds the approved six-story V2.1 edition, for 42 original story syntheses, 10 topic records, and 47 source records. It is a prototype, not a live publisher or automated news feed.

The approved V2.1 Mosaic and Reader are now the production experience at `/` and `/story/:slug`. The protected `/reference/v2-1` routes remain as stable comparison aliases. Legacy story URLs continue to resolve through the compatibility Reader.

## Product shape

- **Mosaic:** one expanded topic, four numbered primary stories, a disagreement spread, two supporting stories, and a definitive edition colophon.
- **Reader:** direct story access, local save/share controls, long-form synthesis, source transparency, and correction history.
- **Supporting routes:** Topics, Saved, Profile, source methodology, offline, and not found.
- **Local-first preferences:** follows, saves, category, reading scale, motion preference, and Mosaic scroll restoration remain in the browser.
- **PWA:** same-origin app shell, edition data, fonts, icons, and image derivatives are precached; external publisher pages are never cached.

## Stack

React 19, strict TypeScript, Vite, React Router, Zod, date-fns, Lucide, Vitest, Playwright, axe, `vite-plugin-pwa`, Workbox, Sharp, and OpenAI Sites.

The browser build is emitted to `dist/`. Sites-specific output includes:

- `dist/server/index.js` — SPA fallback worker.
- `dist/.openai/hosting.json` — persisted Sites project configuration.
- `dist/client/manifest.webmanifest` and `dist/client/sw.js` — install/offline assets.

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Production preview:

```bash
npm run build
npm run preview
```

## Validation commands

```bash
npm run validate:content
npm run build:images
npm run typecheck
npm run lint
npm run format:check
npm run test:unit
npm run test:e2e
npm run test:a11y
npm run test:visual
```

`npm test` runs the unit/component and full production-browser suites. Coverage includes production and comparison routes, legacy URL compatibility, axe scans, seven responsive sizes, direct navigation, saved-state persistence, visual evidence, and offline reload coverage.

See [Docs/PROTOTYPE_VALIDATION_REPORT.md](Docs/PROTOTYPE_VALIDATION_REPORT.md) for exact results, visual deviations, accessibility notes, bundle findings, and remaining manual checks.

## Content workflow

- `content/current.json` points to the active immutable snapshot.
- Dated content lives in `content/snapshots/YYYY-MM-DD/`; same-day promoted revisions may use a descriptive suffix.
- Create a new dated or revision folder for an editorial refresh; do not mutate a published snapshot.
- Store original MoodBoard synthesis and source metadata only. Never mirror full articles.
- Run `npm run validate:content` before activating or committing a snapshot.

The retained research decisions for this edition are recorded in `content/snapshots/2026-07-16-v2-1/research-log.md`.

The source presentation package remains in `content/reference-v2-1/`. Its promoted content is copied into `content/snapshots/2026-07-16-v2-1/`; the base `2026-07-16` snapshot remains byte-unchanged.

## Image workflow

Production artwork is project-owned code-native SVG in `assets/source/`. `npm run build:images` creates responsive AVIF/WebP derivatives, PWA icons, and the public asset manifest. Third-party inspiration screenshots are not shipped because reusable rights were not established.

The V2.1 edition uses three locally retained licensed/public-domain photographs and four project-owned editorial plates. Attribution and processing details are in [Docs/V2_1_IMAGE_SOURCING_LOG.md](Docs/V2_1_IMAGE_SOURCING_LOG.md) and [Docs/ASSET_ATTRIBUTIONS.md](Docs/ASSET_ATTRIBUTIONS.md).

## Sites deployment

The repo is bound to the Sites project recorded in `.openai/hosting.json`. A release must follow this order:

1. Commit and validate the exact source state.
2. Push that commit to the Sites source repository using a short-lived credential.
3. Build and package `dist/` from the same commit.
4. Save a Sites version with that commit SHA and archive.
5. Deploy only the saved version, then verify direct app routes, manifest, service worker, local assets, and external source links.

Git remains the source of truth. Hosting-only fixes must be made here and committed.

## Known limits

- No account, database, CMS, live API, social metrics, or infinite feed.
- Browser-local preferences do not sync across devices.
- The content snapshot does not refresh itself.
- External sources require connectivity and may later move.
- Physical-device screen-reader, install-prompt, forced-colour, and cross-browser 200% zoom checks remain manual release gates.
