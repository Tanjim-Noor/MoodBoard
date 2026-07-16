# MoodBoard V2.1 Production Validation Report

Validated: 2026-07-16

Active snapshot: `content/snapshots/2026-07-16-v2-1`

Active edition: `edition-2026-07-16-v2-1-001`

## Result

The approved V2.1 Mosaic and Reader are ready for production at `/` and canonical `/story/:slug` routes. The static-first React PWA, Sites worker, secondary routes, offline behavior, local preferences, protected comparison aliases, and direct legacy story URLs remain functional.

The promoted immutable snapshot contains 42 original MoodBoard story syntheses, 10 topic records, and 47 retained source records. The visible V2.1 edition remains finite: four primary stories plus two supporting World and Culture stories. The base `content/snapshots/2026-07-16` snapshot has no Git diff.

## Automated release checks

| Check | Result |
| --- | --- |
| Content validation | Pass: 42 production stories; 6-story V2.1 presentation package; 7 local V2.1 images |
| Image pipeline | Pass: 64 responsive derivatives and 4 app icons from 16 source assets |
| Unit/component tests | Pass: 10/10 |
| Playwright end-to-end | Pass: 30/30 |
| Axe route scans | Pass: 11/11 routes, zero reported violations |
| Visual tests | Pass: 6/6 at 360, 390, and 430px widths |
| Responsive reflow | Pass at 320, 360, 375, 390, 412, 430, and 768px widths |
| TypeScript | Pass |
| ESLint | Pass with zero warnings |
| Scoped Prettier and diff checks | Pass |
| Production build | Pass |

End-to-end coverage includes the production V2.1 Mosaic, canonical Reader, protected comparison routes, legacy Reader compatibility, direct navigation, source links, save/remove state, share fallback, exact Mosaic scroll restoration, Saved reload persistence, offline Reader and Saved reloads, topic search/follow, local profile settings, keyboard focus, large text, narrow reflow, and route accessibility scans.

## Build and PWA findings

- Workbox precaches 100 same-origin entries totalling 5,586.24 KiB.
- The main production JavaScript chunk is 384.37 kB raw / 116.86 kB gzip, below Vite's 500 kB advisory threshold after route-level splitting.
- The legacy content-data chunk is 109.95 kB raw / 31.59 kB gzip and loads only when a compatible route needs it.
- Production CSS is split into a 28.58 kB primary bundle, a 6.87 kB legacy Reader bundle, and a 5.70 kB secondary-route bundle.
- The Sites worker is 0.33 kB raw / 0.26 kB gzip and preserves direct-route SPA fallback.
- Same-origin folio assets, fonts, icons, edition data, manifest, and offline shell are precached. External publisher pages are not cached.

## Visual and interaction acceptance

The Mosaic preserves the approved compact folio header, recommendation and metadata rhythm, cobalt topic cover, four distinct numbered modules, disagreement spread, World/Culture support pair, terminal colophon, and maximum two-column composition. The Reader preserves the quiet folio header, story-specific opening, deliberate article rhythm, pull quote, key fact, evidence/uncertainty treatment, calm source rows, and compact corrections.

Generated production and comparison captures are stored in `artifacts/visual/` and `artifacts/v2-1-parity/final/`. Composition, hierarchy, spacing rhythm, content order, and above-the-fold silhouette are the acceptance criteria; the licensed imagery and verified story copy intentionally differ from illustrative reference content where provenance or accuracy requires it.

## Accessibility and resilience

- Automated axe scans pass on production Mosaic, canonical and legacy Readers, Topics, Saved, Profile, source methodology, Offline, not-found, and both protected comparison routes.
- Skip links, semantic headings, labelled navigation, pressed states, visible focus, reduced-motion rules, 44 x 44px action targets, and decorative-image hiding remain present.
- Large-text and narrow-width tests confirm reflow without horizontal overflow, text shrinking, or clipping.
- Direct story URLs, refreshes, missing-route fallback, saved-state migration, offline reloads, and source-link safety are covered.

Physical VoiceOver/TalkBack gesture order, forced-colour presentation, real install prompts, and native Safari/Firefox 200% zoom remain environment-dependent manual checks. The user explicitly approved proceeding through the production gates after reviewing the protected implementation.

## Content and licensing

- Story bodies remain original MoodBoard synthesis; full publisher articles are not stored.
- Each story retains source metadata and direct source links.
- Three retained third-party photographs have verified licence/public-domain metadata, local copies, captions, attribution, crops, focal points, and modification records.
- Four V2.1 editorial plates and the legacy illustrations are project-owned assets with generated AVIF/WebP derivatives.
- No production image is hotlinked and no canonical story hero is reused for another role.

## Deployment acceptance

Deployment must use a Sites version saved from the exact merged Git commit. After deployment, verify public root and direct Reader routes, the legacy Reader, secondary routes, manifest, service worker, local images, source links, and URL-preserving SPA fallback. The rollback procedure is documented in `Docs/V2_1_PRODUCTION_RELEASE.md`.
