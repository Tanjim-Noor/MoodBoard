# MoodBoard V2.1 PWA Prototype — Codex Master Build Prompt

## Role

Act as the lead product engineer, frontend engineer, content-research engineer, accessibility reviewer, and deployment engineer for the **currently open GitHub repository**.

Build a high-fidelity, mobile-first **Progressive Web App prototype** of:

> **MoodBoard V2.1 — Editorial Folio Two-View Edition**

Work inside the current repository. Do not create a different repository, duplicate the project, or move the existing design files elsewhere.

---

# 1. Primary objective

Complete the work in this order:

1. Inspect the repository and understand the existing product, design history, and V2.1 specification.
2. Research and compile a broad, reusable, dated prototype news library from trustworthy internet sources.
3. Source relevant images that can legally be retained and reused in the prototype.
4. Record complete source, licence, attribution, and retrieval metadata.
5. Freeze the researched material into a versioned local content snapshot in the repository.
6. Build the MoodBoard V2.1 Progressive Web App against that snapshot.
7. Test the prototype on realistic mobile widths, as an installable PWA, and in offline mode.
8. Commit and push the implementation to the current GitHub repository using a safe feature branch.
9. Prepare a reviewable Sites version connected to this repository.
10. Do **not** replace the live Sites deployment until I explicitly approve the reviewed version.

The output is a validation prototype, not a production news publisher or automated news aggregation service.

Prefer:

- Trustworthy static content
- Strong interaction fidelity
- Clear source transparency
- Reliable offline behaviour
- Easy future modification

over:

- A fragile live-news backend
- Unverified AI summaries
- Scraped full articles
- Complex infrastructure
- Premature authentication or accounts

---

# 2. Exact repository context

The repository root already contains these current files:

```text
.gitignore
04_MoodBoard_V1_to_V2.1_Design_History.md
05_MoodBoard_V2.1_Design_Specification.md
MoodBoard_Startup_Context_Brief_Updated.md
Mosaic View V2.1.png
Reader View V2.1.png
README.md
Spec_v1/
```

The GitHub repository shown is:

```text
tanjim-noor/MoodBoard-Prototype
```

Use the current checked-out repository and remote configuration rather than reconstructing the repository from this text.

Important filename clarification:

- The actual reading reference file in the repository is `Reader View V2.1.png`.
- Some written documentation may call it `Reading View V2.1.png`.
- Treat `Reader View V2.1.png` as the canonical physical file.
- Do not make an unnecessary duplicate merely to reconcile the naming difference.

`Spec_v1/` contains historical V1 material. Inspect it for context, but do not implement the old V1 architecture.

---

# 3. Repository safety and first actions

Before modifying files:

1. Run:

   ```bash
   git status
   git branch --show-current
   git remote -v
   find . -maxdepth 2 -type f | sort
   ```

2. Inspect:
   - Existing branches
   - Current remotes
   - Existing package files
   - Lockfiles
   - Existing source folders
   - README
   - All root-level design documents
   - Both V2.1 PNG reference images
   - Relevant historical files in `Spec_v1/`

3. Never use:
   - `git reset --hard`
   - Force push
   - Destructive cleanup
   - Silent deletion of user files
   - Silent overwrite of uncommitted work

4. If the worktree is clean, create:

   ```text
   prototype/moodboard-v2-1-pwa
   ```

5. If the worktree contains unrelated uncommitted changes:
   - Preserve them.
   - Prefer a safe worktree or branch strategy.
   - Do not silently stash, discard, or commit unrelated work.

6. Write the implementation plan before building:

   ```text
   docs/PROTOTYPE_IMPLEMENTATION_PLAN.md
   ```

7. Continue after writing the plan. Do not stop just to request approval unless:
   - A destructive action is unavoidable
   - Credentials are missing
   - Image or content licensing cannot be resolved
   - A repository conflict creates a real risk of data loss
   - Sites deployment requires an explicit user action

---

# 4. Required design and strategy references

Read these root-level files in full:

```text
04_MoodBoard_V1_to_V2.1_Design_History.md
05_MoodBoard_V2.1_Design_Specification.md
MoodBoard_Startup_Context_Brief_Updated.md
```

Visually inspect:

```text
Mosaic View V2.1.png
Reader View V2.1.png
```

Inspect `Spec_v1/` only for historical rationale and requirements that remain relevant, such as:

- Accessibility concerns
- Interaction ambiguity that must not be reintroduced
- Content resilience
- Source transparency
- Responsive behaviour
- Loading, offline, missing-image, and correction states

When references conflict, follow this priority:

1. `05_MoodBoard_V2.1_Design_Specification.md`
2. `04_MoodBoard_V1_to_V2.1_Design_History.md`
3. `Mosaic View V2.1.png`
4. `Reader View V2.1.png`
5. `MoodBoard_Startup_Context_Brief_Updated.md`
6. Historical material inside `Spec_v1/`

Do not revert the project to V1 or V2.

---

# 5. Protected V2.1 decisions

Preserve all of the following:

- Two primary views:
  - Mosaic View
  - Reader View
- Direct story access from Mosaic View
- No intermediate Topic Board
- Editorial Folio identity
- One expanded featured topic
- Numbered story sequence
- Four balanced featured stories
- Recommendation reason
- Key disagreement without voting
- Finite end-of-edition colophon
- Continuous reading prose
- Publication folio plus functional metadata
- Pull quote and key fact as limited editorial interruptions
- What’s next
- Key uncertainties
- Sources at the end as full-width rows
- No bottom navigation in Reader View
- Maximum two-column layout on standard phones
- One-column fallback for narrow phones and large text
- Category-sensitive art direction
- Clean separation between utility controls and decoration
- No text shrinking to preserve the composition
- No generic repeated card-feed appearance
- No Pinterest masonry
- No black social-feed presentation
- No endless feed
- No likes, comments, reaction counts, agreement counts, or social ranking
- No duplicated arrows or “Read story” buttons when the story module is already tappable
- No heavy scrapbook decoration in Reader View
- No multi-column article body
- No text over busy images
- Serious news must use restrained art direction

The implementation should translate the screenshots into a working responsive interface. Do not merely place the PNGs on screen.

---

# 6. Framework and technical architecture

Use the following stack unless the repository already contains a compatible, working equivalent that is clearly safer to preserve.

## Core stack

- React
- TypeScript with strict mode
- Vite
- React Router
- `vite-plugin-pwa`
- Workbox
- Zod for validating local content files

## Styling

Use hand-authored responsive CSS with:

- CSS custom properties
- CSS Modules or clearly scoped component styles
- CSS Grid and Flexbox
- Container queries where useful
- `clamp()` for bounded responsive typography
- Safe-area environment variables
- Logical CSS properties where practical
- Reduced-motion media queries
- High-contrast and forced-colour considerations

Do not use a generic visual component library for the primary interface.

Do not add Tailwind unless it is already central to the repository and retaining it is clearly less risky than replacing it.

## Focused supporting packages

Use only when useful:

- A lightweight accessible icon package such as Lucide
- `vite-plugin-pwa`
- `workbox-window`
- `zod`
- `sharp`
- `rss-parser` for optional research/discovery scripts
- `date-fns` if needed
- `vitest`
- React Testing Library
- Playwright
- `@axe-core/playwright`

Do not introduce:

- Redux
- A heavyweight state framework
- A CMS
- Authentication
- A production database
- A server-rendering framework
- A live personalisation algorithm
- A live generative-AI news pipeline

Use the existing package manager if a lockfile exists. Otherwise use npm.

## Architecture principle

Build a **static-first PWA**:

```text
Versioned researched content snapshot
                ↓
Validated TypeScript content model
                ↓
React presentation and interaction layer
                ↓
PWA service worker and offline cache
                ↓
Sites-hosted installable prototype
```

Keep the content layer isolated so a future CMS, API, or backend can replace the static snapshot without rewriting the interface.

---

# 7. News research and content-compilation phase

Complete this phase before final UI implementation.

## 7.1 Research purpose

Create a reusable prototype content library that demonstrates:

- Multiple categories
- Different editorial formats
- Different levels of seriousness
- Related-story grouping
- Source transparency
- Uncertainty and disagreement
- A range of image treatments
- Realistic short and long headlines
- Reader View content for multiple stories

This is a **dated editorial snapshot**, not a claim that the stories remain current forever.

## 7.2 Research date

At the start of research, record:

```text
research_started_at
research_completed_at
timezone
```

Use ISO 8601 timestamps.

Use the actual current date and do not fabricate recency labels.

After freezing the snapshot, the interface may display relative time based on the saved publication timestamps, but the app must also expose the absolute publication date in accessible or detailed metadata.

## 7.3 Content target

Compile approximately **30 to 40 verified stories** across at least these categories:

- Technology and AI
- Work and careers
- Education
- World
- Business and money
- Science
- Climate and environment
- Culture and design
- Health or wellbeing
- Malaysia or Southeast Asia where trustworthy current coverage is available

Create at least:

- 6 thematic topic clusters
- 4 to 6 stories per major cluster
- 1 featured cluster suitable for the Mosaic View
- 1 Key disagreement or evidence-comparison module
- 8 to 12 full Reader View-ready article records
- 20 or more scan-level supporting records

Use varied content types:

- Quick update
- Brief
- Explainer
- Developing story
- Context piece
- Comparison
- Trend analysis
- Conversation-worthy topic
- Deeper-learning article

Do not force weak stories into a cluster just to reach a numerical target.

## 7.4 Source quality rules

Prioritise:

1. Official announcements, public institutions, research papers, court or government documents
2. Reputable wire services
3. Established news organisations
4. Specialist outlets with clear editorial standards
5. High-quality local or regional reporting

For high-impact, political, conflict, health, science, or financial claims:

- Use at least two independent trustworthy sources when possible.
- Include an official or primary source when relevant.
- Record meaningful disagreement.
- Do not present uncertain claims as settled facts.
- Preserve publication and update dates.

For every story, retain source URLs and roles such as:

- Official announcement
- Primary document
- Independent reporting
- Analysis
- Research paper
- Local reporting
- Expert commentary

Do not use anonymous reposting sites, content farms, AI-generated news pages, scraped mirror sites, or social posts as the sole factual source.

## 7.5 Copyright and summarisation rules

Do not copy or store full copyrighted news articles.

Do not reproduce paywalled text.

Do not bypass access restrictions, robots controls, logins, or technical protections.

Store only:

- Original MoodBoard prototype headline
- Original standfirst
- Short original summary
- Original prototype article synthesis
- Limited factual notes
- Short attributed quotations only when necessary
- Source metadata
- Links to original reporting

All prototype prose must be newly written.

Keep quotations minimal, clearly attributed, and legally cautious.

The repository must not become a mirror of publisher content.

## 7.6 Research output structure

Create:

```text
content/
  snapshots/
    YYYY-MM-DD/
      stories.json
      topics.json
      editions.json
      sources.json
      research-log.md
      corrections.json
  current.json
```

`content/current.json` should identify the active snapshot, not duplicate all content.

Create a machine-readable schema in:

```text
src/content/schema.ts
```

Validate all content at build time with Zod.

## 7.7 Required story fields

Use a structure broadly equivalent to:

```ts
type Story = {
  id: string;
  slug: string;
  status: "published" | "developing" | "updated" | "corrected";
  contentType:
    | "quick-update"
    | "brief"
    | "explainer"
    | "developing-story"
    | "context"
    | "comparison"
    | "trend-analysis"
    | "conversation-topic"
    | "deep-dive";
  category: string;
  topicIds: string[];
  headline: string;
  standfirst: string;
  scanSummary: string;
  body: Array<{
    id: string;
    type: "paragraph" | "subheading";
    text: string;
  }>;
  pullQuote?: {
    text: string;
    attribution: string;
    sourceId: string;
  };
  keyFact?: {
    text: string;
    sourceIds: string[];
  };
  whatsNext: string[];
  uncertainties: string[];
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  recommendationReasons: string[];
  sourceIds: string[];
  imageId?: string;
  sensitiveContent?: {
    hasWarning: boolean;
    warningText?: string;
  };
  correctionNote?: string;
};
```

## 7.8 Required source fields

```ts
type NewsSource = {
  id: string;
  publisher: string;
  title: string;
  url: string;
  sourceRole:
    | "official"
    | "primary-document"
    | "independent-reporting"
    | "analysis"
    | "research"
    | "local-reporting"
    | "expert-commentary";
  publishedAt?: string;
  updatedAt?: string;
  accessedAt: string;
};
```

## 7.9 Topic and edition fields

Topics should include:

- ID
- Slug
- Title
- Framing headline
- Short description
- Category
- Story IDs
- Featured story IDs
- Key disagreement data
- Recommendation reason
- Hero image ID

Editions should include:

- Edition ID
- Edition number
- Section
- Date
- Featured topic ID
- Supporting story IDs
- Story count
- Updated time
- Colophon message

## 7.10 Research log

Create:

```text
content/snapshots/YYYY-MM-DD/research-log.md
```

Record:

- Search queries used
- Sources inspected
- Sources rejected and why
- Cross-checking performed
- Major uncertainties
- Sensitive-story handling decisions
- Image searches
- Licence verification
- Any unavailable or paywalled sources
- Content-generation assumptions
- Snapshot freeze date

The log should allow another engineer or researcher to audit how the prototype content was assembled.

---

# 8. Image sourcing and asset rules

## 8.1 Image goal

