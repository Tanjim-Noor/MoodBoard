# MoodBoard V2.1 Autonomous Visual-Parity Implementation Prompt

## Mission

Work in the currently open MoodBoard GitHub repository as lead frontend engineer, editorial design-systems engineer, accessibility reviewer, content-research engineer, visual QA reviewer, and release engineer.

Autonomously transform the existing technical prototype into a faithful, reusable implementation of:

> **MoodBoard V2.1 — Editorial Folio Two-View Edition**

Do not rebuild the project from scratch. Preserve the working PWA, routes, content model, offline support, source metadata, corrections, bookmarks, persistence, tests, and Sites configuration.

Use `V2_1_IMPLEMENTATION_GAP_ANALYSIS.md` as the approved execution plan, together with the canonical V2.1 images and specification.

Continue through all stages without waiting for approval after each one. Enforce the stated gates internally. Stop only before production promotion, destructive action, unresolved licensing, unavailable credentials, or a genuine risk of data loss.

---

## Canonical references and priority

Read and inspect before editing:

```text
V2_1_IMPLEMENTATION_GAP_ANALYSIS.md
Mosaic View V2.1.png
Reader View V2.1.png
05_MoodBoard_V2.1_Design_Specification.md
04_MoodBoard_V1_to_V2.1_Design_History.md
MoodBoard_Startup_Context_Brief_Updated.md
Inspiration Assets/
Spec_v1/
```

Priority:

1. `Mosaic View V2.1.png`
2. `Reader View V2.1.png`
3. `05_MoodBoard_V2.1_Design_Specification.md`
4. `04_MoodBoard_V1_to_V2.1_Design_History.md`
5. `V2_1_IMPLEMENTATION_GAP_ANALYSIS.md`
6. Existing working behavior worth preserving
7. Startup context
8. Historical V1/V2 materials
9. Inspiration Assets

The V2.1 images define the target visual composition. The specification defines the protected interaction, responsive, accessibility, and editorial rules. The gap analysis defines the current codebase strategy, canonical story mapping, image decisions, stages, and acceptance gates.

The WhatsApp inspiration images may guide editorial rhythm, clipping, paper relationships, typography, and controlled asymmetry. They are secondary references and not production assets.

---

## Core objective

First create one canonical, real-content V2.1 edition.

### Featured topic

```text
AI & The Future of Work
```

### Framing

```text
How AI is reshaping our work lives
```

### Four primary stories

```text
01 Technology
Microsoft builds small AI agents for everyday computer tasks

02 Work
Four-day workweek trials show well-being gains, with limits

03 Education
Students use AI to learn; educators want clearer boundaries

04 Explainer
Will AI replace your job? Exposure is not the same as job loss
```

### Supporting stories

```text
World
Ceasefire talks resume over Gaza

Culture
Y2K nostalgia moves from fashion trend into exhibition culture
```

Use Story 01 as the canonical Reader story.

Use real facts, real dates, original MoodBoard synthesis, real source metadata, and legally reusable or project-owned imagery. The exact wording may change only when factual accuracy requires it.

The implementation must clearly resemble the V2.1 references in composition, hierarchy, rhythm, image treatment, and editorial identity while remaining functional, responsive, accessible, and reusable.

---

## Preserve

Preserve the current:

- React 19, strict TypeScript, Vite, React Router, Zod, Workbox
- Static-first architecture
- Existing routes and direct story URLs
- Current 36-story corpus
- Immutable snapshots and validator
- `content/current.json`
- Offline route, installability, update prompt, and service worker
- Saved stories, followed topics, hidden stories, selected category, text scale, reduced motion, and Mosaic scroll state
- Exact back-navigation restoration
- Sources and correction history
- Local image pipeline and responsive AVIF/WebP generation
- Topics, Saved, Profile, About/Sources, and Offline routes
- Existing unit, E2E, accessibility, visual, and PWA tests
- DM Serif Display, Inter, cream/cobalt direction, focus styles, reduced motion
- Sites hosting configuration
- GitHub as source of truth

Do not mutate:

```text
content/snapshots/2026-07-16
```

Add a compatibility adapter so existing content and secondary routes continue to work.

Avoid unrelated repository-wide formatting churn. Existing formatting failures are known; validate changed files separately.

