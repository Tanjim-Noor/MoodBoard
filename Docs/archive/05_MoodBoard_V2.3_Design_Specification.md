# MoodBoard V2.3 — Adaptive Editorial Folio specification

## 1. Status and scope

MoodBoard V2.3 is the Campus presentation layer for the existing static-first
PWA. It adds deterministic, content-aware art direction without changing the
root Edition 021, frozen content snapshots, route contract, preference format,
source semantics, correction semantics, or offline model.

Canonical implementation inputs:

- editorial snapshot: `content/snapshots/2026-07-16-university-v2-2/folio/`;
- presentation source: `content/presentation/2026-07-17-v2-3/`;
- token source: `tokens/v2-3.json`;
- generated manifest: `content/presentation/2026-07-17-v2-3/manifest.json`;
- Campus renderer: `src/pages/campus-v2-3/`;
- Campus styles: `src/styles/campus-v2-3.css`.

## 2. Protected product contract

V2.3 must preserve:

- Mosaic and Reader as the only primary views;
- `/campus`, `/campus/:topicSlug`, and `/campus/story/:slug`;
- direct Reader refresh and offline entry;
- exact Campus Mosaic scroll return;
- separate headline and bookmark targets;
- `moodboard:preferences:v1` compatibility;
- save, share, source, correction, and PWA update behavior;
- four primary stories, one context module, two supporting stories, and a
  terminal colophon;
- local responsive images with alt, caption, attribution, licence, and role;
- maximum two Mosaic columns and one-column narrow/large-text fallback;
- minimum 44 by 44 CSS-pixel controls, visible focus, and reduced motion;
- text growth and reflow without clipping or ellipsis.

## 3. System architecture

```text
V2.2 editorial records
  ↓ validate with existing Zod schemas
compatibility adapter
  ↓
EditorialIntent + StoryBlock records
  ↓
local ImageSignal records
  ↓
TopicTheme and StoryPresentation resolvers
  ↓
editorial overrides
  ↓
whole-page Folio Composer
  ↓
V2.3 presentation manifest
  ↓
Style Dictionary token outputs
  ↓
Campus Mosaic, Reader, Saved, offline, screenshots
```

The browser reads the committed manifest. It does not infer intent, analyze
images, choose random geometry, or call an LLM.

## 4. Versioned presentation package

`content/presentation/2026-07-17-v2-3/` contains:

| File | Responsibility |
|---|---|
| `editorial-overrides.json` | Human authority over topic and story decisions |
| `image-signals.json` | Deterministic analysis for all 82 image records |
| `manifest.json` | 12 themes, 70 story presentations, 70 block sets, 12 compositions |
| `generated/tokens.json` | Machine-readable resolved token output |

`schemaVersion` is `2.3.0`. `generatedFrom` identifies the immutable Campus
snapshot. `generatedAt` is fixed for reproducible output. A validation run
regenerates the object in memory and compares it byte-for-structure with the
committed manifest.

## 5. Editorial intent model

Every story receives a validated `EditorialIntent`:

| Field | Values or meaning |
|---|---|
| `contentKind` | opportunity, event, achievement, partnership, research, explainer, profile, developing-news, culture, career-guidance, competition |
| `evidenceMode` | announcement, official-record, research, documentary, comparison, analysis |
| `tone` | normalized seriousness, urgency, optimism, warmth, formality, complexity, uncertainty, playfulness |
| `practicalNeeds` | deadline, registration, location, eligibility, people, quantities, timeline, prize |
| `sensitivity` | normal, restrained, high |
| `readerPurpose` | act, understand, compare, remember, verify |
| `confidence` | normalized confidence score |
| `manuallyReviewed` | explicit review state |

Inference uses stored story fields and deterministic text rules. Overrides can
replace classification. A low-confidence or sensitive record receives a
review reason.

## 6. Semantic StoryBlock model

The compatibility adapter preserves existing factual order and produces:

| Block | Semantic rendering |
|---|---|
| narrative | grouped paragraphs in normal article flow |
| heading | article `h2` |
| quote | `blockquote` and `cite` |
| key-fact | restrained evidence aside |
| event-details | `section` and `dl` |
| eligibility | named section |
| registration | named section and external link |
| timeline | heading and ordered factual list |
| people | heading and list |
| achievement | achievement record list |
| partnership-scope | scope list with document rule |
| qualification-pathway | pathway list with route rule |
| comparison | comparison list |
| evidence | evidence list |
| uncertainty | restrained uncertainty list |
| next-step | next-step list |
| source-record | source identifier handoff to source rows |