Source relevant visual assets for the researched stories while keeping the prototype legally reusable and auditable.

## 8.2 Preferred image sources

Prioritise:

- Wikimedia Commons
- Government and public-institution media libraries with explicit reuse terms
- Public-domain archives
- Creative Commons material with compatible licences
- Official press assets that explicitly permit editorial reuse
- Original abstract graphics created locally from non-infringing geometric shapes
- Original CSS/SVG collage elements created for MoodBoard

Use Openverse or similar discovery tools only as an index. Verify the licence on the original hosting page before downloading.

Do not assume that an image is reusable merely because it appears in image search.

Do not download random publisher photography.

Do not hotlink third-party images.

Do not use watermarked images.

Do not use assets with unclear authorship or licensing.

## 8.3 Licence compatibility

For every retained image, verify:

- Creator
- Original URL
- Licence name
- Licence URL
- Attribution requirement
- Modification permission
- Commercial-use permission or restriction
- Retrieval date

If the licence is unclear, reject the image.

For this prototype, prefer:

- Public domain
- CC0
- CC BY
- CC BY-SA when its requirements can be respected

Avoid licences that prohibit derivatives when the design requires cropping, cut-outs, overlays, colour changes, or background removal.

Avoid non-commercial-only assets unless the repository is explicitly restricted to non-commercial use and the limitation is prominently documented. Prefer not to use them.

## 8.4 Image metadata

Create:

```text
public/assets/news/images.json
docs/ASSET_ATTRIBUTIONS.md
```

Each image record must include:

```ts
type ImageAsset = {
  id: string;
  localPath: string;
  originalUrl: string;
  creator: string;
  creatorUrl?: string;
  licence: string;
  licenceUrl: string;
  attributionText: string;
  accessedAt: string;
  modified: boolean;
  modifications?: string[];
  altText: string;
  dominantCategory: string;
};
```

## 8.5 Local processing

Store the verified source asset and generate web-ready derivatives.

Suggested structure:

```text
public/assets/news/
  originals/
  web/
  thumbnails/
  images.json
```

Use `sharp` to:

- Correct orientation
- Resize responsibly
- Create AVIF and WebP
- Keep an appropriate fallback
- Generate stable dimensions
- Remove unnecessary metadata
- Preserve attribution separately
- Avoid upscaling low-quality images

Do not commit huge unoptimised assets when a smaller version is sufficient.

## 8.6 MoodBoard-original visual elements

Create original local SVG or CSS assets for:

- Blue editorial stroke
- Grid-paper details
- Dots
- Tape strips
- Rules
- Publication marks
- Abstract technology plates
- Neutral placeholders
- Missing-image category plates

These must be original, simple, and non-infringing.

Do not imitate a specific publication, illustrator, designer, or app.

---

# 9. Prototype content strategy

## 9.1 Static snapshot by default

The application must run from the frozen local snapshot.

It should not require internet access merely to display the researched stories.

The prototype must remain usable after:

- The original article changes
- A source is moved
- The device goes offline
- A publisher blocks a request
- An external image disappears

External source links may require connectivity, but the local MoodBoard synthesis should remain available.

## 9.2 Optional future refresh script

Create a clearly separated research utility, not a production crawler:

```text
scripts/research-news/
```

It may include:

- RSS discovery adapters
- Source metadata helpers
- Schema-validation commands
- Image-attribution helpers
- Snapshot-generation utilities

Requirements:

- It must not run automatically during normal app startup.
- It must not scrape full articles.
- It must respect source terms and technical restrictions.
- It must require an explicit command.
- It must output a review queue rather than silently publishing.
- Human review must remain required before a new snapshot becomes active.

Document usage in:

```text
docs/CONTENT_REFRESH_WORKFLOW.md
```

## 9.3 No fake freshness

Do not keep old snapshot stories labelled “2h ago” forever.

Relative recency must be calculated from saved timestamps.

When the snapshot is old, show an appropriate absolute date or archived-edition indication.

---

# 10. App routes and screens

Implement at least:

```text
/
  Mosaic View

/story/:slug
  Reader View

/topics
  Topic discovery and followed-topic prototype

/saved
  Saved stories

/profile
  Minimal preferences and prototype settings

/about-sources
  Editorial and source-transparency explanation

/offline
  Offline fallback
```

The primary validated journey is:

```text
Mosaic View
    ↓ tap story
Reader View
    ↓ back
Return to exact Mosaic position
```

The Mosaic and Reader views require the highest fidelity.

Topics, Saved, and Profile may be simpler but must be functional and visually coherent.

---

# 11. Mosaic View implementation

