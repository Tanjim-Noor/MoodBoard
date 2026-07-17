# MoodBoard V2.3.2 Implementation Report

## Outcome

V2.3.2 implements the human-selected Mosaic A+ and Reader B2 directions through a versioned crop-aware presentation pipeline. The immutable Campus snapshot, V2.1 root routes, V2.3.1 review routes, source links, local-image boundary, and PWA architecture remain intact.

## Product changes

- Added separate compact and wide ceremony crops.
- Removed motifs from V2.3.2 human imagery.
- Tightened the split opener and grouped its title.
- Replaced generic source-policy context with topic-specific folio context.
- Removed empty text-first media regions and reduced card summary density.
- Added explicit high-contrast colophon colors.
- Added the cropped ACCA B2 source banner and derivative-specific alt text.
- Moved the three-step pathway after the introduction.
- Consolidated repeated ACCA facts and actions.
- Preserved and labelled the full original announcement.

## Crop and evidence systems

- Zod crop schema and runtime maps: `src/content/v2-3-2/`.
- Crop-aware picture component: `src/components/CropAwareEditorialImage.tsx`.
- Deterministic generator and validators: `scripts/v2-3-2/`.
- Manual overrides and generated manifest: `content/presentation/2026-07-17-v2-3-2/`.
- Local derivatives: `public/assets/editorial/v2-3-2/`.
- New evidence only: `artifacts/v2-3-2/`.
- Unit and browser coverage: `tests/unit/v2-3-2-crop.test.ts` and `tests/e2e/moodboard.spec.ts`.

The manifest contains 70 story records, 12 topic records, 132 crop candidates, 33 structured visual reviews, 412 local AVIF/WebP derivative files, zero unresolved engineering reviews, and a mandatory human-pending publication state.

## Canonical and state evidence

Canonical Mosaic and Reader top and full captures exist at 320 by 568, 360 by 800, 390 by 844, 430 by 932, and 768 by 1024. Canonical captures hide the PWA toast. Offline-ready and saved-story states are isolated under `artifacts/v2-3-2/states/`.

## Validation commands

```text
npm run crops:v2.3.2:build
npm run crops:v2.3.2:validate
npm run screenshots:v2.3.2
npm run screenshots:v2.3.2:check
npm run typecheck
npm run lint
npm run test:unit
npm run test:e2e
npm run build
npm run textlint:v2.3.2
npm run validate:v2.3.2
```

## Final validation result

- Crop pipeline: 70 stories, 12 topics, 132 candidates, 33 reviews, 412 derivatives, zero unresolved engineering reviews.
- Evidence validator: 51 required screenshots plus 33 contact sheets passed.
- Unit tests: 32 passed.
- Production-backed Playwright suite: 62 passed, including the full axe route matrix.
- Production build: passed; Workbox generated 845 precache entries. The existing large-chunk advisory remains non-blocking.
- TypeScript, ESLint, V2.3.2 text lint, content validation, crop validation, and skill validation: passed.

## Rollback

Revert the V2.3.2 commit. The production Campus pages can then be pointed back to `presentationVersion="2.3.1"`; remove only the V2.3.2 manifest, derivatives, scripts, docs, tests, routes, and artifacts. Do not delete or regenerate any V2.3.1 or earlier artifact directory. The immutable content snapshot requires no rollback because it was not changed.

## Known boundary

Engineering evidence can confirm dimensions, DOM order, image loading, contrast tokens, overflow, tests, and deterministic records. It cannot substitute for the requested human aesthetic review or authorize publication. No deployment was attempted.
