# V2.1 Visual Migration Notes

## Preserved

React 19, strict TypeScript, Vite, React Router, Zod, Workbox, the immutable base 2026-07-16 snapshot, 36-story legacy corpus, preferences key, Topics/Saved/Profile/About/Offline routes, source metadata, correction method, responsive image pipeline, Sites worker, and existing regression tests remain in place.

## Added and promoted

- `content/reference-v2-1/` holds the six-story edition, sources, research notes, and seven-image ledger.
- Zod discriminated presentation metadata and a legacy compatibility adapter live in `src/content/`.
- Production and protected comparison routes share scoped V2.1 components and CSS.
- Saved-state persistence accepts reference story IDs without changing `moodboard:preferences:v1`; `referenceMosaicScroll` is defaulted during parsing for backward compatibility.
- V2.1 content, accessibility, responsive, visual, direct-route, saved-state, and offline regressions supplement existing tests.

## Production state

`/` and canonical `/story/:slug` routes now use the V2.1 Mosaic and Reader. Legacy story slugs continue through the compatibility Reader. `/reference/v2-1` and its Reader paths remain available as comparison aliases.

The active `2026-07-16-v2-1` snapshot contains 42 stories, 10 topics, and 47 sources. It was generated without editing the frozen `2026-07-16` base snapshot.

## Promotion sequence completed

1. Final 360/390/430 visual evidence and the user-owned production gate were approved.
2. The immutable `2026-07-16-v2-1` snapshot was created while preserving the base snapshot.
3. V2.1 components were promoted to production with legacy adapters and comparison aliases retained.
4. Release documentation and production-route tests were updated.
5. The complete validation suite is required before merge and deployment.
6. Sites must save and deploy only the exact merged Git commit.