Implement the V2.1 Mosaic as one authored editorial page.

## Required sections

1. Compact application header
2. Category navigation
3. Recommendation reason
4. Folio line
5. Featured-topic opener
6. Numbered story modules 01–04
7. Key disagreement
8. World supporting module
9. Culture supporting module
10. End-of-edition colophon
11. Bottom navigation

## Header

Include:

- MoodBoard wordmark
- Small original brand mark
- Notification control
- Profile control

Keep it clean and utility-focused.

Do not recreate a fake mobile operating-system status bar as app content.

Respect safe-area insets.

## Category navigation

Include:

- For You
- Tech
- World
- Culture
- Business

Requirements:

- Selected state is obvious without relying only on colour.
- Horizontal scroll on narrow screens.
- Keyboard operable.
- Correct ARIA semantics.
- Preserve selection when returning from Reader View.

## Recommendation reason

Use story or topic data, for example:

```text
Because you follow AI
Important for students
Trending in Malaysia
Outside your usual topics
Important today
```

Provide a secondary accessible menu for:

- Why this?
- Less like this
- Hide topic
- Adjust interests

These controls may be prototype-only and stored locally.

## Folio system

Render data-driven folio metadata, such as:

```text
FOR YOU / EDITION 021 / 4 STORIES
```

Use the actual snapshot date and edition data.

## Featured-topic opener

Recreate the structural intent of `Mosaic View V2.1.png`:

- Large serif title
- One blue editorial stroke
- Framing headline
- Short description
- Hero cut-out or licensed portrait treatment
- Blue paper field
- Grid-paper fragment
- Limited tape and dots
- Minimal outer card framing
- Shared page plane connecting opener and story sequence

The opener is primarily informational, not a giant tap target.

## Numbered stories

Render four featured story modules with equal editorial importance but distinct internal compositions:

1. Image-led technology clipping
2. Text-led work or research coverline
3. Documentary education note
4. Conceptual explainer plate

Every module must contain:

- Number
- Category
- Headline
- Recency or date
- Bookmark
- Image or stable image fallback

Interactions:

- Main module opens Reader View.
- Bookmark saves only that story.
- Bookmark activation must not open the story.
- No duplicate “Read story” CTA.
- No duplicate action arrow.

## Key disagreement

Render:

- Neutral title
- “Two credible interpretations” or an equivalent accurate descriptor
- Two positions with equal visual respect
- Supporting evidence or interpretation
- Neutral divider or VS marker
- No voting
- No agreement count
- No winner

Use real sourced disagreement from the content snapshot.

## World and Culture modules

World:

- Restrained, documentary, neutral
- No playful collage treatment for violence, death, war, or disaster
- Content warning if necessary

Culture:

- More expressive colour
- One playful annotation maximum
- Still readable and consistent

## Colophon

Include:

- End-of-edition label
- Story count
- Update time
- Refresh explanation
- Optional link to another category or Saved stories

Do not automatically load an infinite continuation.

## Bottom navigation

Include:

- Home
- Topics
- Saved
- Profile

Use icons plus labels.

Keep navigation on a clean utility surface without collage decoration.

---

# 12. Reader View implementation

Use `Reader View V2.1.png` as the canonical visual reference.

## Required structure

1. Top utility navigation
2. Publication folio
3. Functional story metadata
4. Headline
5. Standfirst
6. Trust metadata
7. Hero image plate and attribution
8. Continuous article body
9. Pull quote
10. Key fact
11. What’s next
12. Key uncertainties
13. Source list

## Top navigation

Include:

- Back
- Bookmark
- Share
- Overflow

Requirements:

- Back restores exact Mosaic scroll position.
- Bookmark state is persistent.
- Share uses Web Share API where available.
- Provide copy-link fallback.
- Overflow may include:
  - Text size
  - Hide story
  - Report an issue
  - View correction history
  - View source methodology

Do not show bottom navigation.

## Publication folio

Render the current edition and category from data:

```text
MOODBOARD / EDITION 021 / TECHNOLOGY
```

Keep it distinct from functional metadata.

## Functional metadata

Show:

- Category
- Parent topic
- Published or relative recency
- Absolute publication date in details or accessible text

## Headline and standfirst

- Headline uses large editorial serif.
- Allow natural wrapping.
- No fixed-height clipping.
- One decorative blue stroke only.
- Standfirst uses readable sans-serif.
- Do not place essential text over imagery.

## Trust metadata

Show:

- Reading time
- Updated time
- “MoodBoard synthesis based on N sources”
- Correction status when present

The source-count control should jump to the source section.

