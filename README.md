# MoodBoard Editorial Folio

MoodBoard V2.1 is a mobile-first, installable visual-news prototype. It turns a finite dated snapshot into two primary experiences: a context-led Mosaic and a focused Reader with retained sources, uncertainty, next steps, and correction history.

The active validation edition is dated **2026-07-16** and contains 36 original story syntheses, 9 topic clusters, and 36 source records. It is a prototype, not a live publisher or automated news feed.

A protected V2.1 visual-parity edition is available at `/reference/v2-1`, with direct Reader routes under `/reference/v2-1/story/:slug`. It contains six verified stories and seven local, provenance-tracked visual assets. Production `/` and `/story/:slug` routes remain unchanged pending visual approval.

## Product shape

- **Mosaic:** one expanded topic, four numbered stories, recommendation controls, and supporting questions.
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

`npm test` runs the unit/component and full production-browser suites. The current branch verifies 11 unit/component tests plus 28 Playwright tests, including production regressions, protected-route flows, axe scans, seven responsive sizes, direct navigation, saved-state persistence, visual evidence, and offline reload coverage.

See [Docs/PROTOTYPE_VALIDATION_REPORT.md](Docs/PROTOTYPE_VALIDATION_REPORT.md) for exact results, visual deviations, accessibility notes, bundle findings, and remaining manual checks.

## Content workflow

- `content/current.json` points to the active immutable snapshot.
- Dated content lives in `content/snapshots/YYYY-MM-DD/`.
- Create a new dated folder for an editorial refresh; do not mutate a published snapshot.
- Store original MoodBoard synthesis and source metadata only. Never mirror full articles.
- Run `npm run validate:content` before activating or committing a snapshot.

The retained research decisions for this edition are recorded in `content/snapshots/2026-07-16/research-log.md`.

The protected V2.1 edition is kept separately in `content/reference-v2-1/`. Promotion requires a new dated snapshot; the frozen `2026-07-16` folder must not be edited.

## Image workflow

Production artwork is project-owned code-native SVG in `assets/source/`. `npm run build:images` creates responsive AVIF/WebP derivatives, PWA icons, and the public asset manifest. Third-party inspiration screenshots are not shipped because reusable rights were not established.

The protected V2.1 edition adds three locally retained licensed/public-domain photographs and four project-owned editorial plates. Attribution and processing details are in [Docs/V2_1_IMAGE_SOURCING_LOG.md](Docs/V2_1_IMAGE_SOURCING_LOG.md) and [Docs/ASSET_ATTRIBUTIONS.md](Docs/ASSET_ATTRIBUTIONS.md).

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
