# MoodBoard — V1 to V2.1 Design History and Decision Record

## Document purpose

This document records how MoodBoard evolved from the original three-view V1 concept, through the two-view V2 base, into the current **V2.1 Editorial Folio** direction.

It explains:

- What V1 established successfully
- Which usability, accessibility, and product problems were identified
- Why V2 moved from three primary views to two
- Which V2 decisions remain protected in V2.1
- Why the first V2.1 attempt was rejected as too similar to V2
- How the stronger Editorial Folio direction was defined
- What changed in the final V2.1 Mosaic and Reading views
- Which parts of V2.1 should be treated as the current base for future work

This is a decision record. It should be used to avoid reintroducing resolved interaction problems or weakening the visual identity in future iterations.

---

## Current V2.1 reference images

The current V2.1 base variant is represented by these two files:

### 1. Mosaic View V2.1

![Mosaic View V2.1](<Mosaic View V2.1.png>)

### 2. Reading View V2.1

![Reading View V2.1](<Reading View V2.1.png>)

These filenames are the canonical visual references for the current design direction.

---

# 1. Starting point: MoodBoard V1

MoodBoard V1 established a three-level mobile news experience:

1. **Mosaic Home** — discovery and scanning
2. **Topic Board** — focused exploration of one topic
3. **Story View** — concise understanding of one story

The shared content thread was:

- Topic: **AI & The Future of Work**
- Topic framing: **How AI is reshaping our work lives**
- Primary story: **Microsoft builds new AI model for everyday use**
- Supporting stories:
  - **4-day work week: Trials show mixed results**
  - **Students are using AI to learn—here’s how teachers feel**
  - **Will AI replace your job?**
- Additional home stories:
  - **Ceasefire talks resume in Gaza**
  - **The return of Y2K style**

V1 intentionally repeated topic identity, story titles, category colours, and imagery across the three screens so users could recognise the same subject at different levels of depth.

---

# 2. What V1 established successfully

## 2.1 A distinctive editorial identity

V1 avoided the appearance of a generic image-and-text news feed.

Its strongest visual qualities included:

- Warm, light, paper-like backgrounds
- Large editorial serif headlines
- Clean sans-serif interface text
- Selective blue hand-drawn underlines
- Cut-out portrait imagery
- Torn-paper and tape details
- Soft layering and shallow shadows
- Mixed image and text proportions
- Category-responsive colour and imagery
- A restrained magazine-and-moodboard character

The key success was balance. V1 was more expressive than a standard mobile news app without becoming a chaotic scrapbook.

## 2.2 A useful information-depth model

V1 clarified three user needs:

- **Scanning** — deciding what deserves attention
- **Brief understanding** — learning what happened and why it matters
- **Deeper learning** — reading context, uncertainty, and sources

That conceptual model remains central to MoodBoard.

## 2.3 Consistent content continuity

The same topic and story identities were carried across all views. This made the app feel editorially composed rather than assembled from unrelated cards.

## 2.4 Category-sensitive visual tone

V1 demonstrated that categories could have distinct atmospheres while sharing one product system:

- Technology used clean blue abstract imagery
- Work and education used practical or documentary imagery
- Culture used brighter colour and cut-out treatments
- World news used restrained documentary treatment

This became a formal rule in later versions.

## 2.5 A strong reading foundation

The V1 Story View had the clearest reading order and the least action competition. Its large headline, main image, context sections, and visible sources became the foundation for the later Reading View.

---

# 3. Problems identified in V1

The central finding from the V1 usability and accessibility review was:

> The visual system was better defined than the behavioural system.

## 3.1 Ambiguous nested actions

The featured Mosaic cluster contained several plausible actions in one region:

- Topic-level headline
- Individual story previews
- Full-board CTA
- Bookmark
- Circular arrows
- A large container that also looked tappable

Users could not confidently predict whether a tap would open a topic, a story, or a secondary action.

## 3.2 Too many action patterns

V1 used full-width bars, circular arrows, tappable cards, text actions, coloured strips, and bookmarks without a clear action taxonomy.

This increased cognitive load and accidental-action risk.

## 3.3 Topic Board duplicated content

The Topic Board repeated the same topic title, framing, hero imagery, and stories introduced on the Mosaic Home.

The continuity was useful, but the extra screen added navigation cost without enough new value.

## 3.4 Weak guidance inside Topic Board

The Topic Board gave stories similar prominence but did not explain which item was the best overview, most current, or most important.

The final decision was not to force one story as the only correct starting point, but to remove the extra topic screen instead.

