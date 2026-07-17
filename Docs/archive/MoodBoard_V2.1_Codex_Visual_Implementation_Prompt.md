# MoodBoard V2.1 Visual Implementation — Codex Corrective Build Prompt

## Role

Act as the lead frontend engineer, editorial-design systems engineer, accessibility reviewer, and visual implementation reviewer for the **currently open MoodBoard GitHub repository**.

Your task is **not** to rebuild the entire application from scratch.

Your task is to preserve the useful technical foundation of the current Progressive Web App, study the canonical V2.1 design references deeply, and incrementally transform one protected reference edition into a faithful, reusable implementation of:

> **MoodBoard V2.1 — Editorial Folio Two-View Edition**

Work step by step. Do not change the whole application in one pass.

---

# 1. Current project context

The current published implementation is available at:

```text
https://moodboard-editorial-folio.noor-tanjim2000.chatgpt.site/
```

The repository already contains the current application code and these design references:

```text
04_MoodBoard_V1_to_V2.1_Design_History.md
05_MoodBoard_V2.1_Design_Specification.md
MoodBoard_Startup_Context_Brief_Updated.md
Mosaic View V2.1.png
Reader View V2.1.png
README.md
Spec_v1/
Inspiration Assets/
```

The `Inspiration Assets/` folder contains several WhatsApp images that may be studied for general editorial and moodboard inspiration.

Example filenames include:

```text
Inspiration Assets/WhatsApp Image 2026-07-16 at 8.18.20 AM.jpeg
Inspiration Assets/WhatsApp Image 2026-07-16 at 8.18.21 AM.jpeg
Inspiration Assets/WhatsApp Image 2026-07-16 at 8.18.21 AM (1).jpeg
Inspiration Assets/WhatsApp Image 2026-07-16 at 8.18.21 AM (2).jpeg
Inspiration Assets/WhatsApp Image 2026-07-16 at 8.18.21 AM (3).jpeg
```

The physical Reader reference file is:

```text
Reader View V2.1.png
```

Some documentation may call it “Reading View V2.1.” Treat `Reader View V2.1.png` as the canonical file.

---

# 2. Priority of references

Use this priority order whenever references differ:

1. `Mosaic View V2.1.png`
2. `Reader View V2.1.png`
3. `05_MoodBoard_V2.1_Design_Specification.md`
4. `04_MoodBoard_V1_to_V2.1_Design_History.md`
5. Current application behavior that is already useful
6. `MoodBoard_Startup_Context_Brief_Updated.md`
7. Historical material inside `Spec_v1/`
8. Images inside `Inspiration Assets/`

The V2.1 reference images define the target visual composition.

The specification and history explain why the composition exists and which interaction decisions must be protected.

The WhatsApp inspiration images are secondary. They may inspire:

- Editorial rhythm
- Image clipping
- Typographic contrast
- Paper relationships
- Category art direction
- Controlled asymmetry

They must not override the V2.1 references or turn the app into an unrelated scrapbook design.

Do not imitate any identifiable publication or designer.

---

# 3. Main objective

Build one visually faithful, fully functional **V2.1 reference edition** using:

- The same topic and story roles shown in the V2.1 references
- Real, verifiable news content
- Real, legally reusable images sourced from the internet
- Actual responsive React components
- Reusable editorial presentation metadata
- The current working application’s routing, state, PWA, and content foundation where useful

The first success criterion is not the number of stories in the database.

The first success criterion is:

> At a compact phone width, the implemented Mosaic and Reader views should clearly resemble the composition, hierarchy, rhythm, and identity of the V2.1 reference images while remaining functional and accessible.

After this canonical edition works, generalize the components so other news stories can use the same V2.1 system with content-appropriate variation.

---

# 4. What is already good in the current implementation

Preserve and reuse the following where they are working:

- React application structure
- Existing routes
- Current PWA configuration
- Installability
- Offline support
- Content schema
- Real article text
- Source metadata
- Correction history model
- Bookmark state
- Saved stories
- Category navigation
- Local persistence
- Warm cream background direction
- Serif and sans-serif typographic foundation
- Continuous Reader prose
- Trust metadata
- Source transparency
- Functional utility controls
- Responsive mobile behavior
- Current testing infrastructure
- Sites deployment configuration
- GitHub as the source of truth

