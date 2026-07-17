# MoodBoard V2.1 Design Specification

## Document purpose

This document describes the current **MoodBoard V2.1 — Editorial Folio Two-View Edition** shown in:

- `Mosaic View V2.1.png`
- `Reading View V2.1.png`

It is the formal design reference for future iteration, prototyping, implementation, usability testing, and accessibility work.

The specification records:

- Product structure
- Editorial Folio visual identity
- Information hierarchy
- Components and interaction intent
- Responsive behaviour
- Accessibility expectations
- Content resilience
- Preservation rules

V2.1 should be treated as an evolution of the strongest V2 product decisions, not as a new product architecture.

---

## Reference images

### Mosaic View V2.1

![Mosaic View V2.1](<Mosaic View V2.1.png>)

### Reading View V2.1

![Reading View V2.1](<Reading View V2.1.png>)

---

# 1. Product model

MoodBoard V2.1 uses two primary content views.

## 1.1 Mosaic View

Purpose:

> Help the user discover a curated personal edition, understand the framing of a featured topic, and choose an individual story directly.

The Mosaic View contains:

- Compact application header
- Personalised category navigation
- Recommendation context
- Folio and edition metadata
- One expanded featured topic
- Four directly accessible stories
- A Key disagreement comparison
- Additional World and Culture stories
- An end-of-edition colophon
- Global bottom navigation

The Mosaic View combines discovery and topic exploration. It does not open an intermediate Topic Board.

## 1.2 Reading View

Purpose:

> Help the user understand a selected story through a focused editorial reading experience and verify it through transparent sources.

The Reading View contains:

- Reading utility controls
- Publication folio context
- Story category, topic, and recency
- Headline and standfirst
- Reading and trust metadata
- Hero image plate
- Continuous article prose
- Pull quote and key fact insert
- What’s next
- Key uncertainties
- Interactive sources at the end

## 1.3 Information-depth model

The three information depths remain inside two views.

| Depth | V2.1 expression |
|---|---|
| Scanning | Mosaic topic opener, numbered story modules, supporting topics |
| Brief understanding | Topic framing, story headline, standfirst, trust summary |
| Deeper learning | Continuous article, evidence inserts, uncertainty, next steps, sources |

---

# 2. Core design principles

## 2.1 Editorial Folio

The interface should feel like a personalised contemporary publication rather than a standard feed with decorative collage elements.

The folio idea is communicated through:

- Edition number
- Date
- Story count
- Section context
- Story numbering
- Thin editorial rules
- Publication marks
- End-of-edition colophon

## 2.2 Magazine discipline

Magazine principles contribute:

- Strong hierarchy
- Deliberate pacing
- Typographic contrast
- Controlled variation
- Clear distinction between opener, headline, standfirst, body, evidence, and sources
- A finite edition rather than an endless feed

## 2.3 Moodboard composition

Moodboard identity is expressed through:

- Connected thematic grouping
- Curated image relationships
- Cut-out portrait treatment
- Paper surfaces
- Clipping edges
- Selective tape
- Grid-paper details
- Controlled asymmetry
- Category-responsive colour and imagery

Moodboard expression should communicate connection and atmosphere. It must not become uncontrolled decoration.

## 2.4 Readability over fixed composition

The design must never shrink text to preserve the editorial layout.

When width or text size changes:

- Grids collapse
- Modules grow vertically
- Images stack above or beside text
- Decorative overlaps reduce
- Folio metadata wraps
- Touch targets remain usable

## 2.5 Calm consumption

MoodBoard avoids:

- Infinite-feed pressure
- Popularity counts
- Reaction metrics
- Autoplay
- Aggressive urgency
- Prominent comments
- Social-ranking mechanics

The end-of-edition colophon communicates closure.

## 2.6 Trust before novelty

Visual expression must not hide:

- Source provenance
- Update status
- Uncertainty
- Official versus independent reporting
- External-link behaviour
- Corrections or later changes

---