## 3.5 Popularity mechanics conflicted with the product vision

The V1 perspective module included an agreement count. This implied voting, consensus, and social ranking.

That conflicted with MoodBoard’s calmer, non-addictive approach and risked biasing interpretation.

## 3.6 Deeper learning was not explicit enough

The Story View provided a concise brief but stopped before giving a strong route into wider context, uncertainty, timeline, disagreement, or source comparison.

## 3.7 Responsive and accessibility risks

The V1 collage assumed controlled English headline lengths and standard text scaling.

At narrow widths or large text sizes, it risked:

- Headline overflow
- Cramped cards
- Tiny metadata
- Broken overlaps
- Confusing focus order
- Horizontal crowding

The durable rule established during review was:

> Never shrink text to preserve the collage.

## 3.8 Missing production states

V1 did not define loading, offline, missing-image, correction, update, failed-source, saved-state, or scroll-restoration behaviour.

These remained required production work rather than visual-reference features.

---

# 4. V2 architecture shift

The first V2 plan attempted to improve the three-view system through clearer actions, stronger source links, recommendation reasons, responsive reflow, and a deeper-learning CTA.

However, the larger product problem remained: users still had to move through too many stages before reaching substantive reading.

The founder proposed merging Mosaic Home and Topic Board.

The architecture changed from:

```text
Mosaic Home → Topic Board → Story View
```

To:

```text
Mosaic View → Reading View
```

The product retained three levels of information depth but stopped forcing them into three navigation steps.

| Information depth | V2 location |
|---|---|
| Scanning | Mosaic View |
| Brief understanding | Topic framing and article standfirst |
| Deeper learning | Full Reading View, uncertainty, next steps, and sources |

---

# 5. Why the Topic Board was removed

## 5.1 Reduced navigation cost

A user can now choose a story directly from the Mosaic View and enter substantive reading immediately.

## 5.2 Removed duplicated topic content

The topic introduction, hero imagery, and story set no longer need to be repeated on a separate screen.

## 5.3 Clarified topic-versus-story behaviour

In the merged Mosaic View:

- Topic framing explains the theme
- Story modules open individual stories
- There is no competing “Open full board” destination
- Topic controls remain secondary

## 5.4 Better alignment with the user job

MoodBoard’s job is to help users find relevant stories and understand them without unnecessary steps. The two-view model supports that directly.

## 5.5 Topics remained editorial groupings

Removing Topic Board did not remove topics. It moved topic understanding into the discovery view.

---

# 6. V2 base design

The V2 base became the **Direction C Responsive Two-View Edition**.

Its main decisions were:

- Two primary views
- One expanded featured topic
- Four balanced story cards
- A Key disagreement module instead of popularity counts
- Compact World and Culture modules
- A finite caught-up endpoint
- Direct story access
- A continuous Reading View article
- Early trust and update metadata
- Sources at the end
- Maximum two columns on standard phones
- One-column reflow on narrower screens or large text

## 6.1 What V2 solved

V2 successfully improved:

- Navigation efficiency
- Topic-versus-story clarity
- Action consistency
- Reading focus
- Source visibility
- Trust framing
- Responsive behaviour
- Calm consumption

## 6.2 What V2 still lacked

V2 solved the product architecture but weakened the visual distinctiveness below the featured hero.

The Mosaic View often read as:

> One expressive hero followed by conventional rounded cards.

The Reading View was clear and usable, but visually close to a polished standard article screen.

The moodboard identity remained strongest in isolated decorative elements rather than in the complete editorial composition.

---

# 7. Why V2.1 was initiated

The V2.1 goal was not to change the product architecture again. It was to create a stronger signature identity without losing the usability gains of V2.

The intended direction became:

> A stable mobile application containing personalised editorial folios, where each topic feels composed like a small contemporary magazine spread.

The new focus moved away from simply adding more tape or paper texture.

V2.1 needed stronger:

- Page-level authorship
- Typographic rhythm
- Folio and edition identity
- Controlled internal variation
- Category-specific art direction
- Relationship between expressive discovery and calm reading

---

# 8. First V2.1 attempt and why it was rejected

The first V2.1 generation added:

- A small edition label
- Slightly stronger paper treatments
- A colophon-like caught-up panel
- A pull quote and statistic insert in Reading View
- Minor card variations

However, the dominant structure remained nearly identical to V2.

The main issues were:

- The hero composition remained unchanged
- Story cards retained almost the same geometry
- Repeated rounded containers still dominated
- The Mosaic still felt like hero plus cards
- The Reading View still felt like V2 with extra blocks
- Folio identity existed as labels rather than a complete system

