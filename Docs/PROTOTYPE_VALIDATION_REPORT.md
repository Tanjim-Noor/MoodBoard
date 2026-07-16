# MoodBoard V2.2 University Edition Validation Report

Validated: 2026-07-16

Active snapshot: `content/snapshots/2026-07-16-university-v2-2`

Active edition: `edition-2026-07-16-university-v2-2-022`

## Result

University Edition 022 is complete and validated locally at `/` and canonical `/story/:slug` routes. The static-first React PWA, Sites worker, secondary routes, offline behavior, local preferences, protected V2.1 comparison routes, and direct legacy story URLs remain functional. Public deployment is intentionally withheld pending visual acceptance and APU reuse approval.

The immutable snapshot contains 48 original MoodBoard story syntheses and 11 topics. The visible Campus edition remains finite: four primary stories plus two supporting opportunity and culture stories. Its source pipeline verified 70/70 APSpace posts and privately downloaded 70/70 unique featured images with zero extraction failures.

## Automated release checks

| Check | Result |
| --- | --- |
| Content validation | Pass: 48 production stories; 70 safe university index records; 6-story Edition 022; protected V2.1 package |
| Image pipeline | Pass: 64 responsive derivatives and 4 app icons from 16 source assets |
| Unit/component tests | Pass: 13/13 |
| Playwright end-to-end | Pass: 31/31 |
| Axe route scans | Pass: 11/11 routes, zero reported violations |
| Visual tests | Pass: Mosaic and Reader captures at 360, 390, and 430px widths |
| Responsive reflow | Pass at 320, 360, 375, 390, 412, 430, and 768px widths |
| TypeScript | Pass |
| ESLint | Pass with zero warnings |
| Scoped Prettier and diff checks | Pass |
| Production build | Pass |

End-to-end coverage includes the production university Mosaic, all six Edition 022 Readers, event and non-event facts, protected V2.1 comparison routes, legacy Reader compatibility, direct navigation, source links, save/remove state, share fallback, exact Mosaic scroll restoration, Saved reload persistence, offline Reader and Saved reloads, topic search/follow, local profile settings, keyboard focus, large text, narrow reflow, and route accessibility scans.

## Build and PWA findings

- Workbox precaches 101 same-origin entries totalling 5,642.57 KiB.
- The main production JavaScript chunk is 298.02 kB raw / 88.76 kB gzip.
- The content-data chunk is 130.95 kB raw / 37.32 kB gzip.
- Production CSS is split into a 29.51 kB primary bundle, a 6.87 kB legacy Reader bundle, and a 5.70 kB secondary-route bundle.
- The Sites worker is 0.33 kB raw / 0.26 kB gzip and preserves direct-route SPA fallback.
- Same-origin folio assets, fonts, icons, edition data, manifest, and offline shell are precached. External publisher pages are not cached.

## Visual and interaction acceptance

The Mosaic preserves the compact folio header, recommendation and metadata rhythm, four distinct numbered modules, factual key-context spread, opportunity/culture support pair, terminal colophon, and maximum two-column composition. The Reader adds structured event facts and visible missing-information states while preserving the quiet opening, deliberate article rhythm, key fact, evidence/uncertainty treatment, source rows, and compact corrections.

Generated university captures are stored in `artifacts/v2-2-university/final/`; new protected-route checks are isolated in `artifacts/v2-2-university/reference-check/`. Existing accepted `artifacts/v2-1-parity/final/` captures were not overwritten. Human acceptance remains a release gate.

## Accessibility and resilience

- Automated axe scans pass on production Mosaic, canonical and legacy Readers, Topics, Saved, Profile, source methodology, Offline, not-found, and both protected comparison routes.
- Skip links, semantic headings, labelled navigation, pressed states, visible focus, reduced-motion rules, 44 x 44px action targets, and decorative-image hiding remain present.
- Large-text and narrow-width tests confirm reflow without horizontal overflow, text shrinking, or clipping.
- Direct story URLs, refreshes, missing-route fallback, saved-state migration, offline reloads, and source-link safety are covered.

Physical VoiceOver/TalkBack gesture order, forced-colour presentation, real install prompts, native Safari/Firefox 200% zoom, human V2.2 screenshot acceptance, and APU reuse permission remain manual release gates.

## Content and licensing

- Story bodies remain original MoodBoard synthesis; full publisher articles are stored only in ignored private exports and never tracked or built.
- Each story retains source metadata and direct source links.
- All 70 APU source images remain private with permission-required status.
- Edition 022 uses seven local project-owned substitutes with generated AVIF/WebP derivatives.
- No production image is hotlinked and no canonical story hero is reused for another role.

## Deployment acceptance

Deployment must use a Sites version saved from the exact merged Git commit. After deployment, verify public root and direct Reader routes, the legacy Reader, secondary routes, manifest, service worker, local images, source links, and URL-preserving SPA fallback. The rollback procedure is documented in `Docs/V2_1_PRODUCTION_RELEASE.md`.
