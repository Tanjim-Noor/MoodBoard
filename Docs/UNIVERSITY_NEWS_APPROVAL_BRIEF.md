# MoodBoard V2.2 University News Approval Brief

Prepared: 16 July 2026 (Asia/Kuala Lumpur)

Status: local implementation complete; public release and APU media promotion remain blocked pending explicit approval and reuse permission.

## Decision summary

Edition 022 is a finite Campus folio built from the complete public APSpace university-news dataset. The production pointer is activated locally because the user explicitly approved the V2.2 execution plan. No deployment was performed. All copied source bodies and downloaded APU originals remain outside Git, while the tracked edition contains only original MoodBoard synthesis, safe metadata, hashes, facts, and links.

The deployable build uses seven existing project-owned editorial illustrations. APU posters and photographs are available only in the ignored private review export until APU confirms reuse permission.

## Repository and API discoveries

- APSpace renders 70 cards in one Ionic grid with no pagination, load-more control, or infinite-scroll element.
- `https://api.apiit.edu.my/apspace/student` returns the same 70 posts without authentication.
- `https://api.apiit.edu.my/apspace/media` returns 89 media records.
- The 70 posts contain 70 unique featured-image URLs, complete body HTML, canonical source links, publication dates, and external links.
- 36 featured-media IDs match the media endpoint directly; 34 use each post's public `wp:featuredmedia` link as the metadata fallback.
- Ten posts were modified after initial publication.
- The dataset spans 22 December 2020 through 16 July 2026.
- All supplied media alt fields are blank. Source alt remains `null`; factual editorial alt was written only for the six visually inspected showcase originals.

## Extraction result

| Gate | Result |
| --- | --- |
| API posts | 70/70 |
| Normalized records | 70/70 |
| Unique source IDs | 70 |
| Unique titles | 70 |
| Unique content hashes | 70 |
| Unique featured images | 70 |
| Images downloaded privately | 70/70 |
| Direct media matches | 36 |
| Post-media fallbacks | 34 |
| SafeLink, parse, media, and download failures | 0 |

Deterministic SHA-256 hashes exclude extraction time. Microsoft SafeLinks are retained in raw private records and unwrapped to validated HTTP(S) destinations in normalized records. Non-HTTP destinations are rejected.

## Storage and privacy boundary

```text
private-exports/university-news/       # ignored; never publish
  raw/                                 # original API records and full HTML
  normalized/                          # parsed full text, blocks, and links
  media/                               # 70 downloaded APU originals
  manifest.json

content/university-news/               # safe tracked projection
  index.json
  extraction-report.json
  rights-review.json

content/snapshots/2026-07-16-university-v2-2/
  folio/                               # six-story Edition 022 package
  stories.json, topics.json, sources.json, editions.json
  snapshot-manifest.json
```

`private-exports/`, authentication state, browser profiles, and local Playwright state are ignored. The tracked 70-record index omits copied body HTML, copied body text, parsed blocks, excerpts, and raw links.

## Edition 022 selection

| Role | Source | Selection rationale |
| --- | ---: | --- |
| 01 Technology | 11759 | A concrete hands-on agentic AI workshop with verified date, time, venue, speaker, organiser, eligibility, and registration link. |
| 02 Careers | 11750 | A time-sensitive professional pathway for accounting, finance, and postgraduate students. |
| 03 Achievement | 11729 | A named four-student team, named project, competition category, and clear applied-AI purpose. |
| 04 Partnership | 11712 | A signed university-industry relationship with a specific RM7,000 grant and SCADA project. |
| Supporting opportunity | 11755 | A free, fully online inter-university hackathon with dates, finalist stage, and advertised prize pool. |
| Supporting culture | 11741 | A licensed independently organised TEDx event with 12 speakers, venue, full-day timing, and ticket entry price. |

The edition uses original MoodBoard prose and preserves exact announced facts. Unknown capacity, deadlines, prerequisites, team rules, technical metrics, timetables, and ticket tiers remain explicit uncertainties or visible “Not provided in the announcement” values.

## Image and rights decision

The APU source-image status for all 70 items is `permission-required`. Public accessibility is treated as access for review, not republication permission.

Edition 022 therefore uses project-owned substitutes:

- topic cover: `assets/source/ai-everyday.svg`;
- Prompt to Pipeline: `assets/source/reference-v2-1/technology-agent-workflow.png`;
- ACCA: `assets/source/career-signals.svg`;
- AI champions: `assets/source/science-watch.svg`;
- APU–JET: `assets/source/economy-enterprise.svg`;
- MUBA: `assets/source/learning-systems.svg`;
- TEDx: `assets/source/culture-design.svg`.

Each caption identifies the treatment as a MoodBoard illustration. No production image hotlinks APSpace. If APU grants permission later, promotion must include creator/source, permission evidence, portrait consent where relevant, factual editorial alt text, local originals, and regenerated AVIF/WebP derivatives.

## Implementation surface

Exact source/config files changed or added:

- `.gitignore`, `package.json`, `tsconfig.node.json`, and `vite.config.ts`;
- `scripts/clean-dist.ts`, `scripts/validate-content.ts`, and all five files in `scripts/university-news/`;
- `src/App.tsx`;
- `src/content/data.ts`, `src/content/folio-repository.ts`, `src/content/reference-data.ts`, `src/content/reference-schema.ts`, `src/content/schema.ts`, `src/content/university-data.ts`, and `src/content/university-news-schema.ts`;
- `src/pages/MosaicPage.tsx`, `src/pages/ReaderPage.tsx`, `src/pages/ReferenceMosaicPage.tsx`, `src/pages/ReferenceReaderPage.tsx`, `src/pages/SavedPage.tsx`, and `src/pages/TopicsPage.tsx`;
- `src/styles/reference-v2-1.css`;
- `tests/e2e/moodboard.spec.ts`, `tests/unit/content.test.ts`, and `tests/unit/university-news.test.ts`;
- `content/current.json`, the three reports in `content/university-news/`, and the generated `content/snapshots/2026-07-16-university-v2-2/` tree;
- `README.md`, `AGENTS.md`, `Docs/PROTOTYPE_VALIDATION_REPORT.md`, and this approval brief;
- review evidence under `artifacts/v2-2-university/final/` and `artifacts/v2-2-university/reference-check/`.

Protected `content/reference-v2-1/`, the base snapshots, protected V2.1 routes, and accepted `artifacts/v2-1-parity/final/` captures were not edited or overwritten.

## Visual review candidates

The completed local captures are under `artifacts/v2-2-university/final/` at 360, 390, and 430px for both Mosaic and Reader. Protected-route comparison captures are isolated under `artifacts/v2-2-university/reference-check/`.

Automated visual QA confirms zero horizontal overflow. Human acceptance of these V2.2 captures remains a release gate; they are not described as approved merely because automated tests pass.

## Release concerns and gates

- **Copyright and content:** full APSpace bodies stay private; public output remains original synthesis with links.
- **Image rights:** APU poster and photography reuse permission is unresolved.
- **Portraits:** any future use of identifiable people requires permission and appropriate context.
- **Trademark:** APU, ACCA, Google Cloud, TEDx, MUBA, and partner marks must not imply endorsement of MoodBoard.
- **Event drift:** availability, speakers, price, venue, and registration can change after extraction; official links remain authoritative.
- **Privacy:** no cookies, tokens, authenticated profiles, or student-personal data may enter Git or deployment artifacts.
- **Deployment:** keep local/private until the user accepts the V2.2 captures and explicitly approves publication. A Sites version must be saved from the exact pushed, validated commit before any deployment.
