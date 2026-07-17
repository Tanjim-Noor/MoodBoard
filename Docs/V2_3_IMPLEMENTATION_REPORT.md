# MoodBoard V2.3 implementation report

## Summary

MoodBoard V2.3 implements a deterministic adaptive editorial presentation system for the existing Campus corpus. It preserves the immutable V2.2 content snapshot, root Edition 021, reference routes, direct Readers, local preferences, source and correction semantics, and Workbox offline model.

Campus now resolves topic atmosphere, story intent, image treatment, semantic Reader blocks, and whole-folio rhythm from a committed versioned manifest. The browser performs no random generation, image analysis, or remote model call.

## Branch and scope

- Branch: `codex/moodboard-v2-3-adaptive-folio`.
- Changed surface: Campus Mosaic, Campus Reader, and Campus entries in Saved.
- Protected surface: `/`, `/story/:slug`, `/reference/v2-1`, content snapshots, and `moodboard:preferences:v1`.
- Deployment: not performed. Visual acceptance and explicit publication approval remain required.

## Implemented architecture

- Zod schemas for editorial intent, topic themes, story presentation, semantic blocks, image signals, overrides, compositions, and the full manifest.
- Deterministic compatibility adapter and inference engine.
- Human-authored overrides that win over inferred values.
- Sharp-based local image-signal analysis for 82 image records.
- Style Dictionary generation from one OKLCH token source.
- Ten bounded card variants rendered through one shared primitive.
- Whole-page Folio Composer with adjacency, image-weight, and saturation balancing.
- Semantic Reader block rendering without paragraph-card repetition.
- Responsive, accessible Campus Mosaic and Reader implementations.

## Migration result

| Record | Count |
|---|---:|
| Topic themes | 12 |
| Story presentations | 70 |
| Semantic Reader block sets | 70 |
| Image-signal records | 82 |
| Folio compositions | 12 |
| Layout variants exercised | 10 |

The current corpus resolves to seven of the eleven supported content kinds because the source collection is dominated by university announcements. All records validate and all 70 Campus Readers remain reachable.

## Required proof stories

Explicit reviewed overrides cover the five named examples:

- ACCA uses practical direction and qualification-pathway treatment.
- SentinAI uses experimental futures and a technical blueprint treatment.
- JET uses documentary seriousness and evidence-led presentation.
- MUBA uses credible achievement with restrained result emphasis.
- TEDx uses reflective culture and a poster-like bounded composition.

Unit tests prove that these overrides beat inference and remain schema-valid.

## Color and UI decisions

Reference colors are authored in OKLCH and mapped through semantic roles before components consume them. Token validation measures body, muted-text, and focus pairs. Current measured minima are 15.25:1 for body text, 8.79:1 for muted text, and 5.17:1 for focus.

The interface retains the protected DM Serif Display and Inter relationship. It uses flat content-first composition, 44 by 44 CSS-pixel controls, at least 8 px control gaps, visible focus, restrained motion, no horizontal gesture dependency, maximum two Mosaic columns, and a one-column large-text fallback.

## Automated validation

The final release gate is:

```text
npm run validate:v2.3
```

It regenerates and validates tokens and presentation data, builds the production PWA, lints, runs all unit and browser tests, validates required screenshots, and checks V2.3 documentation terminology. The uninterrupted final run passed on 17 July 2026.

Targeted evidence includes:

- 25 unit/component tests across five files;
- 58 production-browser tests;
- axe scans on core routes and the five named Readers;
- 200% CSS zoom and long-text reflow checks;
- direct navigation, scroll return, Saved, share, offline, and PWA tests;
- standard and full-page screenshots at 320 x 568, 360 x 800, 390 x 844, 430 x 932, and 768 x 1024.

## Visual evidence

- Baseline: `artifacts/v2-3/baseline/`.
- Required V2.3 evidence: `artifacts/v2-3/final/`.
- Protected V2.1 comparison: `artifacts/v2-2-university/reference-check/`.

The final folder contains top-of-page and full-page Mosaic and Reader captures at every required viewport. Showcase captures cover three contrasting topic atmospheres and the five named proof Readers.

## Defects found and fixed during validation

- Two small context labels failed automated contrast checks; their semantic foreground and underline treatment now pass axe.
- The first showcase evidence run captured a loading state because it did not await the routed Campus shell; route and heading waits now guard every capture.
- Hidden images in the collapsed folio index could block showcase settling; non-visible images are excluded while all visible local images must report a decoded width.
- The Playwright production server needed more than the original 120-second allowance while regenerating all images; the bounded startup timeout is now 240 seconds.
- ESLint scanned generated `dev-dist` Workbox output; that build folder is now excluded alongside `dist`.
- React compiler lint rejected an unnecessary memo around source lookup; the lookup is now direct and deterministic.

## Editorial quality gates

Four records remain marked for manual review:

- `apu-story-11671`: celebratory claim not manually reviewed.
- `apu-story-11440`: celebratory claim not manually reviewed.
- `apu-story-11401`: celebratory claim not manually reviewed.
- `apu-story-259`: low-resolution source image.

These flags are deliberate publication gates, not validation failures. No high-sensitivity story is silently promoted.

## Known limitations

- Automated image signals are deterministic heuristics, not human art direction or semantic computer vision.
- Seven content kinds occur in the current corpus; synthetic tests cover unsupported-current-corpus restrictions such as high sensitivity.
- The production build reports a non-failing chunk-size warning for the static Campus data bundle.
- The repository-wide `npm run format:check` reports older formatting drift across protected skills, snapshots, and existing source files. Every V2.3 text artifact passes a scoped Prettier check; unrelated files were not rewritten.
- Axe and screenshot tests do not replace physical-device screen-reader, forced-colour, install-prompt, or cross-browser review.
- Campus publication remains blocked on explicit visual acceptance and publication approval.

## Rollback

Revert the V2.3 presentation folder, tokens, generators, Campus renderer and styles, tests, and V2.3 documentation. Restore `CampusPages.tsx` delegation to the V2.1 reference Mosaic and Reader. No content snapshot, route, public asset, or preference migration needs reversal.