---

## Known current misalignment

The current app is a useful technical prototype but not a faithful V2.1 implementation.

### Mosaic problems

- It behaves like a long multi-topic feed.
- The opener behaves like a large story card rather than a topic cover.
- One generic image is reused across topic, card, and Reader roles.
- Story modules are too geometrically similar.
- Rounded floating cards dominate.
- Page-level authorship is weak.
- The lower section continues into generic stories rather than ending as a finite folio.

### Reader problems

- It is closer to target but still needs the V2.1 publication hierarchy.
- The hero is too generic.
- Source transparency visually overpowers the article.
- There are too many editorial interruptions.
- Correction history is too prominent.
- An unrelated continuation appears after the article.

Correct these without discarding working infrastructure.

---

## Protected design decisions

Never reintroduce:

- Three-screen architecture or Topic Board
- Infinite feed
- Likes, reactions, comments, voting, or agreement counts
- Generic repeated card feed
- Duplicate arrows or “Read story” CTAs
- Text shrinking to preserve layout
- Horizontal page scrolling
- Pinterest masonry
- Black social-feed styling
- Multi-column article body
- Heavy scrapbook treatment in Reader
- Playful decoration for sensitive news
- Decorative controls or ambiguous tap targets

Always preserve:

- Two views: Mosaic and Reader
- Direct story access
- One expanded topic
- Four balanced numbered stories
- Recommendation reason
- Editorial Folio identity
- Key disagreement
- Finite colophon
- Continuous Reader prose
- Publication folio plus functional metadata
- Pull quote and key fact as the two main editorial interruptions
- What’s next and key uncertainties
- Sources at the end
- No Reader bottom navigation
- Maximum two-column Mosaic with one-column fallback
- Utility/editorial separation
- Category-sensitive art direction

---

## Repository workflow

Before editing:

```bash
git status
git branch --show-current
git remote -v
git log --oneline -10
find . -maxdepth 3 -type f | sort
```

Create or reuse:

```text
codex/v2-1-visual-parity
```

Never force-push, discard uncommitted work, destructively reset, rewrite unrelated files, mutate the frozen snapshot, merge automatically, or deploy production automatically.

---

# Autonomous staged execution

## Stage 1 — Baseline and protected workspace

1. Run the current app.
2. Inspect the live site.
3. Capture current Mosaic and Reader screenshots at 360×800 and 390×844.
4. Compare against both V2.1 PNGs.
5. Update `V2_1_IMPLEMENTATION_GAP_ANALYSIS.md` only where necessary.
6. Add protected routes:

```text
/reference/v2-1
/reference/v2-1/story/:slug
```

7. Keep `/` and current production story routes unchanged.

**Gate:** reference routes work, baseline evidence exists, production routes remain unchanged, and canonical story order is confirmed.

---

## Stage 2 — Canonical content and presentation model

Create:

```text
content/reference-v2-1/
  edition.json
  topics.json
  stories.json
  sources.json
  images.json
  research-notes.md
```

Add Zod-backed presentation types:

```ts
type MosaicVariant =
  | "technology"
  | "work"
  | "education"
  | "explainer"
  | "world-support"
  | "culture-support";

type ImageRole =
  | "topic-cover"
  | "story-card"
  | "reader-hero";

type ImageTreatment = {
  cropRatio: string;
  focalPoint: { x: number; y: number };
  mode: "full-bleed" | "cutout" | "monochrome" | "paper-plate";
  paperColor?: string;
  caption?: string;
  attributionId: string;
  decorativeLayers?: string[];
};

type StoryPresentation = {
  storyId: string;
  mosaicVariant: MosaicVariant;
  storyCardAssetId: string;
  readerAssetId?: string;
  accent?: string;
  imageTreatment: ImageTreatment;
};
```

Add `EditionPresentation` containing ordered primary stories, supporting stories, topic-cover asset, disagreement data, and colophon metadata.

Add a compatibility adapter for legacy content.

**Gate:** validation passes, every canonical visual role has an assignment, and existing routes remain compatible.

---

## Stage 3 — Research and image sourcing

Follow the canonical source and image mapping from `V2_1_IMPLEMENTATION_GAP_ANALYSIS.md`.

Required direction:

- Topic cover: licensed professional woman image rendered as monochrome cutout on cobalt paper; never reuse as story hero.
- Technology: ground in the Microsoft Research MagenticLite/MagenticBrain/Fara release; create project-owned workflow illustration; do not fabricate Microsoft UI.
- Work: ground in the four-day workweek trial; create project-owned lavender calendar/research plate.
- Education: use the cited classroom image and balance Jisc with College Board evidence.
- Explainer: ground in the ILO–NASK index; clearly distinguish exposure from job loss; create project-owned conceptual workflow diagram.
- World: restrained documentary treatment; label any 2014 image as `Archive image, 2014`.
- Culture: use project-owned Y2K accessory cutout or another verified reusable visual.

For every retained image record:

- Original page URL
- Creator
- License
- License URL
- Attribution
- Retrieval date
- Local filename
- Modifications
- Crop
- Focal point
- Role
- Alt text
- Caption

Create/update:

```text
docs/V2_1_IMAGE_SOURCING_LOG.md
docs/ASSET_ATTRIBUTIONS.md
```

Never hotlink, copy publisher images without permission, fabricate claims, copy full articles, bypass paywalls, or imply an archive image is current.

**Gate:** facts and dates verified, images local, licensing complete, attribution complete, and no hotlinks.

---

## Stage 4 — Visual tokens and primitives

Create:

```text
docs/V2_1_VISUAL_TOKENS.md
```

Define:

- Cream canvas
- Near-black and secondary text
- Cobalt, lavender, education green, explainer blue, World neutral, Culture coral
- Thin rules
- Paper planes
- Clipping surfaces
- Utility surfaces
- Blue editorial stroke
- Tape, grid, dots
- Typography scale
- Spacing scale
- Radius and shadow rules
- Image ratios
- Safe areas
- Reading measure

Create primitives such as:

```text
EditorialRule
PaperSurface
ClippingEdge
CategoryLabel
StoryNumber
ImagePlate
FolioMetadata
BookmarkButton
SourceRow
BlueEditorialStroke
GridFragment
TapeMark
```

Editorial surfaces should use zero or minimal elevation. Rounded cards are not the default. Decorative elements must be hidden from assistive technology.

**Gate:** primitives render accessibly, focus is visible, and contrast is acceptable.

---

## Stage 5 — Mosaic foundation

Build:

- Utility header
- Category rail
- Recommendation reason
- Folio line
- FeaturedTopicCover

The topic cover must include:

- Featured-topic label
- Large topic title
- One blue stroke
- Framing headline
- Supporting copy
- Monochrome portrait cutout
- Cobalt paper
- Grid fragment
- One tape detail
- Limited marks
- Clipping edge
- Minimal outer framing

It must behave as a topic cover, not a giant story card.

Capture 360×800 and 390×844 screenshots.

**Gate:** the upper silhouette resembles the V2.1 Mosaic, remains readable, and has no horizontal overflow.

---

## Stage 6 — Four distinct story variants

Build separate components:

```text
TechnologyClippingCard
WorkCoverlineCard
EducationDocumentaryCard
ExplainerConceptCard
```

Share data, routing, bookmark, read-state, accessibility, and image metadata logic, but not identical geometry.

- Technology: image-led, cobalt, workflow illustration.
- Work: text-led, lavender, calendar/research geometry.
- Education: documentary image, green notebook/report edge.
- Explainer: conceptual image, pale-blue instructional plate.

At standard phone widths, compose a two-by-two semantic sequence. At narrow width or large text, collapse to one column without reordering, shrinking, or clipping.

**Gate:** all four are visibly distinct, equally important, correctly numbered, and have separate story-link and bookmark actions.

---

## Stage 7 — Complete Mosaic

Build:

```text
KeyDisagreementSpread
WorldDocumentaryStory
CultureCutoutStory
EditionColophon
```

The disagreement spread must show two sourced positions with equal visual respect, no winner, voting, popularity, or reaction count.

World must be documentary and restrained.

Culture may use a coral plate and one playful annotation.

The colophon must include:

```text
END OF TODAY’S EDITION
```

plus story count, update time, refresh explanation, and About/Sources link.

Remove the generic continuation from the reference route. The canonical edition ends at the colophon before bottom navigation.

