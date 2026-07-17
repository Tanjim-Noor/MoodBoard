# MoodBoard V2.3.3 Implementation Report

## Outcome

V2.3.3 replaces the no-image fallback with a mandatory-image contract across the complete Campus corpus. It restores 25 Mosaic cards and 24 Reader openings while preserving the immutable content snapshot, earlier presentation versions, direct routes, source records, Saved behavior, and offline architecture.

## Product and pipeline changes

- Added a Zod V2.3.3 media schema, deterministic manifest, source-format/visual-content taxonomy, candidate/review records, and runtime maps.
- Generated 631 candidates, 608 local AVIF/WebP derivative files, and 70 contact sheets.
- Made all 70 card and 70 Reader roles image-required and approval-backed.
- Added compact/wide role crops and per-role ratios instead of showing full posters with illegible embedded copy.
- Added Composer rules for complete card/Reader coverage, first-two coverage, supporting media, topic/card crop distinction, and validation failure on missing media.
- Added V2.3.3 Mosaic and ACCA B2-Human review routes.
- Fixed inherited `text-first` CSS treatment so restored Reader heroes cannot be hidden at runtime.
- Made crop alt text describe the selected visual content rather than excluded poster elements.
- Retained full intrinsic poster/source records later in Readers.
- Added a six-part typographic folio pathway and kept the A+ topic opener.
- Added decoded-image capture and non-blank original-record pixel validation.

## Key locations

- Schema/runtime: `src/content/v2-3-3/`
- Overrides/manifest/reviews: `content/presentation/2026-07-17-v2-3-3/`
- Generator/validators/capture: `scripts/v2-3-3/`
- Local derivatives: `public/assets/editorial/v2-3-3/`
- Evidence: `artifacts/v2-3-3/`
- Unit and browser coverage: `tests/unit/v2-3-3-mandatory-image.test.ts`, `tests/e2e/moodboard.spec.ts`

## Verified pipeline result

- 70 image-led cards and 70 image-led Readers.
- 25 restored cards and 24 restored Reader openings.
- 631 candidates and 608 derivative files.
- 70 contact sheets and 70 structured review records.
- 0 blocked stories.
- Publication state: `human-pending`.

## Validation commands

```text
npm run images:v2.3.3:build
npm run images:v2.3.3:validate
npm run screenshots:v2.3.3
npm run screenshots:v2.3.3:check
npm run typecheck
npm run lint
npm run test:unit
npm run test:e2e
npm run build
npm run textlint:v2.3.3
npm run validate:v2.3.3
```

## Evidence

Canonical Mosaic and Reader top/full captures exist at 320x568, 360x800, 390x844, 430x932, and 768x1024. Targeted card crops, Reader crops, original record, pathway, colophon, comparisons, transient states, decoded-image audit, and all contact sheets are included.

## Final validation result

- Full `validate:v2.3.3` gate: passed.
- Content: 42 protected root stories and 70 Campus Readers across 12 finite folios passed.
- Tokens: 22 OKLCH colors passed; minimum body contrast 15.25:1, muted text 8.79:1, focus 5.17:1.
- Unit tests: 35 passed across 8 files.
- Production Playwright: 63 passed, including all V2.3.3 media checks and the full axe route matrix.
- Evidence validator: 70 review records, 70 contact sheets, decoded images, and non-blank original-record pixels passed.
- Skill package: Skill Creator quick validation and six forward-test scenarios passed.
- Production build: passed; Workbox generated 1,453 precache entries.
- TypeScript, ESLint, content validation, media validation, and V2.3.3 text lint: passed.

## Known boundary

The Campus Reader bundle remains large because the deterministic manifest is imported with all crop records; Vite reports the existing non-blocking chunk-size advisory. Engineering evidence cannot grant human aesthetic acceptance or publication approval. No deployment was attempted.
