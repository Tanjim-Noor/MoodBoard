# MoodBoard V2.2 University Edition Validation Report

Validated: 2026-07-17

Active root snapshot: `content/snapshots/2026-07-16-v2-1`

Additive Campus snapshot: `content/snapshots/2026-07-16-university-v2-2`

## Result

Twelve finite Campus folios are complete and validated locally at `/campus`, `/campus/:topicSlug`, and `/campus/story/:slug`. Root `/` and `/story/:slug` continue to serve V2.1 Edition 021, with only an additive Campus navigation link. The static-first React PWA, Sites worker, secondary routes, offline behavior, independent root/Campus scroll restoration, protected V2.1 comparison routes, and direct legacy story URLs remain functional. Public deployment is intentionally withheld pending visual acceptance and explicit publication approval.

The active root snapshot contains 42 original MoodBoard story syntheses and 10 topics. The separate Campus snapshot adds 70 canonical Readers and 12 topics without merging them into the root repository. Every visible Campus folio remains finite: four primary stories plus two supporting stories. The 12 folios contain 72 placements with two intentional cross-topic repeats and cover all 70 source records. The source pipeline verified 70/70 APSpace posts and downloaded 70/70 unique featured images with zero extraction failures.

## Automated release checks

| Check | Result |
| --- | --- |
| Content validation | Pass: 42 root stories; 70 Campus Readers; 12 four-plus-two folios; protected V2.1 package |
| Image pipeline | Pass: 392 responsive derivatives and 4 app icons from 98 source assets |
| Unit/component tests | Pass: 14/14 |
| Playwright end-to-end | Pass: 36/36 |
| Axe route scans | Pass: 14/14 routes, zero reported violations |
| Visual tests | Pass: Mosaic and Reader captures at 360, 390, and 430px widths |
| Responsive reflow | Pass at 320, 360, 375, 390, 412, 430, and 768px widths |
| TypeScript | Pass |
| ESLint | Pass with zero warnings |
| Scoped Prettier and diff checks | Pass |
| Production build | Pass |

End-to-end coverage includes the unchanged V2.1 root Mosaic and its Campus link; all 12 finite Campus folios; representative manually reviewed and review-pending Readers; event and non-event facts; protected V2.1 comparison routes; legacy Reader compatibility; direct navigation; local-image assertions; source links; save/remove state; share fallback; owning-topic Reader return paths; independent root/Campus Mosaic scroll restoration; Saved reload persistence; offline Reader and Saved reloads; topic search/follow; local profile settings; keyboard focus; large text; narrow reflow; and route accessibility scans.

## Build and PWA findings

- Workbox precaches 431 same-origin entries totalling 30,867.82 KiB.
- The main production JavaScript chunk is 267.03 kB raw / 82.19 kB gzip.
- The root content-data chunk is 109.94 kB raw / 31.60 kB gzip; the shared schema chunk is 121.74 kB raw / 36.99 kB gzip.
- The complete Campus repository is route-split into a 426.97 kB raw / 48.93 kB gzip chunk, so it does not load on the initial root route.
- Production CSS is split into a 30.44 kB primary bundle, a 6.87 kB legacy Reader bundle, and a 5.70 kB secondary-route bundle.
- The Sites worker is 0.33 kB raw / 0.26 kB gzip and preserves direct-route SPA fallback.
- Same-origin folio assets, fonts, icons, edition data, manifest, and offline shell are precached. External publisher pages are not cached.

## Visual and interaction acceptance

The Mosaic preserves the compact folio header, recommendation and metadata rhythm, four distinct numbered modules, factual key-context spread, supporting pair, terminal colophon, and maximum two-column composition. The horizontal Campus topic rail makes the 12 finite editions discoverable without creating a feed or intermediate Topic Board. The Reader adds structured event facts and visible missing-information and review states while preserving the quiet opening, deliberate article rhythm, key fact, evidence/uncertainty treatment, source rows, and compact corrections.

Generated university captures are stored in `artifacts/v2-2-university/final/`; new protected-route checks are isolated in `artifacts/v2-2-university/reference-check/`. Existing accepted `artifacts/v2-1-parity/final/` captures were not overwritten. Human acceptance remains a release gate.

## Accessibility and resilience

- Automated axe scans pass on production Mosaic, canonical and legacy Readers, Topics, Saved, Profile, source methodology, Offline, not-found, and both protected comparison routes.
- Skip links, semantic headings, labelled navigation, pressed states, visible focus, reduced-motion rules, 44 x 44px action targets, and decorative-image hiding remain present.
- Large-text and narrow-width tests confirm reflow without horizontal overflow, text shrinking, or clipping.
- Direct story URLs, refreshes, missing-route fallback, saved-state migration, offline reloads, and source-link safety are covered.

Physical VoiceOver/TalkBack gesture order, forced-colour presentation, real install prompts, native Safari/Firefox 200% zoom, human V2.2 screenshot acceptance, and explicit publication approval remain manual release gates.

## Content and licensing

- Story bodies remain original MoodBoard synthesis; full publisher articles are stored only in ignored private exports and never tracked or built.
- Each story retains source metadata and direct source links.
- All 70 APU source images are repository-owner-approved for this attributed Campus collection and promoted locally; this does not create a general licence.
- The Campus package uses 70 story/Reader media roles and 12 topic-cover roles with generated AVIF/WebP derivatives.
- The six lead Edition 022 stories remain manually fact-checked; 64 source-linked archive briefs are visibly marked `needs-review` pending line-by-line editorial review.
- No production image is hotlinked and no canonical story hero is reused for another role.

## Deployment acceptance

Deployment must use a Sites version saved from the exact merged Git commit. After deployment, verify public root and direct Reader routes, the legacy Reader, secondary routes, manifest, service worker, local images, source links, and URL-preserving SPA fallback. The rollback procedure is documented in `Docs/V2_1_PRODUCTION_RELEASE.md`.
