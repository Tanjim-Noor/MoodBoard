# MoodBoard V2.3.1 Design Specification

## Product identity

MoodBoard is a finite Editorial Folio. Campus is additive under `/campus`; it does not replace Edition 021 at `/` or the protected V2.1 reference routes.

## Visual principle

The adaptive engine informs hierarchy but does not announce itself. Readers see editorial decisions, not diagnostic labels.

### Colour

- Shell paper: `oklch(96% 0.018 88)`
- Deep paper: `oklch(91% 0.028 82)`
- Editorial ink: `oklch(24% 0.025 248)`
- Muted ink: `oklch(46% 0.035 248)`
- Topic tokens: accents and bounded surfaces only

DM Serif Display remains the editorial display face. Inter remains the interface and reading face. Text grows and reflows; it is never clipped or shrunk to preserve a composition.

## Mosaic

- Top scope navigation contains Campus and For You in the selected option.
- Edition switching remains a native `details` control.
- Folio identity is compact on phones.
- The topic opener is split on 360–430 px, stacked at 320 px, and balanced at wider sizes.
- The first story teaser must begin inside a 360 × 800 initial viewport.
- Mosaic uses at most two columns.
- Five card families are allowed: cover, brief, record, document, and portrait.
- Card media modes are crop, detail, and text-first.
- Visible atmosphere, rhythm, motif, confidence, or review diagnostics are prohibited.

## Reader

- Header wordmark and diamond remain one unbroken unit at 320 px.
- Reader title uses a reviewed scan headline where needed for opening hierarchy.
- Main measure is capped at 42 rem.
- Trust metadata is one compact line.
- Hero modes are documentary, portrait, editorial pathway, cropped image, and text-first.
- Event details, eligibility, and registration form one practical action unit when all are present.
- Poster-like source artwork appears later as an original record.
- The source ending uses `Sources (n)` and direct publisher links.

## Visual metadata

`content/presentation/2026-07-17-v2-3-1/manifest.json` is generated from the V2.3 manifest plus editorial overrides. It contains 70 story records and 12 topic records.

Every story record includes asset class, scan headline, card family, card media mode, Reader hero mode, role crops, embedded-text risk, review status, and an original record asset for poster-like media.

Event posters cannot use ordinary crop mode. Poster, award, and screenshot records require an original record asset.

## Review routes and artifacts

Protected routes under `/review/v2-3-1/` expose Options A and B. They are review surfaces, not alternate content snapshots. Evidence lives under `artifacts/v2-3-1/` in `baseline`, `options`, `final`, `crop-contact-sheets`, and `comparison`.

## Accessibility and motion

Touch targets remain at least 44 px. Focus indicators remain visible. Reduced-motion preferences disable nonessential transitions. WCAG checks, keyboard coverage, 200% zoom, text scaling, and horizontal-overflow checks are release gates.

## Release boundary

No Campus deployment occurs until human visual acceptance and explicit publication approval are recorded. Git source must be pushed before a Sites version is saved.