**Gate:** full-page Mosaic reads as one finite authored folio and clearly resembles the reference composition.

---

## Stage 8 — Reconstruct Reader

Use the Technology story.

Build/refine:

```text
ReaderUtilityHeader
ReaderFolioLine
StoryOpening
ReaderHeroPlate
ArticleBody
PullQuote
KeyFact
WhatsNext
KeyUncertainties
SourceList
CorrectionDisclosure
```

Requirements:

- Preserve back, bookmark, share, overflow, and progress behavior.
- Add publication folio line.
- Use large serif headline, blue stroke, standfirst, reading time, update time, source count, and correction state.
- Use a story-specific hero related to Story 01, not the topic portrait or a reused generic graphic.
- Keep continuous single-column Inter prose.
- Use only one pull quote and one key fact as major interruptions.
- Keep What’s next and Key uncertainties clear but subordinate.
- Replace oversized source hero with calm full-width source rows.
- Keep corrections accessible but secondary.
- Remove unrelated post-source continuation.
- Do not show bottom navigation.

**Gate:** Reader resembles the V2.1 interior article, maintains continuous reading, and balances trust information without letting it dominate.

---

## Stage 9 — Generalize

After canonical parity:

1. Extract reusable primitives.
2. Retain the distinct editorial variants.
3. Add fallback selection rules based on category, content type, image orientation, headline length, sensitivity, and evidence type.
4. Preserve explicit editorial overrides.
5. Apply variants to all six canonical stories.
6. Verify legacy stories via the compatibility adapter.
7. Keep editions finite.
8. Do not expose the full corpus as one endless root feed.

Create:

```text
docs/V2_1_COMPONENT_SYSTEM.md
```

Document use cases, image requirements, text limits, responsive behavior, accessibility, fallbacks, overrides, and anti-patterns.

**Gate:** new content can use V2.1 variants without collapsing into generic repeated cards.

---

## Stage 10 — Responsive, accessibility, and resilience

Test:

```text
320×568
360×800
375×812
390×844
412×915
430×932
768×1024
```

Validate:

- No horizontal overflow
- No text shrinking
- No clipping
- No control overlap
- Logical semantics
- Keyboard navigation
- Visible focus
- 44×44 targets
- 200% zoom
- Large text
- Reduced motion
- Contrast
- Colour independence
- Decorative elements hidden from assistive technology
- Correct accessible labels
- Exact Mosaic scroll restoration
- External-link indication
- Alt text and attribution
- Long headlines
- Long source names
- Missing images
- Offline entry
- Direct URLs
- Saved-state migration

Create/update:

```text
docs/V2_1_MOSAIC_PARITY_REVIEW.md
docs/V2_1_READER_PARITY_REVIEW.md
docs/V2_1_VISUAL_MIGRATION_NOTES.md
```

**Gate:** scoped checks pass and no unexplained major reference deviation remains.

---

## Stage 11 — Testing and PWA regression

Run:

- Content validation
- Type checking
- Lint
- Formatting checks on changed files
- Unit tests
- E2E tests
- Accessibility tests
- Visual tests
- Production build
- Service-worker tests
- Offline tests
- Installability checks

Verify:

- Frozen snapshot remains unchanged
- Existing production routes work
- Preferences migrate safely
- Saved stories persist
- Back restores scroll
- Updates do not interrupt reading
- External publisher pages are not cached
- Same-origin assets are cached
- Direct reference routes work after loading
- Image dimensions prevent major layout shifts

Document pre-existing unrelated failures separately.

**Gate:** build and scoped tests pass, PWA remains functional, no secrets exist, and every asset has provenance.

---

## Stage 12 — Autonomous visual-correction loop

Capture final:

### Mosaic

- 360×800
- 390×844
- 430×932
- Full page

### Reader

- Top at 360×800
- Top at 390×844
- 430×932
- Full page

Compare against both canonical PNGs for:

- Above-the-fold silhouette
- Content order
- Topic-cover proportions
- Story-module variation
- Type scale
- Line breaks
- Whitespace
- Editorial rules
- Image/text balance
- Controlled asymmetry
- Page-level authorship
- Finite-edition feeling
- Reader calmness
- Source hierarchy
- Correction hierarchy