# 3. Global visual system

## 3.1 Primary canvas

The primary background is:

- Warm off-white or cream
- Very subtle paper grain
- Low contrast
- Consistent across both views

The background should create publication warmth without reducing text clarity.

## 3.2 Surface system

V2.1 uses four surface families.

### Surface A — Clean editorial paper

Used for:

- Text-heavy story areas
- Reading body
- Serious content
- General page structure

Characteristics:

- Warm cream
- Thin rules
- Minimal or no shadow
- Mostly straight edges

### Surface B — Clipping paper

Used for:

- Featured-topic imagery
- Selected story images
- Editorial inserts

Characteristics:

- One softly irregular or torn edge
- Small visual offset
- Occasional narrow tape strip
- No heavy distressing

### Surface C — Category plate

Used for:

- Technology, Work, Education, Explainer, and Culture distinctions

Characteristics:

- Light category tint
- Strong image crop
- Category label integrated into the composition
- Limited annotation

### Surface D — Utility surface

Used for:

- Navigation
- Bookmarks
- Source rows
- Buttons and settings

Characteristics:

- Stable geometry
- Quiet background
- Clear hit area
- No collage treatment

Utility surfaces must always be distinguishable from editorial decoration.

## 3.3 Typography

V2.1 uses two core type families.

### Editorial serif

Used for:

- Featured-topic display title
- Topic framing
- Story headlines
- Reading headline
- Pull quote
- Drop cap
- Major colophon title

Intent:

- Create authority and recognisable editorial personality
- Establish strong visual rhythm
- Separate editorial content from interface controls

### Clean sans-serif

Used for:

- Navigation
- Category labels
- Folio metadata
- Recommendation reason
- Timestamps
- Standfirst
- Body copy
- Source roles
- Utility actions

Intent:

- Support mobile legibility
- Keep operational information clear
- Prevent the design from becoming typographically theatrical

### Required hierarchy

At minimum, production typography must distinguish:

1. Product wordmark
2. Featured-topic display title
3. Reading headline
4. Topic framing headline
5. Story headline
6. Pull quote
7. Standfirst
8. Body copy
9. Section label
10. Folio metadata
11. Timestamp and utility metadata

Typography must not rely on colour alone to communicate hierarchy.

## 3.4 Blue editorial stroke

The bright blue stroke is a signature brand element.

Rules:

- One major stroke per primary composition
- Slight hand-drawn irregularity
- Consistent thickness range
- Used beneath a meaningful phrase or title line
- Never used as an interactive state indicator
- Hidden from assistive technology

## 3.5 Colour system

Primary editorial accent:

- Bright medium blue

Used for:

- Signature stroke
- Technology category
- Recommendation icon
- Selected editorial labels
- Numbering and small editorial marks

Supporting category accents:

| Category | Accent | Typical role |
|---|---|---|
| Technology | Bright blue | Clean abstract imagery and crisp plates |
| Work | Muted lavender | Research, structure, documents |
| Education | Calm green | Human-centred documentary material |
| Explainer | Pale blue | Conceptual and instructional imagery |
| World | Neutral blue-grey | Restrained documentary treatment |
| Culture | Coral, pink, orange | Expressive cut-outs and colour plates |
| Uncertainty | Warm neutral or green-yellow | Questions and unresolved evidence |

Primary text is near-black. Secondary text uses dark grey. Important metadata must not use low-contrast pale grey.

## 3.6 Image treatment

### Topic opener

- Monochrome or restrained portrait cut-out
- Bright blue paper field
- Grid-paper fragment
- One narrow tape detail
- Limited dotted or drawn accents

### Technology

- Clean abstract blue imagery
- Crisp crops
- Minimal visual noise

### Work

- Calendar, research, document, or system imagery
- Lavender annotation
- Structured paper surface

### Education

- Documentary classroom imagery
- Calm green clipping edge
- Notebook or report character

### Explainer

