# MoodBoard Agent Guide

## Canonical references

- Product specification: `Docs/05_MoodBoard_V2.3.4_Design_Specification.md`
- Decision history: `Docs/04_MoodBoard_V1_to_V2.3.4_Design_History.md`
- Visual references: `Docs/Mosaic View V2.1.png` and `Docs/Reader View V2.1.png`
- Master build brief: `Docs/MoodBoard_Codex_PWA_Master_Prompt.md`
- V2.2 university approval and rights brief: `Docs/UNIVERSITY_NEWS_APPROVAL_BRIEF.md`
- Mandatory-image decisions: `Docs/V2_3_3_MANDATORY_IMAGE_REVIEW.md`

## Protected decisions

- Static-first React, strict TypeScript, Vite, React Router, Zod, and Workbox.
- Two primary views: Mosaic and Reader; no intermediate Topic Board.
- Editorial Folio identity, finite edition, direct story access, transparent sources.
- Maximum two Mosaic columns; one-column narrow/large-text fallback.
- No authentication, database, live news API, social metrics, or infinite feed.
- Never shrink or clip text to preserve composition.
- Every Campus story card and Reader opening requires approved image media; production `text-first` is forbidden.

## Content and assets

- Active root snapshot: `content/snapshots/2026-07-16-v2-1`; pointer: `content/current.json`.
- Active Campus visual presentation: `content/presentation/2026-07-17-v2-3-3`; selected review routes: `/review/v2-3-3/*`.
- V2.3.4 artistic presentation: `content/presentation/2026-07-17-v2-3-4`; public additive routes: `/campus-v2`, `/campus-v2/:topicSlug`, and `/campus-v2/story/:slug`; protected reviews: `/review/v2-3-4/*`.
- Additive Campus snapshot: `content/snapshots/2026-07-16-university-v2-2`; routes: `/campus`, `/campus/:topicSlug`, and `/campus/story/:slug`.
- Campus V2.3 presentation root: `content/presentation/2026-07-17-v2-3`; regenerate it with `npm run presentation:build`, never hand-edit generated records.
- The base `content/snapshots/2026-07-16` and all published snapshots are immutable; create a new dated or revision folder for later editorial changes.
- Every content change must pass `npm run validate:content`.
- Store only original MoodBoard synthesis, source metadata, and links; never copy full articles.
- APSpace full bodies and pre-promotion downloads belong only in ignored `private-exports/university-news/`; tracked safe projections live in `content/university-news/`.
- Never hotlink images. Retained third-party assets require verified licence metadata and attribution.
- All 70 repository-owner-approved Campus originals live in `assets/source/university-v2-2/`; all production media must be local and regenerated with `npm run build:images`.
- V2.3.3 mandatory role crops are generated with `npm run images:v2.3.3:build`; do not hand-edit its manifest or derivatives.
- Local prototype state is versioned under `moodboard:preferences:v1`; keep migrations backward-compatible.
- PWA output uses `vite-plugin-pwa`/Workbox; all same-origin folio assets are precached, external source pages are not.
- Sites project: `appgprj_6a5860efbd688191972616b127bd1fd4`; Git source must be pushed before saving a version.

## Working rules

- Production `/` and `/story/:slug` remain V2.1 Edition 021. Original Campus uses the first-published V2.2 implementation from commit `b15c071dcb68c4d89ac6e18897de9aa1f28a0845` under `/campus`; additive Campus V2 uses balanced V2.3.4 under `/campus-v2`; `/reference/v2-1` and legacy story URLs remain compatible.
- The root edition-category navigation is canonical across `/`, `/campus`, and `/campus-v2`: `For You`, `Campus`, `Campus V2`, `Tech`, `World`, `Culture`, `Business`; only the active item changes.
- Use `codex/` branches for changes; never force-push or discard user work.
- Keep `Docs/` casing and `Reader View V2.1.png` filename.
- Keep this file concise; update only durable architecture, commands, snapshot, or release rules.
- Run the scoped checks before each phase commit and the full validation suite before release.
- Test commands: `npm run test:unit`, `npm run test:e2e`, `npm run test:a11y`, and `npm run test:visual`.
- V2.3.3 commands: `npm run images:v2.3.3:build`, `npm run images:v2.3.3:validate`, `npm run screenshots:v2.3.3`, and `npm run screenshots:v2.3.3:check`.
- V2.3.3 release gate: `npm run validate:v2.3.3`; human visual acceptance and publication approval remain separate required gates.
- V2.3.4 commands: `npm run art-direction:v2.3.4:build`, `npm run art-direction:v2.3.4:validate`, `npm run screenshots:v2.3.4`, and `npm run screenshots:v2.3.4:check`.
- V2.3.4 gate: `npm run validate:v2.3.4`; the user authorized additive `/campus-v2` publication on 2026-07-18 without replacing `/campus`.
- University refresh commands: `npm run news:inspect`, `npm run news:sync`, `npm run news:validate`, and `npm run news:build-edition`.
- All 70 Campus originals are approved for this attributed collection. Preserve the separately authorized `/campus` and `/campus-v2` routes; later replacements still require explicit publication approval.
- Reusable import workflow: `.agents/skills/news-to-moodboard-folio/SKILL.md`.
- Release source of truth: root `README.md`; V2.3.4 candidate evidence: `Docs/V2_3_4_IMPLEMENTATION_REPORT.md`; the V2.3.3 presentation remains available only through its protected review routes.
