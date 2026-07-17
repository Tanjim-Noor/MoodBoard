# MoodBoard V2.3.2 Visual Acceptance

## Current status

Engineering implementation is complete. Automated validation results are recorded below after the final suite. Human visual acceptance and publication approval remain pending. No deployment is authorized.

## Engineering visual checks

| Gate | Result | Evidence |
| --- | --- | --- |
| A+ ceremony crop preserves handshake and two principals | Pass | `final/mosaic-topic-opener-768.png` and lead contact sheet |
| No motif crosses people | Pass | A+ opener and production DOM |
| First story begins inside 360 by 800 | Pass | Browser measurement: 513 px top |
| Topic title remains inside copy pane | Pass | Browser measurement: heading right 182 px; copy right 198 px |
| No horizontal overflow at 360 or 768 | Pass | Browser computed scroll width equals client width |
| No text-first missing-media placeholder | Pass | Browser count 0; four tablet text-first cards contain one copy child |
| B2 hero uses cropped source | Pass | `final/reader-b2-hero-768.png` |
| B2 hero excludes QR and tiny details | Pass | Selected 905 by 330 source rectangle |
| Pathway follows introductory narrative | Pass | DOM geometry and `final/reader-pathway-768.png` |
| Pathway uses the three human-approved steps | Pass | DOM and unit/browser tests |
| Practical content is consolidated | Pass | One event/action unit; duplicate panels absent |
| Full source poster is labelled | Pass | `Original APU announcement` in DOM and evidence |
| Colophon has explicit contrast | Pass | Computed light foreground on deep ink background |
| Canonical screenshots omit PWA toast | Pass | Canonical capture style gate; toast exists only under `states` |
| 20 former pending records resolved for engineering | Pass | Crop manifest and pending-review ledger |
| Publication approval remains human-owned | Pass | Manifest literal `human-pending` |

Evidence paths are relative to `artifacts/v2-3-2/`.

## Engineering scorecard

| Surface | V2.3.1 baseline | V2.3.2 engineering score | Basis |
| --- | ---: | ---: | --- |
| Mosaic hierarchy and first viewport | 8.1/10 | 9.2/10 | Earlier story entry retained; title grouping and crop meaning repaired |
| Mosaic image semantics | 6.8/10 | 9.1/10 | Handshake and documents restored; human-image motif removed |
| Reader opening | 7.4/10 | 9.0/10 | Source-based B2 banner replaces generic pathway hero |
| Reader continuity | 7.2/10 | 9.1/10 | Pathway moved after intro; five duplicate modules removed |
| Crop governance | 5.8/10 | 9.3/10 | Explicit role/breakpoint crops, derivatives, reviews, and contact sheets |
| Evidence traceability | 7.6/10 | 9.4/10 | Dedicated pending ledger, separate state captures, immutable baseline |

These are engineering self-assessment scores, not human acceptance scores.

## Automated evidence

- 32 unit tests passed.
- 62 production-backed Playwright tests passed.
- Axe reported zero violations across the tested route matrix.
- 51 required screenshots and all 33 contact sheets passed structural validation.
- Token contrast checks passed: body 15.25:1, muted 8.79:1, and focus 5.17:1.

## Human acceptance checklist

- Review all 20 required top and full canonical screenshots.
- Review the seven targeted Mosaic and Reader sections.
- Review the four V2.3.1 versus V2.3.2 comparison boards.
- Review the 22 P0 contact sheets and the full 33-sheet index.
- Confirm the A+ handshake crop at compact and wide widths.
- Confirm the B2 banner crop, pathway location, practical unit, and full original poster.
- Record explicit visual acceptance.
- Separately record publication approval.