- Symbolic imagery such as human and robot hands
- Pale blue instructional plate
- Limited diagrammatic detail

### World

- Documentary photography
- Neutral or monochrome treatment
- Thin rules
- No playful tape or stickers

### Culture

- Expressive product or fashion cut-outs
- Coral or pink plate
- One playful annotation maximum

## 3.7 Iconography

Icons use a minimal outline style.

Core actions:

- Back
- Notification
- Profile
- Bookmark
- Share
- Overflow
- Bottom navigation
- External source

Rules:

- Minimum platform touch target
- Selected bookmark differs by shape or fill, not colour alone
- Decorative arrows must not resemble action arrows
- Utility icons remain on clean surfaces

---

# 4. Folio system

The folio system is a core V2.1 identity device.

## 4.1 Required information

Depending on context, it may contain:

- Section name
- Edition number
- Date
- Story count
- Category
- Publication mark
- Update time

## 4.2 Mosaic folio

Example shown:

`FOR YOU / EDITION 021 / 4 STORIES`

The date appears on the opposite side.

Intent:

- Frame the topic as part of a curated issue
- Establish finite scope
- Connect the opener to the story sequence

## 4.3 Reading folio

Example shown:

`MOODBOARD / EDITION 021 / TECHNOLOGY`

Intent:

- Carry publication identity into the article
- Connect the story to the same edition
- Separate publication context from functional metadata

## 4.4 Colophon

Example shown:

- **END OF TODAY’S EDITION**
- `12 stories · Updated 4:30 PM`
- `We’ll refresh your edition throughout the day.`

Intent:

- Signal completion
- Avoid infinite-feed pressure
- Reinforce the publication metaphor

---

# 5. Mosaic View specification

## 5.1 Overall purpose

The Mosaic View is the main personalised discovery surface.

A first-time user should be able to identify within a few seconds:

- Which category is selected
- Why the featured topic is shown
- What the featured topic is
- Which stories belong to it
- How to open a story
- Which other stories are available
- When the current edition is complete

The screen should feel like one composed editorial page, not a sequence of unrelated floating cards.

## 5.2 System status bar

Visible elements:

- Time
- Cellular signal
- Wi-Fi
- Battery

Production should use native platform status behaviour.

## 5.3 Application header

Visible elements:

- `MOODBOARD` wordmark
- Small brand mark
- Notification icon
- Profile avatar

Intent:

- Provide compact brand recognition
- Preserve access to user-level controls
- Keep the first viewport focused on content

Interaction intent:

- Wordmark returns to the default Mosaic View
- Notification opens updates
- Profile opens account, preferences, and accessibility settings

The header remains visually clean and does not use collage treatment.

## 5.4 Category navigation

Visible categories:

- For You
- Tech
- World
- Culture
- Business

Selected state:

- Dark compact tab
- White label
- Supporting underline or rule

Unselected state:

- Dark text on the page background

Responsive behaviour:

- Horizontal scrolling on narrow screens
- Selected category remains fully visible
- No multiline wrapping
- Labels do not shrink below accessible size

## 5.5 Recommendation reason

Visible content:

- MoodBoard sparkle or publication mark
- `Because you follow AI`

Intent:

- Explain why the topic appears
- Improve personalisation transparency
- Provide a route to secondary controls such as Why this, Hide topic, Less like this, or Adjust interests

Recommendation controls remain secondary and should not crowd the main flow.

## 5.6 Featured-topic folio line

Visible content:

- `FOR YOU / EDITION 021 / 4 STORIES`
- Date on the opposite side
- Thin rules above or below

Intent:

- Establish issue context
- Connect the opener and story sequence
- Make the collection feel authored and finite

## 5.7 Featured-topic opener

Visible content:

- `FEATURED TOPIC`
- **AI & The Future of Work**
- Blue editorial stroke
- **How AI is reshaping our work lives**
- `From new tools to new rules, here’s what’s happening.`
- Monochrome portrait cut-out
- Blue paper field
- Grid-paper fragment
- Tape
- Dotted accents
- Soft clipping edge

