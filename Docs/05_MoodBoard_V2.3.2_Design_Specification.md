# MoodBoard V2.3.2 Design Specification

## Product and release boundary

MoodBoard remains a finite Editorial Folio. Edition 021 remains at `/`; Campus remains additive under `/campus`. V2.3.2 is a presentation and image-derivative revision over the immutable `2026-07-16-university-v2-2` content snapshot.

No Campus deployment may occur until human visual acceptance and explicit publication approval are recorded. Engineering approval of a crop is not publication approval.

## Mosaic A+

- Use a warm editorial paper shell, deep cool ink, and bounded topic accents.
- Keep only `Campus` and `For You` in the top scope rail.
- Keep the native finite folio index.
- Use a compact split opener at required widths, with a 58/42 split and a 60/40 narrow fallback.
- Keep the first story inside the 360 by 800 initial viewport.
- Group the title as `APU Opportunities` and `& Innovation` without overlap.
- Use separate compact and wide topic-cover derivatives.
- The lead ceremony crop must preserve the handshake, both document folders, and at least two signing principals.
- Do not place decorative grids or motifs over people.
- Use no more than two Mosaic columns; large text remains one column.
- Text-first records contain one intentional copy region and no empty or decorative media placeholder.
- Supporting cards may omit scan summaries to reduce density; complete content remains in the direct Reader.
- Use a topic-specific context module rather than a generic source-policy feature.
- The colophon uses explicit `oklch(96% 0.018 88)` text over `oklch(24% 0.025 248)`.

## Reader B2

- Keep the wordmark and diamond on one line at 320 px.
- Keep the headline below 4.35 rem and the reading measure at no more than 42 rem.
- Use the cropped original ACCA source as the opening hero.
- The hero must preserve the full programme identity, APU mark, speaker Ng Pui Nyinn, and the blue finance field.
- Exclude the QR code and small-format event details from the hero.
- Place the pathway after the introductory narrative, not before it.
- Use exactly three pathway steps: `Attend the briefing`, `Confirm eligibility`, and `Submit the official form`.
- Consolidate date, time, venue, organiser, eligibility, official form, and the stated uncertainty into one practical unit.
- Preserve the full poster later with the visible label `Original APU announcement`.
- Use one compact `Sources (n)` ending and one corrections disclosure.
- Reader has no bottom navigation.

## Crop contract

Asset classes are documentary photo, portrait, ceremony photo, event poster, award graphic, screenshot, diagram, illustration, logo mark, and archive photo.

Image roles are topic cover, compact story card, wide story card, Reader hero, Reader supporting figure, original record, and source thumbnail. Breakpoints are compact phone, phone, large phone, tablet, and wide.

Every approved crop specification records:

- role and breakpoint;
- explicit pixel crop rectangle and focal point;
- aspect ratio and `cover` or `contain` fit;
- manual, stored-focal, Sharp attention, Sharp entropy, center, protected-contain, or text-first strategy;
- avoid, preserve, or not-applicable embedded-text policy;
- target pixel density;
- approval boolean and engineering review status.

Candidate evidence includes stored focal, Sharp attention, Sharp entropy, center, and manual candidates where supplied. Selected runtime derivatives are local AVIF and WebP files. Original records remain local and uncropped.

## Evidence and routes

V2.3.1 review routes remain protected. V2.3.2 review routes are:

- `/review/v2-3-2/mosaic/a-plus`;
- `/review/v2-3-2/reader/acca/b2`.

V2.3.2 evidence lives only under `artifacts/v2-3-2/`: baseline, options, final, comparison, crop contact sheets, states, and review. Canonical screenshots hide the PWA toast; state screenshots show transient notices separately.

## Accessibility

Touch targets remain at least 44 px. Focus remains visible. Text reflows without horizontal scrolling at 320, 360, 390, 430, and 768 px. Large text and 200% zoom remain release gates. Reduced motion removes nonessential transitions. Crop alt text describes the derivative actually shown, while the full original retains the source alt text.