The attempt was judged closer to **V2.05** than a meaningful V2.1.

This led to a stricter implementation plan: preserve interaction rules, not the exact V2 containers.

---

# 9. V2.1 Editorial Folio principles

The successful redesign was based on the following principles.

## 9.1 Preserve product architecture, reinterpret visual containers

V2.1 retains the two-view model, direct story access, source structure, and responsive rules.

It does not preserve the exact V2 card geometry.

## 9.2 Treat the entire Mosaic as one authored page

The topic opener, story modules, disagreement section, supporting topics, and caught-up state are connected by rules, numbering, folio metadata, aligned edges, and coordinated spacing.

## 9.3 Use meaningful module variation

The four stories remain equally important, but their internal compositions vary according to content type:

- Image-led technology clipping
- Text-led work coverline
- Documentary education note
- Conceptual explainer plate

## 9.4 Build a visible folio system

Edition identity is repeated in three places:

- The Mosaic topic opener
- The Reading View header
- The end-of-edition colophon

## 9.5 Reduce floating rounded cards

V2.1 relies more on shared page surfaces, thin rules, clipping edges, and flat editorial plates than on separate elevated containers.

## 9.6 Use controlled asymmetry

The screen gains rhythm through alternating image and text weight, varied crops, and offset paper details while preserving top-left to bottom-right semantic order.

## 9.7 Keep Reading View calmer than Mosaic View

The Mosaic behaves like the cover or contents page of a personalised issue.

The Reading View behaves like its interior article: quieter, more spacious, and more text-focused.

---

# 10. Final Mosaic View V2.1 decisions

## 10.1 Header and category navigation

The compact application header remains functional and undecorated.

It includes:

- MoodBoard wordmark
- Brand mark
- Notification
- Profile
- Category row

The selected category remains clear and familiar.

## 10.2 Recommendation reason

“Because you follow AI” remains visible above the folio line to preserve personalisation transparency.

## 10.3 Folio line

The Mosaic adds a publication line:

`FOR YOU / EDITION 021 / 4 STORIES`

The date appears on the opposite side.

This gives the topic cluster the structure of a curated issue rather than a generic recommendation block.

## 10.4 Featured-topic opener

The topic opener becomes cover-like:

- Large serif topic title
- One deliberate blue editorial stroke
- Topic framing and supporting description
- Monochrome portrait cut-out
- Blue paper field
- Grid-paper fragment
- Tape and dotted details
- Minimal outer card framing

The opener visually transitions into the story grid through a shared page plane and thin rules.

## 10.5 Numbered story modules

The four stories use editorial numbering:

- 01 Technology
- 02 Work
- 03 Education
- 04 Explainer

Numbering reinforces the folio and makes the group feel authored.

## 10.6 Varied module compositions

The stories use different compositions while retaining the same interaction model:

- Microsoft AI: image-led blue clipping
- Four-day work week: text-led research/calendar plate
- Students using AI: documentary note with green notebook edge
- AI job explainer: conceptual human-and-robot image plate

Every module still exposes category, headline, recency, and bookmark.

## 10.7 Key disagreement spread

The disagreement module becomes a shared comparison surface with:

- Neutral heading
- “Two credible interpretations” descriptor
- Two equal viewpoints
- Central divider and VS marker
- Blue and lavender quotation symbols

It does not support voting or reaction counts.

## 10.8 World and Culture treatments

The World module uses restrained black-and-white documentary imagery and a newspaper-like surface.

The Culture module uses a brighter coral plate, cut-out accessories, and a more expressive image treatment.

The interaction pattern remains consistent across both.

## 10.9 End-of-edition colophon

The caught-up panel becomes:

- **END OF TODAY’S EDITION**
- Story count
- Update time
- Refresh explanation
- Small publication marks and grid details

This strengthens the finite-edition model and avoids infinite-feed pressure.

---

# 11. Final Reading View V2.1 decisions

## 11.1 Publication header

The Reading View adds a folio line beneath the utility navigation:

`MOODBOARD / EDITION 021 / TECHNOLOGY`

This is separated from the functional story metadata.

## 11.2 Headline and standfirst

The headline remains the dominant element, with a deliberate blue stroke beneath one phrase.

The standfirst and trust metadata are separated through spacing rather than extra containers.

## 11.3 Hero image plate

The hero image gains:

- A subtle paper treatment
- One narrow tape detail
- A softly irregular lower edge
- A source caption