The Reader does not wrap each paragraph in a card. Narrative stays continuous;
only event, key fact, registration, and selected context blocks receive strong
surfaces or rules.

## 7. Image-signal model

`npm run image-signals:build` analyzes the local source file referenced by each
image record. It derives:

- dominant RGB candidate and OKLCH conversion;
- perceptual lightness, chroma, and contrast estimate;
- warm, cool, or neutral tendency;
- orientation and stored dimensions;
- stored focal point;
- embedded-text risk;
- entropy-based visual complexity;
- documentary, archive, illustration, screenshot, or graphic class;
- permitted treatments;
- low-resolution and sensitivity flags.

If a source file cannot be analyzed, a neutral deterministic fallback is used.
The original image record remains authority for ID, role, source path, rights,
creator, caption, attribution, dimensions, and alt text.

Image signals influence only approved choices. A warm achievement, culture, or
competition image may select a reviewed secondary accent. It cannot create a
new token, change the canvas directly, or bypass sensitivity limits.

## 8. Token architecture

The token graph is:

```text
reference OKLCH palette
→ brand semantic roles
→ category tendencies
→ topic-theme roles
→ story-variant surfaces
→ component roles
```

Reference colors are authored in OKLCH. Components consume semantic custom
properties. Raw palette values do not appear in React components.

Style Dictionary outputs:

- `src/styles/generated/v2-3-tokens.css`;
- `src/generated/v2-3-tokens.js`;
- `src/generated/v2-3-tokens.d.ts`;
- `content/presentation/2026-07-17-v2-3/generated/tokens.json`.

`npm run tokens:check` rebuilds tokens, verifies OKLCH syntax, and measures body
text, muted text, and focus contrast. The current minimum body pair is above
15:1; muted text is above 8:1; focus is above 5:1.

## 9. TopicTheme model

Each topic theme contains:

- version and stable theme ID;
- atmosphere;
- canvas, primary accent, and secondary accent token paths;
- motif family;
- decorative density;
- rhythm;
- sensitivity;
- confidence and manual-review state.

Atmospheres:

| Atmosphere | Typical use |
|---|---|
| institutional optimism | formal opportunity and partnership |
| experimental futures | AI, engineering, applied technology |
| documentary serious | cybersecurity, research, evidence-led topics |
| community energy | competitions and sustainability action |
| reflective cultural | culture, sport, campus life |
| practical direction | careers, credentials, business pathways |
| credible achievement | university and student recognition |

Motifs are grid, document, diagram, poster, notebook, archive, or route-map.
Motifs are CSS primitives; they are decorative and hidden from accessibility
APIs.

## 10. StoryPresentation model

Every story presentation contains:

- editorial intent;
- one bounded layout variant;
- one image treatment;
- one contextual block role;
- accent and surface token paths;
- focal point;
- story-card and Reader-hero asset IDs;
- image-signal ID;
- confidence, review state, and review reasons.

Image treatments are documentary, monochrome, cutout, full-bleed, paper-plate,
diagrammatic, or text-first. High-sensitivity stories resolve to monochrome and
require review.

## 11. Bounded variant registry

| Variant | Editorial purpose | Default image weight |
|---|---|---|
| image-led-clipping | strong documentary or event lead | image-led |
| text-led-coverline | practical announcement or restrained fallback | text-led |
| documentary-note | evidence-conscious record | balanced |
| blueprint-plate | research, technical, or qualification explanation | balanced |
| deadline-board | competition, deadline, or action | text-led |
| achievement-record | credible result and recognition | balanced |
| partnership-document | formal agreement and scope | text-led |
| profile-portrait | person-led record | image-led |
| timeline-strip | sequence or explainer | text-led |
| culture-poster | culture and community expression | image-led |

Every variant supports long text, missing image, 320–430 px phones, 768 px
review width, large text, reduced motion, one headline link, one bookmark
button, logical DOM order, and no horizontal overflow.

## 12. Folio Composer

The Composer sees all six story presentations before rendering. It:

- preserves editorial order and four-plus-two weighting;
- prevents adjacent identical variants;
- alternates image-led and text-led weight where compatible;
- allows at most one dominant saturated slot;
- records motif and image weight for diagnostics;
- leaves reviewed overrides unchanged;
- adjusts a neighboring inferred story when a reviewed override would create a
  duplicate;
- emits no CSS and no arbitrary component tree.

Composition priority is comprehension, accessibility, source and image truth,
interaction clarity, topic hierarchy, then visual variety.

## 13. Rendering contract

### Mosaic

1. utility header;
2. category navigation;
3. collapsed, non-horizontal 12-folio index;
4. recommendation and folio metadata;
5. dominant topic opener;
6. four primary story variants;
7. one editorial context module;
8. two secondary story variants;
9. finite colophon;
10. protected bottom navigation.

### Reader

1. back, home, save, share, and section controls;
2. progress indicator;
3. folio and story metadata;
4. headline, standfirst, trust, and optional review flag;
5. role-specific hero or text-first fallback;
6. semantic StoryBlocks;
7. descriptive source rows;
8. correction disclosure;
9. no bottom navigation.

### Saved

Saved resolves the same V2.3 story variant, surface, accent, image treatment,
and asset identity while retaining the existing local preference contract.

## 14. Responsive contract

- 320 px: one Mosaic column and stacked detail rows.
- 360–430 px: maximum two Mosaic columns; content height is unconstrained.
- 768 px: bounded two-column folio and split topic opener.
- Large text: one Mosaic column.
- 200% zoom: reflow without horizontal scroll.
- Body measure: maximum 68 characters.
- No fixed content height, line clamp, or ellipsis is allowed for factual text.

Required standard and full-page screenshots exist for 320 × 568, 360 × 800,
390 × 844, 430 × 932, and 768 × 1024.

## 15. Accessibility contract

- one `h1` per route;
- hierarchical headings;
- native links, buttons, details, lists, figures, and description lists;
- 44 px targets and 8 px control gaps;
- visible focus with stable focus token;
- skip link;
- separate headline and bookmark targets;
- descriptive external source names;
- local image alt, caption, and attribution;
- decorative motifs hidden from accessibility APIs;
- no color-only meaning;
- reduced-motion support;
- no horizontal overflow;
- axe must report no unexpected serious or critical violations at stable
  tested states.

Axe does not replace physical-device, screen-reader, forced-color, or
cross-browser review.

## 16. Editorial override and review contract

`editorial-overrides.json` is reviewed source, not generated output. It may set
topic or story presentation fields but cannot weaken Zod validation.

Review is required for high sensitivity, low confidence, low-resolution media,
unreviewed celebratory claims, licence ambiguity, material corrections, or
misleading archive use. A high-sensitivity story must not be promoted solely
because its layout resolves.

The current manifest records four manual-review items. They remain visible in
the implementation report and must be resolved before publication approval.

## 17. Resilience and PWA contract

The existing Workbox configuration remains authority. Generated manifests,
token outputs, local images, fonts, and route bundles are same-origin build
inputs. External source pages remain uncached. Missing images render an
informative text-first fallback. Direct Reader URLs and Saved remain available
after a cached offline reload.

## 18. Build and validation commands

```bash
npm run tokens:build
npm run tokens:check
npm run image-signals:build
npm run presentation:build
npm run presentation:validate
npm run test:v2.3
npm run screenshots:check
npm run textlint
npm run validate:v2.3
```

`validate:v2.3` is the release gate. It covers generated tokens, deterministic
presentation, content, images, types, production PWA build, lint, unit tests,
Playwright routes, axe, screenshots, and documentation terminology.

## 19. Migration contract

To add or refresh content safely:

1. create a new immutable editorial snapshot;
2. retain source, rights, image-role, caption, attribution, and correction
   metadata;
3. create a new versioned presentation folder;
4. run image-signal and presentation builds;
5. review low-confidence and sensitive records;
6. add explicit overrides where editorial judgment differs from inference;
7. run full validation and visual review;
8. change route pointers only after approval.

Do not edit the existing V2.2 snapshot or hand-edit generated token and
manifest outputs.

## 20. Rollback

Revert the V2.3 presentation folder, token source/configuration, Campus
renderer/styles, generation scripts, tests, and V2.3 docs. Restore
`CampusPages.tsx` delegation to `ReferenceMosaicPage` and
`ReferenceReaderPage`. Root content, Campus content, routes, saved preferences,
and public image derivatives require no data migration.