Do not discard working engineering merely because the visual design is incomplete.

Prefer targeted refactoring over a full rewrite.

---

# 5. What is not aligned with the V2.1 intention

The current implementation is a useful technical prototype, but it is not yet a faithful V2.1 visual implementation.

Treat the following as known gaps that must be verified during the audit.

## 5.1 Mosaic View gaps

### A. It behaves like a long news feed

The current Mosaic continues into a long sequence of similarly structured stories.

V2.1 requires a finite authored edition:

```text
Featured topic cover
Four numbered featured stories
Key disagreement spread
World and Culture supporting pair
End-of-edition colophon
```

The main reference edition must not continue into a generic endless or semi-endless feed.

Additional stories may remain available through categories, Topics, Saved, or another edition, but not as an uncontrolled continuation beneath the canonical folio.

### B. The featured opener behaves like a large story card

The V2.1 opener is a **topic cover**, not merely a large article card.

It should introduce:

- The topic
- The editorial frame
- The relationship between the four stories
- The visual atmosphere of the edition

It should use:

- A large serif topic title
- A separate framing headline
- Short supporting copy
- A strong portrait or symbolic subject
- Bright blue paper
- Controlled asymmetry
- Grid fragment
- Limited tape
- Clipping edges
- A deliberate transition into the story sequence

### C. The same image is reused for too many roles

The current implementation may reuse one generic graphic as:

- Topic cover
- Story thumbnail
- Reader hero

V2.1 requires distinct image roles:

- Topic-cover image
- Story-card image
- Reader-hero image

The same story image may connect a Mosaic card and Reader hero, but the topic cover should represent the wider topic rather than one article only.

### D. Story modules are too similar

The current colored modules may differ mainly by background color.

V2.1 requires four distinct editorial compositions:

1. Technology image-led clipping
2. Work text-led coverline
3. Education documentary note
4. Explainer conceptual plate

They may share logic, but should not all render through one identical card layout.

### E. Too many floating rounded cards

V2.1 uses:

- Shared paper planes
- Thin editorial rules
- Clipping edges
- Flat category plates
- Connected spacing
- Controlled overlap

It should not look like a generic design-system grid of rounded cards with equal padding and shadows.

### F. Weak page-level authorship

The full Mosaic should feel like one composed page.

Edition metadata, numbering, rules, image treatment, spacing, and section boundaries should connect the regions.

It must not feel like independent widgets stacked vertically.

## 5.2 Reader View gaps

### A. The Reader is closer, but still not fully V2.1

Preserve its continuous prose and trust features, but refine the editorial composition.

### B. The hero may feel like a generic infographic

The Reader hero must be specific to the selected story and visually continuous with its Mosaic module.

It should not feel like a placeholder diagram unless the diagram is genuinely the best editorial image.

### C. Source transparency may overpower the article

Sources should remain prominent and usable, but should not become a second hero section.

Use calm, full-width source rows with:

- Publisher
- Source role
- Source title
- External indicator

### D. Too many editorial interruptions

A normal V2.1 article should generally contain no more than two major editorial interruptions:

- Pull quote
- Key fact

Other trust and correction material should be visually quieter.

### E. Correction history should be secondary

Keep correction history, but present it as a restrained disclosure or expandable trust section unless a correction is materially important.

### F. The article ending may contain too many competing modules

The intended order is approximately:

```text
Continuous article
Pull quote
Key fact
What’s next
Key uncertainties
Sources
Quiet correction disclosure when needed
```

Avoid adding a strong unrelated-story promotion immediately after the evidence layer in the canonical Reader reference.

---

# 6. Protected product decisions

Do not reverse these decisions:

- Two primary views:
  - Mosaic View
  - Reader View