Pixel-perfect identity is not required. Composition, hierarchy, rhythm, order, identity, and responsive behavior must clearly match.

For every major mismatch:

1. Identify the responsible component.
2. Make a focused correction.
3. Rebuild and recapture.
4. Recompare.
5. Repeat until no unexplained major deviation remains.

Do not broaden scope during this loop.

---

## Stage 13 — Git, PR, and preview

Use clear commits, for example:

```text
docs: update v2.1 implementation audit
content: add canonical v2.1 reference edition
assets: add licensed v2.1 imagery
style: add editorial tokens and primitives
feat: implement v2.1 topic cover
feat: add numbered story variants
feat: add disagreement supporting pair and colophon
feat: reconstruct v2.1 reader
feat: add presentation compatibility adapter
test: add v2.1 visual accessibility and pwa coverage
docs: document v2.1 component system
```

Push:

```text
codex/v2-1-visual-parity
```

Create one draft PR containing:

- Summary
- Screenshots
- Files changed
- Components
- Story mapping
- Image licensing
- Test results
- Accessibility results
- PWA results
- Known deviations
- Rollback target
- Production-promotion steps

Prepare a Sites preview or saved review version.

Do not merge, replace production, or promote the reference routes to `/` and `/story/:slug` without explicit user approval.

---

## Required artifacts

Create/update:

```text
V2_1_IMPLEMENTATION_GAP_ANALYSIS.md
docs/V2_1_IMAGE_SOURCING_LOG.md
docs/V2_1_VISUAL_TOKENS.md
docs/V2_1_MOSAIC_PARITY_REVIEW.md
docs/V2_1_READER_PARITY_REVIEW.md
docs/V2_1_COMPONENT_SYSTEM.md
docs/V2_1_VISUAL_MIGRATION_NOTES.md
docs/ASSET_ATTRIBUTIONS.md
```

Store visual evidence under:

```text
artifacts/v2-1-parity/
  current/
  stages/
  final/
```

---

## Definition of done

The task is complete only when:

- Canonical stories are real, sourced, and accurately summarized.
- Seven core visual roles have licensed or original local assets.
- Attribution, crop, focal point, role, and alt metadata are complete.
- Topic cover is not reused as story hero.
- Story 01 and Reader hero have intentional continuity.
- Mosaic clearly resembles `Mosaic View V2.1.png`.
- Mosaic feels like one finite editorial folio.
- Four story modules are visibly different.
- Disagreement is balanced.
- World and Culture use appropriate art direction.
- Colophon ends the edition.
- Reader clearly resembles `Reader View V2.1.png`.
- Reader is calm, continuous, and source-transparent.
- Pull quote and key fact are the main interruptions.
- Sources are calm vertical rows.
- Corrections are secondary.
- No unrelated Reader feed remains.
- Data and presentation metadata are separated.
- Compatibility adapter works.
- Explicit overrides and fallback rules exist.
- Long headlines, missing images, and sensitive content work.
- Responsive and accessibility checks pass or non-blocking issues are documented.
- PWA and offline behavior remain functional.
- Build and scoped tests pass.
- No secrets are committed.
- Branch is pushed.
- Draft PR exists.
- Sites preview exists.
- Production remains unchanged pending approval.

---

## Final report

Report:

1. Preserved systems
2. Rebuilt components
3. Refined components
4. Canonical story mapping
5. Sources and verification
6. Images and licenses
7. Presentation metadata
8. Mosaic parity result
9. Reader parity result
10. Responsive result
11. Accessibility result
12. PWA regression result
13. Tests
14. Branch and commits
15. Draft PR
16. Sites preview
17. Remaining deviations
18. Exact production-promotion actions requiring approval

Never claim visual parity, verification, licensing, passing tests, or successful deployment unless actually checked.

---

## Governing execution rule

> Build one faithful, real-content V2.1 edition first, validate it thoroughly, and only then generalize it.

Continue autonomously through all stages and gates.

Stop only when:

- A destructive or irreversible action needs approval
- Credentials are unavailable
- An image or source license cannot be resolved
- Repository state risks data loss
- Canonical references contain a blocking contradiction
- Production promotion is the next action

Otherwise continue until the branch, draft PR, validation evidence, and Sites preview are ready.
