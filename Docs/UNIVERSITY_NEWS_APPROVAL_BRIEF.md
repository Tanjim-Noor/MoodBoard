# MoodBoard V2.2 University News Approval Brief

Prepared: 16 July 2026 (Asia/Kuala Lumpur)

Status: local implementation complete; public release remains blocked pending visual acceptance and explicit publication approval.

## Decision summary

Edition 022 is the lead of 12 finite Campus folios built from the complete public APSpace university-news dataset. The collection is isolated at `/campus`, `/campus/:topicSlug`, and `/campus/story/:slug`; the production pointer and existing root Edition 021 remain unchanged. No deployment was performed. Copied source bodies remain outside Git, while the tracked collection contains original MoodBoard synthesis, safe metadata, hashes, facts, links, and approved original announcement images.

The repository owner explicitly authorized all 70 public university announcement images for this attributed Campus collection. The 70 local originals supply 70 story roles and 12 topic-cover roles. This authorization is limited to this project and does not create a general reuse licence.

## Repository and API discoveries

- APSpace renders 70 cards in one Ionic grid with no pagination, load-more control, or infinite-scroll element.
- `https://api.apiit.edu.my/apspace/student` returns the same 70 posts without authentication.
- `https://api.apiit.edu.my/apspace/media` returns 89 media records.
- The 70 posts contain 70 unique featured-image URLs, complete body HTML, canonical source links, publication dates, and external links.
- 36 featured-media IDs match the media endpoint directly; 34 use each post's public `wp:featuredmedia` link as the metadata fallback.
- Ten posts were modified after initial publication.
- The dataset spans 22 December 2020 through 16 July 2026.
- All supplied media alt fields are blank. Source alt remains `null`; factual editorial alt is maintained separately, with detailed reviewed descriptions for the six showcase originals and conservative title-derived descriptions for the remaining review-pending records.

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

assets/source/university-v2-2/         # 70 approved Campus originals

content/snapshots/2026-07-16-university-v2-2/
  folio/                               # 12 finite folios and 70 Readers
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

The edition uses original MoodBoard prose and preserves exact announced facts. Unknown capacity, deadlines, prerequisites, team rules, technical metrics, timetables, and ticket tiers remain explicit uncertainties or visible "Not provided in the announcement" values.

## Image and rights decision

All 70 source-image records are `approved` for this attributed collection following the repository owner's explicit authorization. Public accessibility alone is not treated as permission; the approval is recorded independently and is not a blanket republication licence.

Edition 022 retains these named showcase originals:

- topic cover and partnership story: `assets/source/university-v2-2/apu-jet-partnership.png`;
- Prompt to Pipeline: `assets/source/university-v2-2/prompt-to-pipeline.jpg`;
- ACCA: `assets/source/university-v2-2/acca-accelerate.jpg`;
- AI champions: `assets/source/university-v2-2/national-ai-champions.jpg`;
- MUBA: `assets/source/university-v2-2/muba-hackathon.png`;
- TEDx: `assets/source/university-v2-2/tedx-room-to-breathe.png`.

The remaining 64 source files are promoted with stable source-ID filenames. No production image hotlinks APSpace. Editorial alt text, creator/source attribution, original source links, local files, checksums, and generated AVIF/WebP derivatives are recorded. Poster derivatives preserve the full source composition; suitable topic-cover photographs use intentional crops.

## Implementation surface

The implementation touches the extraction/build scripts and schemas; the additive university snapshot and safe index; topic-aware route/repository selection; independent local scroll state; the responsive image pipeline; tests; documentation; 70 local source images; and generated AVIF/WebP derivatives. The key collection routes are `/campus`, `/campus/:topicSlug`, and `/campus/story/:slug`.

Protected `content/reference-v2-1/`, the base snapshots, root `content/snapshots/2026-07-16-v2-1`, protected V2.1 routes, and accepted `artifacts/v2-1-parity/final/` captures were not edited or overwritten.

## Visual review candidates

The completed local captures are under `artifacts/v2-2-university/final/` at 360, 390, and 430px for both Mosaic and Reader. Protected-route comparison captures are isolated under `artifacts/v2-2-university/reference-check/`.

Automated visual QA confirms zero horizontal overflow. Human acceptance of these V2.2 captures remains a release gate; they are not described as approved merely because automated tests pass.

## Release concerns and gates

- **Copyright and content:** full APSpace bodies stay private; public output remains original synthesis with links.
- **Image rights:** repository-owner authorization applies to all 70 images only for this attributed Campus collection; it does not imply general reuse rights.
- **Portraits:** selected photographs remain in their original announcement context with factual captions and alt text.
- **Trademark:** APU, ACCA, Google Cloud, TEDx, MUBA, and partner marks must not imply endorsement of MoodBoard.
- **Event drift:** availability, speakers, price, venue, and registration can change after extraction; official links remain authoritative.
- **Privacy:** no cookies, tokens, authenticated profiles, or student-personal data may enter Git or deployment artifacts.
- **Deployment:** keep local/private until the user accepts the V2.2 captures and explicitly approves publication. A Sites version must be saved from the exact pushed, validated commit before any deployment.