## Hero image plate

Include:

- Stable responsive aspect ratio
- Local optimised image
- Caption
- Creator or source attribution
- One light editorial clipping or tape detail
- Meaningful alt text
- Missing-image fallback

## Article body

Use:

- Single column
- Comfortable body size
- Comfortable line height
- Clear paragraphs
- Approximate compact-phone line length of 35–45 characters where practical
- Serif drop cap only when it does not harm accessibility
- Limited subheadings for longer pieces

Do not turn every paragraph into a card.

## Editorial interruptions

Allow no more than two major interruptions in a normal article:

- Pull quote
- Key fact

Both must be factual, attributed, and linked to source IDs.

## What’s next

Separate likely future developments from established facts.

## Key uncertainties

Clearly communicate:

- Open questions
- Conflicting evidence
- Limits of available information
- Regulatory or implementation uncertainty

Do not use uncertainty merely as decorative content.

## Sources

Render sources as full-width vertical rows.

Each row shows:

- Publisher
- Source title or role
- Official versus independent status
- External-link indicator

Interactions:

- Entire row opens the external source.
- Preserve MoodBoard scroll position.
- Do not remove the local article if the source fails.
- Show a useful unavailable-source message.

---

# 13. Bookmarks, preferences, and local state

Use a small, typed local persistence layer.

Store:

- Saved story IDs
- Read story IDs
- Selected category
- Followed topics
- Hidden stories
- Prototype recommendation choices
- Preferred text size
- Last Mosaic scroll position
- Last opened story location
- Dismissed install prompt state where appropriate

Use localStorage or IndexedDB depending on the data.

Do not add user accounts.

Provide:

- Immediate save feedback
- Undo after save or unsave
- Visible saved state beyond colour alone
- Empty Saved screen
- Clear reset-prototype-data control in Profile

---

# 14. PWA requirements

Implement a proper installable PWA.

## Manifest

Include:

- `name`
- `short_name`
- `description`
- `start_url`
- `scope`
- `display: standalone`
- `theme_color`
- `background_color`
- Appropriate icons
- Maskable icon
- Apple touch icon
- Screenshots if supported and useful
- Portrait orientation preference where appropriate

Create original MoodBoard icons. Do not crop an unrelated screenshot into an icon.

## Service worker

Cache:

- App shell
- Fonts used by the app
- CSS and JavaScript bundles
- Current content snapshot
- Local image derivatives required by the active edition
- Offline route

Do not cache external publisher pages.

Use a deliberate update strategy:

- Detect a new app version.
- Notify the user that an updated version is available.
- Allow refresh.
- Do not unexpectedly reload while the user is reading.

## Offline experience

When offline:

- Mosaic current snapshot remains available.
- Previously loaded Reader stories remain available.
- Saved stories remain available.
- Source rows indicate that external connectivity is required.
- Offline state is visible but not disruptive.
- Missing assets use stable fallbacks.

## Install experience

Provide a restrained install affordance only when supported.

Do not aggressively prompt repeatedly.

Include manual installation guidance for:

- iOS Safari
- Android Chrome

Test standalone mode and safe areas.

---

# 15. Responsive implementation

Test at minimum:

- 320 × 568
- 360 × 800
- 375 × 812
- 390 × 844
- 412 × 915
- 430 × 932
- 768 × 1024

## Standard compact phone

Mosaic:

- Maximum two columns
- Balanced story modules
- Two-column Key disagreement only when readable
- Supporting modules may sit side by side

Reader:

- Single-column article
- Full-width hero
- Sources always vertical

## Narrow or large-text mode

Mosaic:

- One-column stories
- Stacked topic opener
- Stacked disagreement
- Stacked World and Culture modules
- Wrapped folio
- Reduced decorative overlap

Reader:

- Headline grows vertically
- Trust metadata wraps
- Pull quote becomes full width
- Key fact follows it
- What’s next and Key uncertainties stack
- Source roles wrap

Never:

- Cause horizontal page scrolling
- Shrink text to preserve layout
- Clip headlines
- Hide source or uncertainty information
- Overlap utility controls
- Reorder semantic content merely for visual effect

---

# 16. Accessibility requirements

Aim for WCAG 2.2 AA.

## Semantic order

Follow the exact semantic order described in `05_MoodBoard_V2.1_Design_Specification.md`.

Use real:

- `header`
- `nav`
- `main`
- `article`
- `section`
- Ordered headings
- Buttons
- Links
- Lists

Do not implement interactions as non-semantic clickable `div` elements.

## Touch targets