- No intermediate Topic Board
- Story cards open Reader View directly
- One expanded featured topic
- Four balanced featured stories
- Recommendation reason
- Editorial Folio system
- Numbered story sequence
- Key disagreement without voting
- Finite end-of-edition colophon
- Continuous Reader prose
- Publication folio plus functional metadata
- What’s next
- Key uncertainties
- Sources at the end
- No bottom navigation in Reader View
- Maximum two-column Mosaic layout on normal compact phones
- One-column fallback for narrow phones and large text
- No infinite feed
- No likes, reactions, comments, or agreement counts
- No duplicated action arrows or duplicate “Read story” buttons
- No text shrinking to preserve the composition
- No Pinterest masonry
- No black social-feed visual direction
- No multi-column article body
- Serious news receives restrained visual treatment
- Utility controls remain visually distinct from decoration
- Decorative blue strokes are not interactive state indicators

---

# 7. Canonical reference edition content

For the first implementation, freeze one reference edition.

Use the same topic and story roles shown in the V2.1 references.

## Featured topic

```text
AI & The Future of Work
```

## Topic framing

```text
How AI is reshaping our work lives
```

## Featured stories

```text
01 Technology
Microsoft builds new AI model for everyday use

02 Work
4-day work week: Trials show mixed results

03 Education
Students are using AI to learn—here’s how teachers feel

04 Explainer
Will AI replace your job?
```

## Supporting stories

```text
World
Ceasefire talks resume in Gaza

Culture
The return of Y2K style
```

## Reader reference story

Use the first Technology story as the canonical Reader implementation:

```text
Microsoft builds new AI model for everyday use
```

---

# 8. Real-content rule

The text in the generated V2.1 reference images may be illustrative.

Research the exact or closest real-world news event that each story role represents.

Requirements:

- Use reputable sources.
- Use real publication dates.
- Use real update dates.
- Do not invent a model name, statistic, quotation, claim, or source.
- Keep the canonical story role and topic relationship.
- Adjust the displayed headline minimally when necessary for factual accuracy.
- Preserve the design hierarchy even when the factual headline changes.
- Use at least two strong sources for consequential claims when possible.
- Include an official or primary source where relevant.
- Clearly distinguish official announcements from independent reporting.
- Write original MoodBoard summaries and article prose.
- Do not copy full news articles.
- Do not bypass paywalls or access restrictions.

If no responsible real story can support one exact illustrative title:

1. Select the closest verifiable story with the same editorial role.
2. Record the mapping in the research notes.
3. Keep the V2.1 composition and category role.
4. Do not retain a false headline merely to match the screenshot.

---

# 9. Real-image rule

For the canonical edition, source only the images required to complete the target composition.

Do not begin by collecting dozens of unrelated images.

Start with approximately seven core visual assets:

1. Featured-topic cover subject
2. Technology story image
3. Work story image
4. Education story image
5. Explainer story image
6. World supporting-story image
7. Culture supporting-story image

The Technology story image should also provide or relate to the Reader hero.

## Preferred sources

Prioritize:

- Wikimedia Commons
- Public-domain archives
- Government or public-institution image libraries
- Official press assets with explicit reuse terms
- Creative Commons assets that permit the required use
- Original abstract graphics created locally
- Original CSS/SVG editorial shapes

Do not:

- Download random publisher photography
- Use image-search results without verifying the original license
- Hotlink images
- Use watermarked assets
- Use assets with unclear authorship
- Assume an image is reusable because it appears online

## Record for every retained image

- Local asset ID
- Original page URL
- Direct file URL when relevant
- Creator
- License
- License URL
- Attribution text
- Retrieval date
- Whether the image was modified
- Crop and focal point
- Alt text
- Editorial role

Create or update:

```text
docs/V2_1_IMAGE_SOURCING_LOG.md
docs/ASSET_ATTRIBUTIONS.md
```

Store images locally and optimize them for web delivery.

---

# 10. Editorial presentation system

Do not rely on an algorithm to infer the complete art direction from category alone.

Use explicit presentation metadata with sensible fallback rules.

Create a typed model similar to:

```ts
export type MosaicVariant =
  | "technology-image-led"
  | "work-text-led"
  | "education-documentary"
  | "explainer-conceptual"
  | "world-documentary"
  | "culture-cutout";

export type ImageRole =
  | "topic-cover"
  | "story-card"
  | "reader-hero";

export type ImageTreatment =
  | "blue-clipping"
  | "lavender-document"
  | "green-notebook"
  | "conceptual-plate"
  | "documentary-neutral"
  | "culture-cutout";

export type StoryPresentation = {
  mosaicVariant: MosaicVariant;
  imageRole: ImageRole;
  imageTreatment: ImageTreatment;
  focalPoint: {
    x: number;
    y: number;
  };
  crop: "portrait" | "landscape" | "square" | "free";
  emphasis: "image" | "headline" | "balanced";
  showNumber: boolean;
  number?: string;
  altText: string;
  attributionId: string;
  optionalDecorations?: Array<
    "blue-stroke" |
    "grid-fragment" |
    "tape" |
    "paper-edge" |
    "dots" |
    "rule"
  >;
};
```

The canonical reference edition should use explicit presentation assignments.

After the canonical edition is approved, add a fallback resolver for future content.

The fallback resolver may consider:

- Category
- Story type
- Image orientation
- Headline length
- Content sensitivity
- Evidence type
- Whether a person, document, place, or abstract concept is central

But explicit editorial overrides must always be possible.

---

# 11. Reusable component architecture

Do not use one generic `StoryCard` to create all visual forms.

Shared logic is encouraged. Shared visual geometry is not mandatory.

## Mosaic components

Create or refactor toward a structure similar to:

```text
MosaicPage
├── UtilityHeader
├── CategoryNavigation
├── RecommendationReason
├── EditionFolioLine
├── FeaturedTopicCover
├── FeaturedStorySequence
│   ├── TechnologyClippingCard
│   ├── WorkCoverlineCard
│   ├── EducationDocumentaryCard
│   └── ExplainerConceptCard
├── KeyDisagreementSpread
├── SupportingStoryPair
│   ├── WorldDocumentaryStory
│   └── CultureCutoutStory
├── EditionColophon
└── BottomNavigation
```

The four featured story components should share:

- Story data
- Bookmark logic
- Link logic
- Accessibility behavior
- Image metadata
- Source metadata
- Read-state logic

But they should vary in:

- Image-to-text ratio
- Image position
- Crop
- Internal alignment
- Surface treatment
- Number placement
- Edge treatment
- Visual emphasis
- Category art direction

## Reader components

Create or refactor toward:

```text
ReaderPage
├── ReaderUtilityHeader
├── ReaderFolioLine
├── StoryOpening
├── ReaderHeroPlate
├── ArticleBody
├── PullQuote
├── KeyFact
├── EditorialEvidencePair
│   ├── WhatsNext
│   └── KeyUncertainties
├── SourceList
└── CorrectionDisclosure
```

Do not make every section a rounded card.

---

# 12. Incremental implementation strategy

Do not change everything at once.

Use the following gates.

---

# Stage 0 — Repository and implementation audit

Before changing UI:

1. Inspect the repository.
2. Identify:
   - Framework
   - Routes
   - State management
   - Content schema
   - Existing visual components
   - PWA setup
   - Service worker
   - Asset pipeline
   - Test setup
   - Sites configuration
3. Run the current app locally.
4. Inspect the published site.
5. Capture full-page screenshots at:
   - 390 × 844
   - 360 × 800
6. Capture:
   - Current Mosaic
   - Current Reader top
   - Current Reader full page
7. Compare them with:
   - `Mosaic View V2.1.png`
   - `Reader View V2.1.png`

Create:

```text
docs/V2_1_IMPLEMENTATION_GAP_ANALYSIS.md
```

The report must include a table:

```text
Region
Current implementation
V2.1 target
What already works
What is misaligned
Required action
Priority
```

Do not begin broad visual changes until this audit exists.

---

# Stage 1 — Create a protected reference route

Do not immediately replace the entire live application.

Create a protected internal route or feature flag, for example:

```text
/reference/v2-1
/reference/v2-1/story/:slug
```

or an equivalent development-only mechanism.

The route should use:

- Fixed canonical edition data
- Fixed canonical presentation assignments
- Fixed selected images
- Existing functional application infrastructure

Keep the current implementation accessible during development.

This allows direct comparison and prevents a half-complete migration from replacing working routes.

---

# Stage 2 — Research and freeze the canonical edition

Research only the canonical stories required for the V2.1 reference edition.

Do not expand the broader content library during this stage.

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

Requirements:

- Real sourced facts
- Real dates
- Original MoodBoard summaries
- Reader-ready content for Story 01
- Scan-level summaries for other stories
- Source-role metadata
- Key disagreement based on real credible disagreement
- Real image provenance
- Explicit presentation metadata

Freeze the reference content before implementing final visual layouts.

---

# Stage 3 — Establish visual tokens

Before building large components, extract a compact V2.1 token system from the references.

Create or update tokens for:

- Warm cream canvas
- Near-black text
- Dark secondary text
- Bright blue editorial accent
- Lavender work accent
- Green education accent
- Pale blue explainer accent
- Neutral World palette
- Coral/pink Culture palette
- Thin editorial rules
- Utility borders
- Paper surfaces
- Clipping edges
- Tape dimensions
- Grid fragment
- Blue stroke
- Display serif sizes
- Reader headline sizes
- Story headline sizes
- Body sizes
- Folio metadata
- Spacing scale
- Radius scale
- Shadow rules
- Image aspect ratios
- Safe-area spacing
- Maximum content width

Create:

```text
docs/V2_1_VISUAL_TOKENS.md
```

Do not use heavy shadows or equal rounded cards as the default editorial surface.

---

# Stage 4 — Implement only the Mosaic header and folio context

Build:

- Utility header
- Category row
- Recommendation reason
- Edition folio line

Acceptance criteria:

- Clear hierarchy
- Correct compact spacing
- Utility controls remain visually clean
- Category navigation remains accessible
- Folio line reads like publication metadata
- No decorative treatment around utility icons
- Close visual relationship to the upper portion of `Mosaic View V2.1.png`

Capture a screenshot at 390 × 844.

Do not proceed until the top region is stable.

---

# Stage 5 — Implement the Featured Topic Cover

Build only `FeaturedTopicCover`.

Required structure:

- Featured-topic label
- Large topic title
- Blue editorial stroke
- Framing headline
- Short supporting description
- Topic-cover image
- Blue paper field
- Grid fragment
- One narrow tape detail
- Limited dots or marks
- Clipping edge
- Minimal outer card framing

Acceptance criteria:

- It reads as a topic cover, not a large story card.
- The image represents the wider topic.
- The title and image have deliberate asymmetry.
- The image does not merely sit in a standard rounded rectangle.
- The opener visually leads into the story sequence.
- Text remains readable at 360px and 390px widths.
- Decorative elements are hidden from assistive technology.

Capture screenshots at:

- 390 × 844
- 360 × 800

Compare against the reference before proceeding.

---

# Stage 6 — Implement the four featured story variants one by one

Do not implement all four through one template.

## 6A — Story 01 Technology

Implement:

```text
TechnologyClippingCard
```

Target:

- Image-led
- Bright blue number and category
- Strong abstract or product image
- Clean text region
- Minimal clipping detail
- Clear bookmark
- Direct Reader route

Capture and compare.

## 6B — Story 02 Work

Implement:

```text
WorkCoverlineCard
```

Target:

- Text-led
- Lavender number and category
- Strong headline emphasis
- Calendar, document, research, workplace, or infrastructure image
- Structured paper treatment
- Different composition from Technology

Capture and compare.

## 6C — Story 03 Education

Implement:

```text
EducationDocumentaryCard
```

Target:

- Documentary image
- Green notebook or report edge
- Human-centered visual
- Calm treatment
- Different image-to-text balance

Capture and compare.

## 6D — Story 04 Explainer

Implement:

```text
ExplainerConceptCard
```

Target:

- Conceptual image
- Pale blue instructional plate
- Limited diagrammatic detail
- Clear explainer identity
- Different silhouette from the other three

Capture and compare.

## Featured sequence acceptance criteria

At 390px width:

- The four modules form a coherent two-by-two sequence when readable.
- The modules have equal editorial importance.
- They do not look like identical cards with different colors.
- Numbering is visible and meaningful.
- Story opening and bookmark actions are distinct.
- Thin rules and shared page surfaces connect the sequence.
- The composition resembles one authored folio page.

At narrow width or large text:

- Collapse to one column.
- Preserve semantic order 01, 02, 03, 04.
- Do not shrink text.
- Do not clip headlines.

---

# Stage 7 — Implement Key Disagreement