Visual intent:

- Act as the cover of the topic folio
- Establish MoodBoard’s signature immediately
- Explain the relationship between the four stories below
- Create asymmetry without making reading order unclear

Interaction intent:

- Primarily informational
- Not a large nested tap target
- Topic follow or save controls, if added, must remain secondary and distinct from story actions

## 5.8 Featured story sequence

The four stories are numbered and arranged in a fixed two-by-two semantic grid.

Reading order:

1. Top-left
2. Top-right
3. Bottom-left
4. Bottom-right

The numbering reinforces this order.

### Shared content requirements

Every story module includes:

- Editorial number
- Category label
- Headline
- Recency
- Bookmark
- Clearly identifiable image area

Interaction:

- Main story area opens the story
- Bookmark saves the individual story
- No duplicate arrow or Read story CTA

### Story 01 — Technology image-led clipping

Content:

- **Microsoft builds new AI model for everyday use**
- `2h ago`

Treatment:

- Bright blue number and category
- Large abstract blue image plate
- Text occupies a clean paper region
- Minimal clipping detail

### Story 02 — Work text-led coverline

Content:

- **4-day work week: Trials show mixed results**
- `5h ago`

Treatment:

- Muted lavender number and category
- Headline receives greater visual weight
- Calendar or research plate appears to the side
- Structured document treatment

### Story 03 — Education documentary note

Content:

- **Students are using AI to learn—here’s how teachers feel**
- `1d ago`

Treatment:

- Calm green number and category
- Documentary classroom image
- Notebook or report-like clipping edge
- Minimal decoration

### Story 04 — Explainer conceptual plate

Content:

- **Will AI replace your job?**
- `1d ago`

Treatment:

- Pale blue number and category
- Human-and-robot conceptual image
- Diagrammatic dots or circle used sparingly

## 5.9 Key disagreement

Visible content:

- `KEY DISAGREEMENT`
- `Two credible interpretations`
- Position one: AI creates more jobs than it replaces
- Position two: AI replaces millions of white-collar jobs
- Neutral central divider or VS marker

Intent:

- Expose a meaningful disagreement
- Present two positions with equal visual respect
- Encourage understanding rather than reaction
- Avoid false consensus

Interaction:

- The full module may open a deeper comparison
- It must not support voting, likes, or agreement counts

Responsive behaviour:

- Two columns in the standard layout
- Stacked viewpoints in narrow or large-text mode
- Equal visual weight retained after stacking

## 5.10 World module

Content:

- `WORLD`
- **Ceasefire talks resume in Gaza**
- Recency
- Documentary image
- Clear open-story action

Treatment:

- Neutral or monochrome image
- Thin rules
- Newspaper-like restraint
- No playful marks

## 5.11 Culture module

Content:

- `CULTURE`
- **The return of Y2K style**
- Recency
- Expressive product or fashion imagery
- Clear open-story action

Treatment:

- Coral or pink colour plate
- Cut-out accessories
- One playful annotation maximum

## 5.12 End-of-edition colophon

Visible content:

- **END OF TODAY’S EDITION**
- Story count
- Update time
- Refresh explanation
- Publication mark or grid detail

Intent:

- Provide completion
- Reinforce the finite personal edition
- Communicate that updates may arrive later

The colophon must not automatically initiate endless loading.

## 5.13 Bottom navigation

Destinations:

- Home
- Topics
- Saved
- Profile

Active state:

- Filled Home icon
- Strong label

Rules:

- Icons and labels both visible
- Clean utility surface
- Minimum platform touch targets
- No collage decoration

---

# 6. Reading View specification

## 6.1 Overall purpose

The Reading View is the calm interior of the Editorial Folio.

It should answer:

- What happened?
- Why does it matter?
- What evidence supports the summary?
- What remains uncertain?
- What happens next?
- Where did the information come from?

## 6.2 Top navigation

