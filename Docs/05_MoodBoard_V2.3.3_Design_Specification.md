# MoodBoard V2.3.3 Design Specification

## Product boundary

V2.3.3 is the mandatory-image presentation revision over the immutable `2026-07-16-university-v2-2` Campus snapshot. Edition 021, protected V2.1 routes, earlier review routes, source/correction semantics, Saved state, and PWA behavior remain unchanged.

> **text-first is removed from the allowed production presentation modes.**

## Mandatory media contract

- All 70 Mosaic story cards render an approved local image.
- All 70 Readers open with an approved local image.
- Supporting cards follow the same rule as primary cards.
- Missing or unapproved role media fails validation; it never becomes a blank box or no-image card.
- A story with no truthful acceptable image is publication-blocked.
- Poster-led stories use a meaningful editorial crop and retain the full intrinsic original later where relevant.

Each story record stores a source asset, source format, visual content, approved card and Reader asset/crop IDs, ratios, crop rectangles, focal points, fit, strategy, embedded-text policy, density, review states, and local AVIF/WebP derivatives.

## Ratio registry

- Card: `4:3`, `3:2`, `1:1`, or `4:5`.
- Topic cover: `4:5`, `5:4`, `3:2`, or `1:1`.
- Reader opening: `3:2`, `16:9`, `4:5`, or an approved source-derived custom ratio.
- Original record: intrinsic ratio only.

Compact and wide card roles may select different rectangles and ratios. A Reader crop is independently selected and must not be inferred from the card crop.

## Editorial selection rules

- Preserve the main subject, context, complete faces, meaningful hands/documents, and institutional identity when relevant.
- Avoid embedded copy that is illegible at rendered size, unreadable full posters, QR-code fragments, blank bands, letterboxing, arbitrary subject cuts, decorative overlays across people, and image-as-footer balance.
- A poster may be classified as `event-poster` by source format while its dominant content is `speaker-photo`, `group-photo`, `award-photo`, `mixed-photo-and-text`, or another visual class.
- The topic cover and repeated story card use distinct crop records by default.

## Mosaic and Composer

- Maximum two columns; large-text/narrow layouts remain one column.
- The A+ opener remains, using distinct compact/wide documentary crops.
- Every primary and supporting card contains useful image media.
- At least one of the first two primary stories has approved media; V2.3.3 exceeds this by requiring both.
- No no-image cluster can pass composition validation.
- The six-part topic pathway remains between the primary and supporting sequences.
- Missing approved media fails before browser render.

## ACCA Reader B2-Human

- Opening crop is `4:5`, rectangle `[525,0,380,475]` from `apu-image-acca`.
- Preserve Ng Pui Nyinn's complete face and shoulders, the APU mark, and finance field.
- Exclude the QR code and small event details.
- Retain the B2-Identity `16:9` alternate for comparison only.
- Place the compact three-step pathway after the introductory prose.
- Preserve the full intrinsic poster later under `Original APU announcement`.

## Evidence and routes

V2.3.3 review routes are:

- `/review/v2-3-3/mosaic/mandatory-image`
- `/review/v2-3-3/reader/acca/b2-human`

All new evidence lives under `artifacts/v2-3-3/`. Required widths are 320, 360, 390, 430, and 768 px. Capture must scroll the complete page, await every `img.decode()`, reject zero natural dimensions, and verify non-blank original-record pixels.

## Accessibility and release gate

Crop alt text describes the selected visual content, while the full original retains source-specific alt text. Existing keyboard, focus, reduced-motion, touch-target, zoom, contrast, and no-horizontal-overflow gates remain. Engineering evidence does not grant human visual acceptance or publication approval.