The image remains unobstructed by text.

## 11.4 Continuous article body

The article remains a single readable column with:

- Sans-serif body copy
- Serif drop cap
- Comfortable line length
- Clear paragraph spacing

V2.1 does not return to a stack of summary cards.

## 11.5 Editorial interruptions

The article uses no more than two primary interruptions:

- A large serif pull quote with blue rule and attribution
- A compact Key fact plate with a restrained grid detail

These support comprehension without breaking the article into dashboard fragments.

## 11.6 What’s next and Key uncertainties

The two modules remain distinct:

- What’s next uses the blue editorial treatment
- Key uncertainties uses a green or neutral evidence treatment

They are supportive modules rather than the main article structure.

## 11.7 Source list

Sources remain full-width vertical rows with:

- Publisher identity
- Source role
- External indicator
- Clear row boundaries

Independent reporting is distinguished from the official announcement.

---

# 12. What V2.1 preserves from V2

V2.1 does not reverse the core V2 decisions.

It preserves:

1. Two-view architecture
2. Direct story access from Mosaic View
3. One expanded featured topic
4. Four balanced stories
5. Recommendation reason
6. Key disagreement without popularity metrics
7. Finite caught-up endpoint
8. Continuous Reading View prose
9. Early trust and update metadata
10. Sources at the end
11. No bottom navigation in Reading View
12. Maximum two-column Mosaic layout
13. One-column responsive fallback
14. No text shrinking to preserve composition
15. Category-sensitive tone
16. Clean separation between decorative and interactive elements

---

# 13. What V2.1 changes from V2

| Area | V2 | V2.1 |
|---|---|---|
| Overall Mosaic | Hero plus card grid | One continuous editorial folio |
| Topic identity | Large hero block | Cover-like opener connected to stories |
| Story modules | Mostly repeated rounded cards | Numbered, varied editorial compositions |
| Surfaces | Frequent floating cards | Flat paper planes, rules, clipping edges |
| Folio identity | Minimal | Repeated edition system across views |
| Asymmetry | Moderate | Controlled and deliberate |
| Category art direction | Present but limited | Formalised and visibly distinct |
| Disagreement | Two-panel module | Shared editorial comparison spread |
| Caught-up state | Completion card | Publication colophon |
| Reading header | Functional metadata | Publication folio plus functional metadata |
| Article rhythm | Clear continuous article | Continuous article with two editorial inserts |
| Hero image | Standard rounded image | Editorial plate with edge and caption treatment |

---

# 14. Decisions rejected for V2.1

The following ideas were considered inappropriate and should not be reintroduced without evidence:

- Pinterest-style masonry
- Black social-feed background
- Likes, reactions, comments, or agreement counts
- Large Save buttons
- Endless “more to explore” continuation
- Tiny magazine-style body copy
- Multiple novelty or handwritten fonts
- Heavy scrapbook decoration throughout Reading View
- Decorative marks around utility controls
- Text placed over busy images
- Multi-column article body
- A return to the separate Topic Board
- Shrinking text to preserve the visual composition

---

# 15. Accessibility and responsive decisions carried forward

V2.1 remains a visual direction rather than a fully validated production design.

Future implementation must preserve:

- Logical semantic reading order
- Large touch targets
- Distinct bookmark and card actions
- Dynamic type support
- One-column collapse on narrow screens
- Stacked disagreement viewpoints at large text sizes
- Stacked World and Culture modules when needed
- Wrapped trust metadata
- Full-width source rows
- Decorative elements hidden from assistive technology
- Sufficient contrast over paper textures
- No essential meaning communicated by colour alone

---

# 16. Remaining open issues

The V2.1 reference images do not validate:

- Exact font sizes and line heights
- Contrast ratios
- Touch-target dimensions
- Dynamic type behaviour
- Screen-reader output
- Keyboard and switch focus order
- Long translated headlines
- Right-to-left layout
- Missing-image states
- Loading and offline states
- Correction history
- Failed source behaviour
- Save feedback and undo
- Scroll-position restoration
- Article completion behaviour
- Real user comprehension and trust

These must be tested in an interactive prototype.

---

# 17. Canonical base variant

The current canonical variant is:

> **MoodBoard V2.1 — Editorial Folio Two-View Edition**

Canonical references:

- `Mosaic View V2.1.png`
- `Reading View V2.1.png`
- `05_MoodBoard_V2.1_Design_Specification.md`

Future design work should begin from this variant unless research provides a strong reason to change the protected product decisions.