Visible controls:

- Back
- Bookmark
- Share
- Overflow

Intent:

- Back returns to the exact previous Mosaic position
- Bookmark saves the story
- Share opens platform sharing
- Overflow contains secondary actions

A thin editorial rule separates navigation from publication context.

No bottom navigation is shown.

## 6.3 Publication folio line

Visible content:

- `MOODBOARD / EDITION 021 / TECHNOLOGY`
- Brand mark
- Thin rules

Intent:

- Connect the article to the same personal edition
- Establish publication identity
- Remain visually quieter than the headline

## 6.4 Functional story metadata

Visible content:

- `TECH`
- `AI & The Future of Work`
- `2h ago`

Intent:

- Orient the user
- Preserve category and topic relationship
- Remain distinct from publication metadata

## 6.5 Headline

Content:

- **Microsoft builds new AI model for everyday use**

Treatment:

- Large full-width editorial serif
- Strong line breaks
- Blue editorial stroke beneath one meaningful phrase

Responsive behaviour:

- Additional lines allowed
- No clipping
- No fixed-height container
- No text shrinking to preserve a composition

## 6.6 Standfirst

Content:

- `The new model is simpler, faster, and designed for real-world tasks.`

Treatment:

- Larger sans-serif than body copy
- Dark secondary tone
- Comfortable line spacing

Intent:

- Deliver immediate brief understanding
- Allow time-constrained users to grasp the central point

## 6.7 Trust metadata

Visible content:

- `6 min read`
- `Updated 1h ago`
- `MoodBoard synthesis based on 4 sources`

Intent:

- Set time expectation
- Show freshness
- Distinguish MoodBoard synthesis from original reporting
- Create a route to source and correction information

Responsive behaviour:

- Wraps naturally
- Does not shrink
- Maintains readable spacing between items

## 6.8 Hero image plate

Treatment:

- Full-width abstract blue image
- Stable aspect ratio
- Light paper backing
- One narrow tape detail
- One softly irregular lower edge
- Source caption beneath

Intent:

- Maintain continuity with the Microsoft story module
- Create a visual pause before the article body
- Support topic recognition

Rules:

- No essential text over the image
- Meaningful alternative text
- Missing-image fallback must preserve layout stability

## 6.9 Article body

Treatment:

- Single-column continuous prose
- Sans-serif body type
- Comfortable line height
- Clear paragraph spacing
- Serif opening drop cap
- Warm background

Intent:

- Support substantive reading
- Avoid fragmented summary-card behaviour
- Preserve a calm editorial flow

Production targets should aim for approximately 35–45 characters per line on compact phones, subject to final type selection.

## 6.10 Pull quote

Visible treatment:

- Large serif quotation
- Blue quotation mark or rule
- Clear attribution
- No heavy rounded card

Intent:

- Create one strong editorial pause
- Emphasise a central position or statement
- Remain clearly attributed

The pull quote must not replace evidence or imply consensus.

## 6.11 Key fact plate

Visible treatment:

- Compact light paper surface
- Blue `KEY FACT` tab
- Short factual statement
- Restrained grid detail

Intent:

- Surface one useful quantitative or evidence-based point
- Support comprehension
- Avoid sensational presentation

Production content must be verified and sourced.

## 6.12 What’s next

Visible treatment:

- Blue section tab
- Clean paper surface
- Concise rollout or future-development information
- Optional editorial arrow

Intent:

- Separate expected future developments from established facts

The arrow is decorative unless the module opens a timeline.

## 6.13 Key uncertainties

Visible treatment:

- Green or warm-neutral section tab
- Short bullets or questions
- Distinct surface from What’s next
- Minimal decorative mark

Intent:

- Communicate unresolved questions
- Avoid false certainty
- Distinguish uncertainty from error

## 6.14 Sources

Visible heading:

- `SOURCES (4)`

Rows:

1. The Verge — independent reporting or original article
2. Reuters — independent reporting or original article
3. TechCrunch — independent reporting or original article
4. Microsoft Blog — official announcement

