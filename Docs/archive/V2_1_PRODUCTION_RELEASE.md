# MoodBoard V2.1 Production Release

## Approval and scope

Production promotion was explicitly approved on 2026-07-16. The approved V2.1 Mosaic and Reader replace the production presentation at `/` and canonical `/story/:slug` routes. Protected comparison aliases and legacy direct-story compatibility remain available.

## Immutable content promotion

- Base snapshot preserved: `content/snapshots/2026-07-16`
- Active snapshot: `content/snapshots/2026-07-16-v2-1`
- Active edition: `edition-2026-07-16-v2-1-001`
- Promoted inventory: 42 stories, 10 topics, and 47 sources
- Visible finite edition: four primary stories plus World and Culture supporting stories

`scripts/promote-v2-1-snapshot.ts` records the one-time merge procedure. It refuses to overwrite an existing target snapshot.

## Release gates

Before deployment, the exact promotion commit must pass content validation, image generation, TypeScript, ESLint, scoped formatting, unit/component tests, full Playwright E2E, axe route scans, visual tests, the production build, and browser smoke testing. The original snapshot must show no Git diff.

The deployed Sites version must be created from the exact merged Git commit. After deployment, verify the root Mosaic, canonical Reader, legacy Reader, secondary routes, manifest, service worker, local assets, saved-state behavior, and direct-route SPA fallback.

## Rollback

- Code rollback target: merge commit `c19acc0`, which contains the approved protected implementation before production activation.
- Hosting rollback target: Sites version 4, the last production version before V2.1 promotion.
- Content rollback: restore `content/current.json` and production route bindings through a new revert commit; never edit either immutable snapshot.

Rollback should use a normal Git revert and a newly saved Sites version so repository history and deployment history remain aligned.
