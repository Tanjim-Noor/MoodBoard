# V2.1 Visual Migration Notes

## Preserved

React 19, strict TypeScript, Vite, React Router, Zod, Workbox, the immutable 2026-07-16 snapshot, current production routes, 36-story corpus, preferences key, Topics/Saved/Profile/About/Offline routes, source metadata, correction method, responsive image pipeline, Sites worker, and existing regression tests remain in place.

## Added behind protection

- `content/reference-v2-1/` holds the six-story edition, sources, research notes, and seven-image ledger.
- Zod discriminated presentation metadata and a legacy compatibility adapter live in `src/content/`.
- Protected Mosaic/Reader routes use scoped V2.1 components and CSS.
- Saved-state persistence accepts reference story IDs without changing `moodboard:preferences:v1`; `referenceMosaicScroll` is defaulted during parsing for backward compatibility.
- V2.1 content, accessibility, responsive, visual, direct-route, saved-state, and offline regressions supplement existing tests.

## Production boundary

`/` and `/story/:slug` remain the production experience. The frozen snapshot is byte-unchanged. No production route promotion, snapshot activation, merge, or production deployment is part of this branch.

## Promotion after approval

1. Approve final 360/390/430 visual evidence and manual device gates.
2. Create a new dated immutable snapshot; never edit `content/snapshots/2026-07-16`.
3. Promote the reference components to `/` and `/story/:slug` while keeping legacy adapters.
4. Update the root README and validation report for the promoted snapshot.
5. Run the complete release suite and verify the saved rollback target.
6. Save and deploy the approved Sites version only after Git contains the exact source commit.