Build:

```text
KeyDisagreementSpread
```

Required:

- Neutral title
- Descriptor such as “Two credible interpretations”
- Two sourced positions
- Equal visual weight
- Neutral central divider or VS marker
- No voting
- No winner
- No reaction counts
- No popularity language

Acceptance criteria:

- It feels like an editorial comparison spread.
- It is not two unrelated cards.
- The viewpoints remain balanced when stacked.
- Evidence and sources are accessible.

---

# Stage 8 — Implement World and Culture supporting pair

## World

Use:

- Documentary image
- Neutral or monochrome treatment
- Thin rules
- Minimal decoration
- Content warning where appropriate

## Culture

Use:

- Expressive color plate
- Product, fashion, or cultural image
- One playful annotation maximum
- Strong but readable typography

Acceptance criteria:

- Both use the same interaction convention.
- Their visual tones differ appropriately.
- Serious reporting is not decorated like lifestyle content.
- They remain connected to the same page.

---

# Stage 9 — Implement Edition Colophon

Build:

```text
EditionColophon
```

Include:

- End-of-edition label
- Story count
- Updated time
- Refresh explanation
- Optional link to another category or Saved
- Small publication mark

Do not automatically continue into another feed.

For the canonical route, stop the editorial page here before bottom navigation.

Acceptance criteria:

- Clear sense of completion
- Reinforces the finite edition
- Does not look like another promotional card
- Visually related to the folio metadata at the top

---

# Stage 10 — Review complete Mosaic before touching Reader

Capture:

- 390 × 844 viewport screenshot
- 360 × 800 viewport screenshot
- Full-page Mosaic screenshot

Create:

```text
docs/V2_1_MOSAIC_PARITY_REVIEW.md
```

Review each region for:

- Structural order
- Proportions
- Type scale
- Line breaks
- Image-to-text balance
- Page rhythm
- Use of rules
- Surface shapes
- Asymmetry
- Density
- Whitespace
- Category art direction
- Finite-edition feeling
- Interaction clarity

The goal is not literal pixel duplication.

The goal is clear visual and compositional fidelity.

Do not proceed to general content expansion until the Mosaic passes this review.

---

# Stage 11 — Refine the Reader using the canonical Technology story

Do not rebuild the Reader from zero if the current route and article system work.

Refactor it section by section.

## 11A — Reader utility and folio

Implement or refine:

- Back
- Bookmark
- Share
- Overflow
- Publication folio line
- Functional story metadata

Requirements:

- Utility controls are quiet.
- Folio context is distinct from functional metadata.
- Back returns to exact Mosaic position.
- No bottom navigation.

## 11B — Story opening

Implement:

- Large serif headline
- Deliberate line breaks
- One blue editorial stroke
- Standfirst
- Reading time
- Updated time
- Source count
- Correction status when relevant

Requirements:

- No fixed-height clipping.
- Metadata wraps naturally.
- The headline remains dominant.

## 11C — Reader hero plate

Use the real Story 01 image.

Requirements:

- Direct visual continuity with the Mosaic Technology card
- Larger, richer crop
- Stable aspect ratio
- Caption
- Attribution
- Light paper backing
- One restrained tape or clipping edge
- No essential text over the image
- Meaningful alt text

## 11D — Article body

Preserve:

- Single-column continuous prose
- Comfortable line height
- Clear paragraph spacing
- Limited subheadings
- Optional drop cap when accessible

Do not create a card for each paragraph.

## 11E — Pull quote and Key fact

Allow no more than these two major editorial interruptions in the normal reference article.

Both must be:

- Sourced
- Factual
- Attributed
- Visually distinct
- Not overdesigned

## 11F — What’s next and Key uncertainties

Implement as a paired editorial evidence section.

Requirements:

- Clearly different roles
- Future developments separated from established facts
- Uncertainty separated from error
- Stack on narrow widths
- Do not dominate the entire article

## 11G — Sources

Replace any oversized source hero panel with calm full-width rows.

Every row must show:

- Publisher
- Source title or role
- Official versus independent status
- External indicator

The entire row is interactive.

## 11H — Correction disclosure

Keep correction history, but make it visually secondary unless the current story contains a material correction.

Use:

- Disclosure
- Accordion
- Quiet section
- Link to full correction method

Do not create another large hero-like block.

## Reader acceptance criteria

- Feels like the calm interior of the same folio.
- Resembles `Reader View V2.1.png`.
- Maintains continuous reading.
- Hero is story-specific.
- Source transparency is strong but balanced.
- No more than two major editorial interruptions.
- Sources remain clear and interactive.
- The ending does not become another feed.

---

# Stage 12 — Visual parity review

Capture:

- Reader top at 390 × 844
- Reader full page
- Reader at 360 × 800
- Reader at 430 × 932

Create:

```text
docs/V2_1_READER_PARITY_REVIEW.md
```

Review:

- Folio identity
- Headline scale
- Standfirst hierarchy
- Hero treatment
- Body line length
- Editorial interruption count
- Evidence hierarchy
- Source hierarchy
- Correction hierarchy
- Spacing
- Mobile readability

Do not proceed until the canonical Reader is stable.

---

# Stage 13 — Generalize the V2.1 component system

Only after the canonical edition visually works:

1. Extract shared primitives:
   - Editorial rule
   - Paper surface
   - Clipping edge
   - Category label
   - Story number
   - Image plate
   - Bookmark control
   - Folio metadata
   - Source row
2. Keep the distinct story variants.
3. Add presentation fallback rules.
4. Add explicit overrides in content data.
5. Test with:
   - Long headline
   - Short headline
   - Portrait image
   - Landscape image
   - Missing image
   - Sensitive story
   - Text-heavy explainer
   - Documentary story
6. Confirm new content does not collapse into a generic card feed.

Create:

```text
docs/V2_1_COMPONENT_SYSTEM.md
```

Document:

- Component purpose
- Appropriate content types
- Image requirements
- Text limits
- Responsive behavior
- Accessibility behavior
- Variants
- Fallback behavior
- Anti-patterns

---

# Stage 14 — Reconnect the wider content library

After the visual system is stable:

- Map existing researched stories into presentation variants.
- Do not show all stories in one edition.
- Create multiple finite editions or category views.
- Keep the root Mosaic curated and finite.
- Use Topics or categories for broader discovery.
- Preserve actual source and correction metadata.
- Keep offline behavior.
- Preserve bookmarks and Saved.
- Test old snapshot handling.
- Avoid fake relative freshness.

The current broader content work should be retained, but it must not control the canonical visual composition.

---

# Stage 15 — Responsive and accessibility validation

Test at minimum:

```text
320 × 568
360 × 800
375 × 812
390 × 844
412 × 915
430 × 932
768 × 1024
```

Validate:

- No horizontal page scrolling
- No text shrinking
- No headline clipping
- No control overlap
- Logical semantic order
- 200% browser zoom
- Keyboard navigation
- Visible focus
- Reduced motion
- Sufficient contrast
- Decorative elements hidden from assistive technology
- Touch targets approximately 44 × 44 CSS pixels
- Bookmarks do not trigger story navigation
- Back restores exact position
- Source links are clearly external
- Images have meaningful alt text
- Missing-image fallback preserves structure

---

# Stage 16 — Performance and PWA regression check

After visual work:

- Run type checking.
- Run unit tests.
- Run end-to-end tests.
- Run accessibility tests.
- Run the production build.
- Test the service worker.
- Test offline mode.
- Test installability.
- Confirm local images are cached appropriately.
- Confirm external publisher pages are not cached.
- Confirm no major layout shift.
- Confirm image dimensions are stable.
- Confirm the app-update prompt does not interrupt reading.

Do not sacrifice the working PWA foundation during the visual migration.

---

# Stage 17 — Git and deployment workflow

Work on a dedicated branch, for example:

```text
design/v2-1-visual-parity
```

Use clear commits:

```text
docs: audit current implementation against v2.1
content: add canonical v2.1 reference edition
assets: add licensed reference-edition imagery
style: add v2.1 editorial tokens
feat: implement v2.1 topic cover
feat: implement numbered editorial story variants
feat: implement disagreement and supporting pair
feat: implement edition colophon
feat: refine v2.1 reader composition
test: add visual and accessibility coverage
docs: document reusable v2.1 component system
```