Use at least approximately 44 × 44 CSS pixels for important controls.

## Focus

- Visible focus indicator
- Logical focus order
- No focus traps
- Return focus sensibly after menus and dialogs
- Preserve focus context after route transitions

## Decorative elements

Hide from assistive technology:

- Tape
- Torn edges
- Grid texture
- Blue editorial stroke
- Dots and scribbles
- Decorative arrows
- Redundant publication marks

## Accessible names

Use specific labels such as:

```text
Open Microsoft builds new AI model for everyday use
Save Microsoft builds new AI model for everyday use
Open source: Reuters, independent reporting
Open Key disagreement comparison
```

## Colour and contrast

- Do not communicate category or state by colour alone.
- Test final colours.
- Ensure paper grain does not reduce text contrast.
- Ensure metadata remains readable.
- Provide forced-colour resilience.

## Motion

Respect:

```css
@media (prefers-reduced-motion: reduce)
```

Avoid:

- Decorative autoplay
- Motion behind text
- Unexpected rearrangement
- Scroll-jacking

## Dynamic text

Test browser text zoom to at least 200%.

Do not prevent zoom.

---

# 17. Required system and edge states

Implement visually coherent prototype states for:

- Initial loading
- Image loading
- Empty personalised edition
- Offline mode
- Missing image
- Save success
- Save undo
- No saved stories
- Failed source
- Corrected story
- Updated since read
- Content warning
- Old archived snapshot
- No search or category results
- PWA update available

Use the V2.1 surface and typography systems.

Do not invent engagement mechanics to fill empty states.

---

# 18. Performance requirements

Target a strong mobile experience.

Requirements:

- Responsive image sizes
- Lazy loading below the fold
- Stable image dimensions
- No major layout shifts
- Route-level code splitting where useful
- Local font strategy or carefully selected system/web fonts
- No unnecessary tracking
- No autoplay media
- No large unused dependencies

Run a production build and inspect bundle size.

Aim for strong Lighthouse results, but do not game scores by removing required content.

---

# 19. Privacy and security

For the prototype:

- No analytics by default
- No advertising trackers
- No user accounts
- No secret keys in the repository
- No external API key required at runtime
- No unsafe HTML injection
- Sanitize or avoid raw HTML content
- Validate all local content
- Use safe external-link attributes
- Document any third-party network request

Create:

```text
docs/PRIVACY_AND_DATA_NOTES.md
```

Explain what is stored locally on the device.

---

# 20. Testing requirements

## Unit and component tests

Test:

- Content-schema validation
- Relative and absolute dates
- Bookmark persistence
- Category selection
- Recommendation reason menu
- Source-role rendering
- Corrected-story state
- Missing-image fallback
- Archived-snapshot state

## End-to-end tests

Using Playwright, test:

1. Open Mosaic View.
2. Select a category.
3. Open a featured story.
4. Confirm Reader View renders.
5. Save the story.
6. Share or copy link.
7. Jump to sources.
8. Open source link safely.
9. Return to Mosaic View.
10. Confirm exact scroll position restoration.
11. Open Saved.
12. Confirm saved story appears.
13. Reload and confirm persistence.
14. Simulate offline mode.
15. Confirm current edition and saved story remain readable.
16. Confirm external sources display connectivity guidance.
17. Test PWA update notification where feasible.

## Accessibility tests

- Run automated axe tests on all routes.
- Test keyboard navigation.
- Test focus indicators.
- Test 200% zoom.
- Test reduced motion.
- Test narrow-width one-column reflow.
- Document remaining manual accessibility checks.

## Visual tests

Take mobile screenshots at:

- 360 × 800
- 390 × 844
- 430 × 932

Compare against:

- `Mosaic View V2.1.png`
- `Reader View V2.1.png`

Do not chase pixel identity at the expense of responsiveness or readable text.

Create:

```text
docs/PROTOTYPE_VALIDATION_REPORT.md
```

Include:

- Tests run
- Results
- Known deviations from references
- Accessibility findings
- Performance findings
- Remaining limitations
- Content and image-licensing caveats

---

# 21. Documentation deliverables

Update or create:

```text
README.md
docs/PROTOTYPE_IMPLEMENTATION_PLAN.md
docs/CONTENT_REFRESH_WORKFLOW.md
docs/EDITORIAL_AND_SOURCE_POLICY.md
docs/ASSET_ATTRIBUTIONS.md
docs/PRIVACY_AND_DATA_NOTES.md
docs/ACCESSIBILITY_NOTES.md
docs/PROTOTYPE_VALIDATION_REPORT.md
```

The README must explain:

- What MoodBoard is
- Prototype scope
- Framework and architecture
- Repository structure
- Local setup
- Development commands
- Test commands
- Production build
- PWA installation
- Content snapshot model
- Content refresh process
- Image-attribution process
- Sites deployment workflow
- Known limitations

Add useful package scripts such as:

```json
{
  "dev": "...",
  "build": "...",
  "preview": "...",
  "test": "...",
  "test:unit": "...",
  "test:e2e": "...",
  "test:a11y": "...",
  "validate:content": "...",
  "research:news": "...",
  "images:process": "..."
}
```

Use actual commands appropriate to the final implementation.

---

# 22. Git and GitHub workflow

GitHub remains the source of truth.

## Branch and commits

Work on:

```text
prototype/moodboard-v2-1-pwa
```

Use clear, intentional commits, for example:

```text
chore: scaffold React Vite PWA
content: add audited prototype news snapshot
assets: add licensed and attributed news imagery
feat: implement editorial folio mosaic
feat: implement reader and source transparency
feat: add bookmarks and offline persistence
test: add mobile accessibility and PWA coverage
docs: add prototype and content workflow documentation
```

Before pushing:

- Run formatting
- Run type checking
- Run unit tests
- Run end-to-end tests
- Run the production build
- Validate content
- Confirm no secrets
- Confirm all retained images have attribution metadata

Push the feature branch to the current GitHub remote.

If GitHub tooling is available, open a draft pull request with:

- Scope summary
- Screenshots
- Test results
- Accessibility notes
- Content-sourcing notes
- Image-licensing notes
- Sites preview status
- Known limitations

Do not force-push over other users' work.

---

# 23. Sites deployment workflow

After the GitHub branch is pushed and the build passes:

1. Keep GitHub as the source of truth.
2. Use the existing repository as the Sites source project.
3. Make any Sites compatibility changes in the repository, not only in a hosted copy.
4. If Sites creates or updates `.openai/hosting.json`, commit it unless it contains secrets.
5. Configure secrets or environment values through hosting settings, never in Git.
6. Save a reviewable Sites version.
7. Confirm:
   - All app routes work on direct navigation
   - PWA manifest is served correctly
   - Service worker is active
   - Icons load
   - Mobile safe areas work
   - Offline shell works
   - External source links work
8. Provide the preview/review result.
9. Do **not** replace or publish the final production deployment until I explicitly approve it.

If Sites does not support a required behaviour, document the limitation and keep the repository deployable on a conventional static host as a fallback.

---

# 24. Definition of done

The task is complete only when:

## Research and content

- 30–40 credible stories are compiled or a justified lower number is documented.
- Multiple categories and content types are represented.
- At least 8 Reader-ready records exist.
- Every factual record has source metadata.
- Sensitive claims are cross-checked.
- The snapshot is dated and immutable.
- No full copyrighted article is stored.
- Research decisions are logged.

## Images

- Every retained third-party image has verified reuse rights.
- Every image has attribution metadata.
- Images are stored locally rather than hotlinked.
- Optimised derivatives exist.
- Missing-image fallbacks exist.
- No random search-result image is used without licence verification.

## Application

- Mosaic View closely follows the V2.1 Editorial Folio system.
- Reader View closely follows the V2.1 reference.
- All featured stories open.
- Bookmarks work and persist.
- Saved screen works.
- Category selection works.
- Back navigation restores position.
- Source links are clear.
- Corrections and uncertainties are supported.
- No infinite feed is introduced.

## PWA

- Installable manifest is valid.
- Service worker works.
- Current edition works offline.
- Saved stories remain available offline.
- Update behaviour is controlled.
- Standalone display works on a phone-sized viewport.

## Quality

- Type checking passes.
- Production build passes.
- Tests pass.
- Automated accessibility checks pass or remaining issues are documented.
- Key mobile widths are reviewed.
- No secrets are committed.
- Attribution documentation is complete.
- README is complete.
- GitHub branch is pushed.
- A reviewable Sites version is prepared without unapproved production replacement.

---

# 25. Final response format

At completion, report:

1. Framework and architecture implemented
2. Files and routes created
3. Number of topics, stories, sources, and image assets
4. Research snapshot date
5. Source-verification approach
6. Image-licensing approach
7. PWA and offline behaviour
8. Test results
9. Accessibility results
10. Git branch and commit summary
11. GitHub pull-request status
12. Sites saved-version or preview status
13. Known limitations
14. Exact items requiring my approval

Be precise. Do not claim that a source, image licence, test, deployment, or interaction was verified unless it was actually verified.
