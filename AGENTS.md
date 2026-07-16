# MoodBoard Agent Guide

## Canonical references

- Product specification: `Docs/05_MoodBoard_V2.1_Design_Specification.md`
- Decision history: `Docs/04_MoodBoard_V1_to_V2.1_Design_History.md`
- Visual references: `Docs/Mosaic View V2.1.png` and `Docs/Reader View V2.1.png`
- Master build brief: `Docs/MoodBoard_Codex_PWA_Master_Prompt.md`

## Protected decisions

- Static-first React, strict TypeScript, Vite, React Router, Zod, and Workbox.
- Two primary views: Mosaic and Reader; no intermediate Topic Board.
- Editorial Folio identity, finite edition, direct story access, transparent sources.
- Maximum two Mosaic columns; one-column narrow/large-text fallback.
- No authentication, database, live news API, social metrics, or infinite feed.
- Never shrink or clip text to preserve composition.

## Content and assets

- Active snapshot: `content/snapshots/2026-07-16-v2-1`; pointer: `content/current.json`.
- The base `content/snapshots/2026-07-16` and all published snapshots are immutable; create a new dated or revision folder for later editorial changes.
- Every content change must pass `npm run validate:content`.
- Store only original MoodBoard synthesis, source metadata, and links; never copy full articles.
- Never hotlink images. Retained third-party assets require verified licence metadata and attribution.
- Production illustrations are project-owned SVGs in `assets/source/`; regenerate AVIF/WebP with `npm run build:images`.
- Local prototype state is versioned under `moodboard:preferences:v1`; keep migrations backward-compatible.
- PWA output uses `vite-plugin-pwa`/Workbox; all same-origin folio assets are precached, external source pages are not.
- Sites project: `appgprj_6a5860efbd688191972616b127bd1fd4`; Git source must be pushed before saving a version.

## Working rules

- Production `/` and `/story/:slug` use the V2.1 Mosaic and Reader; `/reference/v2-1` aliases remain available for comparison.
- Use `codex/` branches for changes; never force-push or discard user work.
- Keep `Docs/` casing and `Reader View V2.1.png` filename.
- Keep this file concise; update only durable architecture, commands, snapshot, or release rules.
- Run the scoped checks before each phase commit and the full validation suite before release.
- Test commands: `npm run test:unit`, `npm run test:e2e`, `npm run test:a11y`, and `npm run test:visual`.
- Release source of truth: root `README.md`; validation evidence: `Docs/PROTOTYPE_VALIDATION_REPORT.md`.
