# MoodBoard V2.3.1 Visual Acceptance

## Acceptance status

Engineering acceptance is complete. Publication remains blocked by the existing requirement for explicit human visual acceptance and publication approval.

| Gate | Result | Evidence |
| --- | --- | --- |
| 320 px Reader wordmark stays on one line | Pass | `artifacts/v2-3-1/comparison/reader-320-baseline-v-final.png` |
| 360 px top navigation does not wrap | Pass | `artifacts/v2-3-1/comparison/mosaic-360-baseline-v-final.png` |
| First story teaser appears in the 360 px initial viewport | Pass | Comparison board and Playwright geometry assertion |
| Topic opener uses a reviewed crop | Pass | Lead topic focal point is manual at 68% × 46% |
| No visual diagnostics appear in production | Pass | Atmosphere, rhythm, and motif labels removed |
| Card system is finite and editorial | Pass | Five card families; three media modes |
| Poster artwork is preserved as a record | Pass | Poster metadata requires an original record asset |
| ACCA opening is editorial rather than poster-led | Pass | Semantic pathway hero on selected route |
| Practical ACCA content is consolidated | Pass | Event, eligibility, and registration render together |
| Source ending is proportional | Pass | Compact `Sources (1)` heading |
| No horizontal overflow at required widths | Pass | Playwright checks at 320, 360, 390, 430, and 768 px |
| Automated accessibility | Pass | Full test suite and axe gate |
| V2.1 and legacy routes remain compatible | Pass | Existing route and regression suite |
| PWA and local image boundaries remain intact | Pass | Production build and Workbox validation |

## Human publication gates

- Review the 20 final captures under `artifacts/v2-3-1/final/`.
- Review the crop contact sheet under `artifacts/v2-3-1/crop-contact-sheets/`.
- Resolve or accept the 20 records that remain explicitly marked `pending` by conservative automatic classification.
- Record explicit visual acceptance.
- Record explicit Campus publication approval before deployment.

No deployment is part of this remediation.