Each row contains:

- Publisher identity
- Publisher name
- Source role
- External-link indicator or chevron
- Full-width tappable area

Intent:

- Enable verification
- Distinguish independent reporting from official material
- Preserve source transparency

Responsive behaviour:

- Always vertical
- Long roles wrap beneath publisher names if necessary
- No logo-only presentation

---

# 7. Shared interaction model

## 7.1 Primary flow

```text
Mosaic View
    ↓ tap story
Reading View
    ↓ back
Return to exact Mosaic position
```

## 7.2 Story actions

- Whole story module opens the story
- Bookmark saves only that story
- Bookmark must not trigger story opening
- No duplicate arrows or Read story buttons

## 7.3 Topic behaviour

Topics organise stories within the Mosaic View.

They do not require an intermediate Topic Board screen.

## 7.4 Save behaviour

- Story bookmark saves one story
- Follow topic, if introduced, uses a different label and accessible name
- Save state provides immediate feedback
- Undo is available

## 7.5 Share behaviour

Sharing appears in Reading View and remains secondary to reading and source verification.

## 7.6 External source behaviour

- Clearly marked as external
- Opens in an in-app or system browser according to policy
- Preserves the MoodBoard article and scroll position
- Failed source does not remove the MoodBoard synthesis

---

# 8. Responsive layout rules

## 8.1 Standard compact phone

Mosaic View:

- Two-column story sequence
- Two-column Key disagreement
- Side-by-side World and Culture modules

Reading View:

- Single-column article
- Full-width hero
- Side-by-side What’s next and Key uncertainties only when text remains comfortable
- Full-width source list

## 8.2 Narrow phone or large text

Mosaic View:

- Story modules collapse to one column
- Featured-topic text and portrait stack
- Key disagreement viewpoints stack
- World and Culture stack
- Folio line wraps
- Decorative overlaps reduce or disappear

Reading View:

- Headline grows vertically
- Trust metadata wraps
- Pull quote becomes full width
- Key fact follows the quote
- What’s next and Key uncertainties stack
- Source roles wrap beneath publisher names

## 8.3 Prohibited responsive behaviour

- Horizontal page scrolling
- Text shrinking to preserve layout
- Clipped metadata
- Overlapping controls
- Reordered semantic content
- Hidden sources or uncertainty information

---

# 9. Accessibility requirements

## 9.1 Semantic order — Mosaic View

1. Screen title
2. Header actions
3. Category navigation
4. Recommendation reason
5. Folio context
6. Featured-topic title and framing
7. Story 01
8. Story 02
9. Story 03
10. Story 04
11. Key disagreement
12. World story
13. Culture story
14. End-of-edition colophon
15. Bottom navigation

## 9.2 Semantic order — Reading View

1. Back
2. Story actions
3. Publication folio
4. Functional metadata
5. Headline
6. Standfirst
7. Trust metadata
8. Hero image description
9. Article prose
10. Pull quote
11. Key fact
12. What’s next
13. Key uncertainties
14. Sources

## 9.3 Decorative elements hidden from assistive technology

- Tape
- Torn edges
- Grid texture
- Blue underline
- Dots and scribbles
- Decorative arrows
- Redundant publication marks
- Colophon illustration details

## 9.4 Accessible action names

Examples:

- `Open Microsoft builds new AI model for everyday use`
- `Save Microsoft builds new AI model for everyday use`
- `Open source: Reuters, independent reporting`
- `Open Key disagreement comparison`

## 9.5 Touch targets

All controls must meet platform minimums, especially:

- Category tabs
- Notification
- Profile
- Bookmarks
- Back
- Share
- Overflow
- Supporting-story actions
- Bottom navigation
- Source rows

## 9.6 Contrast

Production colours require formal testing.

High-risk areas include:

- Folio metadata
- Category labels
- Grey timestamps
- Green and yellow section tabs
- Text over paper grain
- Thin rules

