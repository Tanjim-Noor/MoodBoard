# MoodBoard V2.3 implementation ledger

## Scope

Implement the V2.3 Adaptive Editorial Folio System on branch
`codex/moodboard-v2-3-adaptive-folio` while preserving the accepted V2.2
production, reference, Campus, saved-state, source, correction, and PWA
contracts.

## Baseline recorded on 17 July 2026

| Item | Result |
|---|---|
| Package manager | npm 11.3.0 with `package-lock.json` |
| Runtime | Node.js v22.22.3 |
| Application | React 19, strict TypeScript, Vite, React Router, Zod, Workbox |
| Campus corpus | 12 finite folios, 70 reachable stories, 82 local images, 70 sources |
| Unit suite | 14 passed |
| Playwright suite | 36 passed |
| Existing axe routes | Passed with zero reported violations |
| Existing visual evidence | Refreshed at 360, 390, and 430 CSS-pixel widths |

Baseline command:

```text
npm test
```

Baseline Campus screenshots are frozen under `artifacts/v2-3/baseline/`.
The six files are the current Mosaic and representative Reader at 360 x 800,
390 x 844, and 430 x 932.

## Protected routes and behavior

- `/` and `/story/:slug` remain V2.1 Edition 021.
- `/reference/v2-1` and its Reader remain compatibility references.
- `/campus`, `/campus/:topicSlug`, and `/campus/story/:slug` remain direct,
  refresh-safe Campus routes.
- Reader back navigation must restore the exact Campus Mosaic scroll position.
- `moodboard:preferences:v1` remains backward-compatible.
- Headline and bookmark targets remain separate.
- Saved, share, source, correction, offline, PWA update, and finite-colophon
  behavior remain protected.

## Baseline architecture

- `src/pages/CampusPages.tsx` selects a repository and delegates rendering to
  the V2.1 reference Mosaic and Reader components.
- `src/content/university-data.ts` validates the immutable V2.2 Campus folio
  snapshot and builds per-topic repositories.
- `src/content/reference-schema.ts` validates seven legacy Mosaic variants,
  image treatment, editions, and image rights metadata.
- `src/pages/ReferenceMosaicPage.tsx` owns the shared fixed Campus geometry.
- `src/pages/ReferenceReaderPage.tsx` owns the fixed article/event Reader.
- `src/styles/reference-v2-1.css` supplies the shared visual implementation.

## Authority and evidence boundary

The V2.2 design history and specification exist under the repository's
canonical `Docs/` casing and were read before implementation. The separate
V2.3 discussion document named by the supplied prompt was not found in the
repository or the supplied download directory. V2.3 decisions therefore use
the supplied end-to-end prompt, current rendered behavior, current code, V2.2
specification, and V2.2 history in that order.

## Phase ledger

| Phase | State | Evidence |
|---|---|---|
| 1. Baseline | Complete | Live repository map, `npm test`, baseline screenshots |
| 2. Skills and tooling | Complete | Named skills applied; Style Dictionary and textlint installed |
| 3. Models and tokens | Complete | Zod models, OKLCH token graph, image signals, deterministic manifest |
| 4. Rendering primitives | Complete | Shared card, semantic blocks, Mosaic, Reader, Saved integration |
| 5. Folio composition | Complete | Ten bounded variants; duplicate and saturation balancing tests |
| 6. Campus migration | Complete | 12 themes, 70 stories, 82 image signals, immutable editorial data |
| 7. Responsive/accessibility | Complete | Five viewport matrix, 200% reflow, axe, focus and target checks |
| 8. Documentation/validation | Complete | Specification, history, report, and `npm run validate:v2.3` pass |

## Accepted implementation strategy

- Keep immutable V2.2 content untouched.
- Add a separate versioned V2.3 presentation manifest.
- Preserve existing editorial text and rights records through a compatibility
  adapter.
- Resolve bounded topic themes, story variants, semantic Reader blocks, image
  signals, and quality gates before React rendering.
- Generate visual tokens from one source through Style Dictionary.
- Isolate V2.3 Campus rendering so `/` and `/reference/v2-1` remain protected.