Do not force push over other work.

Before deployment:

- Push the branch.
- Prepare a reviewable Sites version.
- Do not replace the current production deployment until the canonical Mosaic and Reader have been reviewed.
- Provide preview screenshots and route.
- Keep GitHub as the source of truth.
- Commit Sites configuration changes to the repository when safe.
- Never commit secrets.

---

# 18. Required deliverables

Create or update:

```text
docs/V2_1_IMPLEMENTATION_GAP_ANALYSIS.md
docs/V2_1_IMAGE_SOURCING_LOG.md
docs/V2_1_VISUAL_TOKENS.md
docs/V2_1_MOSAIC_PARITY_REVIEW.md
docs/V2_1_READER_PARITY_REVIEW.md
docs/V2_1_COMPONENT_SYSTEM.md
docs/V2_1_VISUAL_MIGRATION_NOTES.md
docs/ASSET_ATTRIBUTIONS.md
```

Create screenshots in a consistent folder, for example:

```text
artifacts/v2-1-parity/
  current/
  mosaic-stages/
  reader-stages/
  final/
```

Include:

- Current implementation screenshots
- Stage screenshots
- Final Mosaic screenshots
- Final Reader screenshots
- Narrow-width screenshots
- Full-page screenshots

---

# 19. Definition of done

This task is complete only when all of the following are true.

## Canonical content

- The featured topic and story roles match the V2.1 reference edition.
- Facts are real and sourced.
- Headlines are truthful.
- Reader Story 01 contains real original synthesis.
- Key disagreement is based on credible sourced positions.
- No full copyrighted article is copied.

## Images

- Seven core visual assets are sourced or originally created.
- Every retained external image has verified reuse rights.
- Images are stored locally.
- Attribution is complete.
- Story-card and Reader-hero continuity is intentional.
- Topic-cover imagery represents the wider topic.
- Images have focal-point and crop metadata.

## Mosaic

- It clearly resembles `Mosaic View V2.1.png`.
- It feels like one editorial folio.
- Featured opener is a topic cover.
- Four story modules are visibly different compositions.
- Numbering and folio metadata are meaningful.
- Key disagreement is balanced.
- World and Culture use appropriate art direction.
- The edition ends with a colophon.
- The canonical route does not continue into a generic long feed.

## Reader

- It clearly resembles `Reader View V2.1.png`.
- It is the calm interior of the same folio.
- Headline and hero have strong hierarchy.
- The hero is story-specific.
- Body remains continuous.
- Pull quote and Key fact are the main interruptions.
- What’s next and uncertainties are clear.
- Sources use calm full-width rows.
- Correction history is secondary.
- No unrelated feed immediately takes over the ending.

## Reusability

- Story data and presentation metadata are separated.
- Explicit editorial variants exist.
- Fallback rules exist.
- Future content can select a suitable variant.
- Missing images and long headlines are supported.
- Sensitive content can use restrained treatments.
- Components do not collapse into one generic card.

## Quality

- Responsive tests pass.
- Accessibility checks pass or remaining issues are documented.
- PWA and offline behavior remain functional.
- Production build passes.
- No secrets are committed.
- Git branch is pushed.
- A reviewable deployment exists.
- Production is not replaced without approval.

---

# 20. Final report format

At the end, report:

1. What was preserved from the current implementation
2. What was rebuilt
3. What was refined
4. Canonical story mapping and any headline changes
5. Sources used
6. Images used and license status
7. Components created
8. Presentation metadata created
9. Mosaic parity findings
10. Reader parity findings
11. Responsive findings
12. Accessibility findings
13. PWA regression results
14. Git branch and commits
15. Preview deployment status
16. Remaining visual differences
17. Exact items requiring approval

Do not claim visual parity, factual verification, image licensing, test success, or deployment success unless it was actually checked.

---

# 21. Execution principle

The main rule for this task is:

> First make one real, canonical edition look and behave like MoodBoard V2.1. Then generalize the system.

Do not optimize for content quantity before visual fidelity.

Do not let generic reusable cards replace the authored editorial composition.

Do not let decoration replace editorial structure.

Do not change the complete application at once.

Work region by region, capture screenshots, compare, correct, and only then proceed.
