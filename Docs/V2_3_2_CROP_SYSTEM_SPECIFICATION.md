# MoodBoard V2.3.2 Crop System Specification

## Deterministic flow

```text
local source
  -> dimensions and stored image signal
  -> asset class
  -> role and breakpoint requirements
  -> stored focal, Sharp attention, Sharp entropy, center, or manual candidates
  -> structured engineering review
  -> explicit selected crop rectangle
  -> local AVIF and WebP derivatives
  -> generated manifest
  -> crop-aware React component
  -> canonical, state, comparison, and contact-sheet evidence
```

The generator is `scripts/v2-3-2/build-crop-pipeline.ts`. The schema is `src/content/v2-3-2/crop-schema.ts`. Generated metadata is under `content/presentation/2026-07-17-v2-3-2/`. Runtime assets are under `public/assets/editorial/v2-3-2/`.

## Data model

The Zod contract validates 70 story records and 12 topic records. A crop record contains the source asset, asset class, role, breakpoint, pixel rectangle, focal point, ratio, fit, strategy, embedded-text policy, pixel density, approval flag, and review status.

Runtime roles use two derivative slots:

- `compact`: selected for widths below 48 rem;
- `wide`: selected from 48 rem.

The manifest still records all five required breakpoint decisions. Breakpoints may deliberately share one derivative when their semantic crop is identical. This prevents derivative inflation without hiding the breakpoint decision.

## Candidate policy

- Stored focal is the default for low-risk documentary records.
- Sharp attention and Sharp entropy are rendered as real candidate treatments on contact sheets.
- Center is always available as a deterministic reference.
- Manual rectangles override automated candidates for the A+ ceremony crop and B2 ACCA crop.
- Embedded-text posters may select `text-first`; their crop rectangle becomes a protected full-source record rather than a misleading decorative crop.

## Selected manual crops

| Asset | Compact rectangle | Wide rectangle | Purpose |
| --- | --- | --- | --- |
| `apu-image-topic-cover` | x 280, y 0, 330 by 547 | x 250, y 0, 455 by 547 | Preserve handshake, two signing principals, and document folders |
| `apu-image-acca` Reader hero | x 0, y 0, 905 by 330 | same | Preserve complete ACCA/APU top banner and speaker; exclude QR and small details |

## Safety policy for embedded text

Twenty former pending event-poster records use text-first cards and text-first Reader openings. Their original artwork remains later as a contained source record. This is an approved engineering decision, not a claim that the poster itself has passed human visual publication review.

## Contact sheets

Each reviewed asset has one dedicated PNG under `artifacts/v2-3-2/crop-contact-sheets/`. Every sheet contains the original, 1:1, 4:3, 3:2, 16:9, and 4:5 candidates, selected compact and wide treatments, the selected topic or Reader role, the original-record treatment, and review metadata.

`artifacts/v2-3-2/review/p0-contact-sheet-index.png` groups the 22 P0 reviews. `all-contact-sheet-index.png` groups all 33.

## Validation

`npm run crops:v2.3.2:validate` checks schema counts, derivative existence, contact-sheet existence, original-record requirements, the 20 protected poster decisions, the 12 topic reviews, zero unresolved engineering reviews, and the mandatory human-pending publication state.