Texture must not reduce contrast below accessibility requirements.

## 9.7 Colour independence

Category and state meaning must include text, shape, fill, or icon state, not colour alone.

---

# 10. Content resilience

The design must support:

- Long headlines
- Translated content
- Right-to-left languages
- Missing or low-resolution images
- Text-only stories
- Audio or video indicators
- Developing stories
- Corrected stories
- Sensitive-content warnings
- Conflicting sources
- Unavailable external articles

## 10.1 Long headlines

- Modules grow vertically
- Columns collapse when needed
- Essential meaning is not truncated
- Text is not reduced below readable size

## 10.2 Missing images

- Preserve category, headline, recency, and bookmark
- Use category illustration or text-first composition
- Keep the layout stable

## 10.3 Corrected or updated stories

Reading View should support:

- Updated timestamp
- Correction label
- What changed
- Original publication time
- Source update status

## 10.4 Offline behaviour

- Previously loaded MoodBoard articles remain readable
- Source rows indicate connectivity requirements
- Cached status may be shown where useful

## 10.5 Sensitive stories

Serious reporting uses:

- Restrained imagery
- Neutral surfaces
- Minimal annotation
- Content warnings where necessary

Culture-level playful treatments must not be applied to violence, disasters, or death.

---

# 11. System states not shown in the references

Future production design must define:

- Initial loading skeleton
- Image loading
- Loading more
- Empty personalised edition
- Offline
- Missing image
- Save confirmation
- Save undo
- Failed source
- Corrected story
- Updated since read
- No saved stories
- Topic-following management
- Low-data mode

These states must use the same V2.1 surface, folio, typography, and utility systems.

---

# 12. Motion principles

Motion may support:

- Story opening from its module
- Image and headline continuity
- Bookmark feedback
- Category changes
- Edition refresh

Requirements:

- Respect reduced motion
- Preserve focus
- Avoid moving previously read content unexpectedly
- Avoid decorative autoplay
- Avoid motion behind text

---

# 13. Preservation rules

Future iterations should preserve the following unless evidence justifies a change:

1. Two-view architecture
2. Direct story access
3. One expanded featured topic
4. Editorial Folio system
5. Numbered story sequence
6. Maximum two-column standard layout
7. One-column fallback
8. Warm editorial background
9. Serif editorial hierarchy
10. Sans-serif reading text
11. Formalised blue editorial stroke
12. Recommendation reason
13. Key disagreement without popularity metrics
14. Category-sensitive art direction
15. End-of-edition colophon
16. Continuous Reading View article
17. Publication folio plus functional metadata
18. Hero image plate with clear source treatment
19. No more than two major editorial inserts in a normal article
20. What’s next and Key uncertainties
21. Sources at the end as vertical rows
22. No bottom navigation in Reading View
23. No Pinterest masonry
24. No duplicated action patterns
25. No text shrinking to preserve composition
26. Clean separation between utility controls and decoration

---

# 14. Known limitations of the visual references

The reference images cannot validate:

- Exact touch-target size
- Real contrast ratios
- Dynamic type
- Screen-reader output
- Focus order
- Scroll performance
- Long-article fatigue
- Source-opening behaviour
- Motion
- Offline behaviour
- Loading stability
- Real personalisation quality
- Trust in synthesis
- User comprehension
- Retention

The visual references also contain illustrative article text and imagery. Production content must be fact-checked, licensed or original, and correctly attributed.

---

# 15. Canonical base variant

The canonical current design is:

> **MoodBoard V2.1 — Editorial Folio Two-View Edition**

Reference files:

- `Mosaic View V2.1.png`
- `Reading View V2.1.png`
- `04_MoodBoard_V1_to_V2.1_Design_History.md`
- `05_MoodBoard_V2.1_Design_Specification.md`

Future concept generation, prototyping, usability testing, and implementation should begin from this variant rather than returning to the original V1 or V2 visual containers.
