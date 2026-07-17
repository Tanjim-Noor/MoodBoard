# V2.3.4 implementation report

## Outcome

V2.3.4 adds a deterministic artistic adaptive editorial layer without changing protected content. The balanced treatment is published additively under `/campus-v2`; `/campus` retains the first-published V2.2 implementation from commit `b15c071dcb68c4d89ac6e18897de9aa1f28a0845`.

## Implemented

- Zod schemas and TypeScript data access for briefs, treatments, options, breakpoint compositions, and artistic reviews
- Deterministic 210-record manifest for 70 stories and three options
- Eight reference families and protected reference routes
- Restrained, balanced, and expressive folio/Reader routes
- Six distinct flagship silhouettes for Prompt to Pipeline, ACCA, SentinAI, APU–JET, MUBA, and TEDx
- Art-directed topic opener, route-map context module, quieter supporting stories and colophon
- Calmer Reader opening with preserved original-record evidence
- Scoped OKLCH palette, responsive behavior, reduced motion, focus, and contrast support
- Screenshot capture and evidence validation for 47 artistic records
- Additive Campus V2 Mosaic, topic, and Reader routes with paired “Campus” and “Campus V2” navigation

## Key files

- `src/content/v2-3-4/`
- `src/styles/campus-v2-3-4.css`
- `src/pages/campus-v2-3/VisualReviewPages.tsx`
- `scripts/v2-3-4/`
- `content/presentation/2026-07-17-v2-3-4/manifest.json`
- `artifacts/v2-3-4/`

## Validation

The validated set includes:

- 22 OKLCH tokens with 15.25:1 body, 8.79:1 muted-text, and 5.17:1 focus contrast
- 70 mandatory-image cards, 70 mandatory-image Readers, 631 candidates, 608 derivative files, and zero blocked stories
- deterministic 210-record art-direction generation and Composer checks
- production content, responsive-image generation, TypeScript, ESLint, and production build
- 39 passing unit tests across nine files
- all 68 Playwright tests passing in the serial Windows run, including protected routes, responsive layouts, visual captures, axe, Saved/share/back, persistence, and offline reload
- all five focused V2.3.4 Playwright/axe tests
- 47 validated V2.3.4 artistic evidence records
- V2.3.4 documentation text lint

The six-worker Windows run exposed intermittent screenshot-file contention and service-worker readiness timeouts; each affected test passed alone, and the complete one-worker run passed 68/68. The production build reports the existing large-chunk advisory, not a build failure.

## Release state

The user authorized deployment of the additive `/campus-v2` route family on 18 July 2026. The original `/campus` experience was not replaced. Broader human artistic acceptance remains pending.
