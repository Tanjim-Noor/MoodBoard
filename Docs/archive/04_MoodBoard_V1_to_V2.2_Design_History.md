# MoodBoard — V1 to V2.2 Design History and Decision Record

## Document purpose

This document records how MoodBoard moved from a promising three-screen news concept to the accepted, working Editorial Folio PWA. It is a decision record, not a release changelog. It explains which ideas survived, which implementation problems forced correction, and why the current composition behaves as it does.

The sequence is:

```text
V1 three-view concept
→ V2 two-view architecture
→ V2.1 Editorial Folio concept
→ initial technical prototype
→ visual-parity implementation
→ accepted V2.2 PWA
```

Version meanings are intentionally precise:

- **V2.1** is the approved Editorial Folio concept and visual direction represented by the original concept PNGs and the V2.1 history and specification.
- **V2.2** is the accepted responsive implementation of that direction with real prototype content, explicit presentation metadata, local imagery, interactions, accessibility behavior, and offline support.
- V2.2 is not a new product architecture and is not an automatically updated newsroom product.

The canonical name is **MoodBoard V2.2 — Implemented Editorial Folio PWA**.

## Reference priority

Decisions in this record use the following order of authority:

1. accepted implementation and final screenshots;
2. current application code, schemas, and canonical content;
3. `V2_1_IMPLEMENTATION_GAP_ANALYSIS.md`;
4. V2.1 design specification and history;
5. original V2.1 concept PNGs;
6. startup context and earlier material.

The concept PNGs continue to explain intent. They no longer override a deliberate, accepted implementation change required by real content, licensing, accessibility, responsiveness, or interaction clarity.

## Current V2.2 reference implementation

The 390 px captures are the primary standard-phone references.

### Mosaic

![V2.2 Mosaic top at 390 × 844](../artifacts/v2-1-parity/final/mosaic-top-390x844.png)

![V2.2 Mosaic full page at 390 px](../artifacts/v2-1-parity/final/mosaic-full-390x844.png)

### Reader

![V2.2 Reader top at 390 × 844](../artifacts/v2-1-parity/final/reader-top-390x844.png)

![V2.2 Reader full page at 390 px](../artifacts/v2-1-parity/final/reader-full-390x844.png)

The complete accepted set is:

| View | 360 px | 390 px | 430 px |
|---|---|---|---|
| Mosaic top | [`mosaic-top-360x800.png`](../artifacts/v2-1-parity/final/mosaic-top-360x800.png) | [`mosaic-top-390x844.png`](../artifacts/v2-1-parity/final/mosaic-top-390x844.png) | [`mosaic-top-430x932.png`](../artifacts/v2-1-parity/final/mosaic-top-430x932.png) |
| Mosaic full | [`mosaic-full-360x800.png`](../artifacts/v2-1-parity/final/mosaic-full-360x800.png) | [`mosaic-full-390x844.png`](../artifacts/v2-1-parity/final/mosaic-full-390x844.png) | [`mosaic-full-430x932.png`](../artifacts/v2-1-parity/final/mosaic-full-430x932.png) |
| Reader top | [`reader-top-360x800.png`](../artifacts/v2-1-parity/final/reader-top-360x800.png) | [`reader-top-390x844.png`](../artifacts/v2-1-parity/final/reader-top-390x844.png) | [`reader-top-430x932.png`](../artifacts/v2-1-parity/final/reader-top-430x932.png) |
| Reader full | [`reader-full-360x800.png`](../artifacts/v2-1-parity/final/reader-full-360x800.png) | [`reader-full-390x844.png`](../artifacts/v2-1-parity/final/reader-full-390x844.png) | [`reader-full-430x932.png`](../artifacts/v2-1-parity/final/reader-full-430x932.png) |

Historical concept references remain [`Mosaic View V2.1.png`](<Mosaic View V2.1.png>) and [`Reader View V2.1.png`](<Reader View V2.1.png>).

## V1 foundation

V1 established the product's durable strengths:

- an editorial moodboard identity rather than a conventional news list;
- three information depths: scan, contextual cluster, and full reading;
- category-responsive visual tone;
- image and typography continuity between discovery and reading;
- a serious reading foundation beneath an expressive opening surface.

These ideas made MoodBoard recognisable. They also created the main challenge: expression had to remain subordinate to comprehension, trust, and navigation.

## V1 problems

The three-view model created avoidable ambiguity. A story card could open a Topic Board, a Reader, or expose another action. The Topic Board repeated information already available in the Mosaic and Reader. Follow, hide, read, and popularity signals competed for attention. Nested interaction targets were hard to explain and harder to make consistently accessible.

The composition also depended too heavily on fixed desktop geometry. It risked cramped text, clipped images, and fragile reading order at mobile widths. Popularity mechanics pulled the product toward engagement ranking, while trust, source, correction, loading, offline, and failure states were under-specified.

The V1 diagnosis therefore was not that visual personality was wrong. The information architecture and operating rules were too ambiguous to protect it.

## V2 architecture shift

V2 removed the intermediate Topic Board. MoodBoard became a two-view system:

```text
Mosaic → Reader
```

The three information depths remained, but changed location:

1. **scan** in category, number, image, and headline;
2. **context** in the featured-topic framing, disagreement, and supporting modules;
3. **read** in the Reader.

Direct story links became protected behavior. A story must remain reachable, refreshable, shareable, and readable without first traversing a topic surface. Back navigation returns to the actual Mosaic position when the Reader was opened from it. The removal of Topic Board reduced steps without flattening the editorial hierarchy.

## V2.1 concept development

V2 solved the route model but its early visual work remained too card-like. Repeating bordered rectangles made every story look equivalent and made the page feel assembled from reusable widgets rather than authored as an edition.

V2.1 introduced the **Editorial Folio** identity. The Mosaic became a composed publication page: a featured-topic cover, numbered stories, changing module geometry, rules, clipped image plates, paper surfaces, category-specific art direction, disagreement, and a terminal colophon.

The first V2.1 attempt was rejected because it reproduced individual visual motifs without achieving page-level authorship. Decorative elements were present, but repeated cards and generic continuation still controlled the rhythm. The correction was to treat the whole page as one finite issue. Numbering, contrast, paper color, image treatment, and whitespace had to form a deliberate sequence.

## Initial implementation problem

The first functioning PWA was technically valuable. It established React and TypeScript routing, validated static content, saved state, direct story URLs, offline behavior, installability, and test infrastructure. It was not accepted as the visual implementation of V2.1.

Observed gaps included:

- a long, generic multi-topic feed instead of a finite issue;
- a large story card where the concept required a topic cover;
- repeated rectangular geometry across primary modules;
- topic-level imagery reused for unrelated story roles;
- weak page-level authorship and insufficient contrast between sections;
- a Reader whose large source treatment competed with the article;
- too many interruptions in the reading rhythm;
- unrelated post-article continuation.

This implementation was retained as infrastructure, not treated as the visual destination. That distinction prevented a costly rewrite of working PWA behavior while making room for a faithful editorial reconstruction.

## Corrective implementation strategy

The corrective phase used protected reference routes before production promotion. One canonical edition was selected so visual decisions could be tested against real headlines, dates, sources, attribution, and image crops rather than placeholder copy.

The strategy introduced:

- `/reference/v2-1` and `/reference/v2-1/story/:slug` as compatibility/reference routes;
- one six-story finite edition: four primary and two supporting stories;
- seven local image records covering topic-cover, story-card, and Reader-hero roles;
- Zod-validated presentation metadata separate from editorial content;
- six explicit Mosaic variants rather than one universal card;
- role-aware crops, focal points, captions, and attribution;
- incremental screenshot gates at 360, 390, and 430 px;
- preservation of routing, preferences, PWA, source, and snapshot infrastructure.

After parity review, the accepted V2.1 implementation was promoted to `/` and `/story/:slug`. V2.2 names this accepted implemented state; it does not remove the compatibility routes or rewrite the historical identifiers in existing code and assets.

## Final Mosaic implementation decisions

### Compact utility header

The header keeps the MoodBoard wordmark and only two compact utility destinations: source notes and profile. Controls use recognisable icons, accessible names, visible focus, and minimum touch dimensions. They do not receive decorative scrapbook styling because utility must remain predictable.

### Category rail, recommendation, and folio

The category rail provides For You, Tech, World, Culture, and Business entry points. In the accepted implementation, non-For You labels route to the Topics index; they are not implemented as inline filters. A separate recommendation line states “Because you follow AI.” The folio line exposes section, edition 021, four primary stories, and 16 July 2026.

This separates three questions: where the reader is, why the edition is recommended, and what issue is being viewed.

### Featured-topic cover

The cover is a dedicated two-part composition, not Story 01 enlarged. Its text side introduces **AI & The Future of Work**, the framing headline, and a short orientation sentence. Its image side uses a licensed portrait as a monochrome cutout over cobalt paper, with an editorial stroke, grid fragment, tape, dots, and clipped edges.

The portrait is never reused as a story hero. This preserves the topic cover as an edition-level signal and prevents a generic “AI person at laptop” image from standing in for every story.

### Four numbered primary modules

The primary sequence retains two columns at 360, 390, and 430 px while allowing each module to grow vertically with its real headline.

- **01 Technology** is image-led and cobalt, using a project-owned browser/file/agent workflow illustration.
- **02 Work** is text-led and lavender, with a calendar-and-research plate.
- **03 Education** uses documentary photography and a muted green surface for a more human, evidence-conscious tone.
- **04 Explainer** uses pale blue and diagrammatic imagery to signal interpretation rather than an event photograph.

Every module has one semantic headline link and a separate bookmark button. Shared behavior does not force shared geometry.

### Key disagreement

Two credible positions receive equal width and parallel hierarchy, divided by a rule and a VS marker. The module explains acceleration or augmentation alongside task, bargaining-power, and employment risk. It contains source labels but no voting, reaction, or winner state.

### Supporting World and Culture modules

World is restrained and documentary. Its 2014 public-domain diplomacy photograph is explicitly labelled “Archive image, 2014,” preventing a historical image from being mistaken for current reporting.

Culture uses coral paper and a project-owned early-2000s accessories still life. A single arrow annotation permits more play without weakening the headline.

### Finite colophon and navigation

“End of today’s edition” is a genuine terminal state. It gives the total of six visible stories, update time, refresh explanation, and About sources link. No generic feed follows it.

The fixed bottom navigation uses **Home, Topics, Saved, Profile**, safe-area padding, and distinct link targets. The Reader deliberately omits it.

### Responsive result

The accepted phone screenshots retain the intended two-column Mosaic. At 340 px and below, primary and supporting story grids reflow to one column. Large-text preference also makes those grids one column. The featured cover remains a split composition but uses reduced heights and detail scale on narrow screens. The disagreement remains a two-position comparison in the current CSS; it has been verified for horizontal overflow at the tested widths, but a future translation or very large text may require an explicit stacked rule.

At 60 rem and above, the composition becomes a bounded editorial sheet. Text is never reduced or clipped to preserve a silhouette.

## Final Reader implementation decisions

### Publication opening

The Reader begins with back, MoodBoard home, bookmark, share, overflow, and reading progress. Its folio line gives edition, section, and reading time. Category, topic, and publication date precede a large serif headline, blue stroke, standfirst, and two trust cells.

The trust cells distinguish MoodBoard synthesis from original reporting and state the verified source count. They do not claim MoodBoard produced the linked reporting.

### Story-specific hero

The canonical Reader uses the project-owned small-agent workflow illustration, not the topic-cover portrait. Caption and visible attribution sit directly beneath it. The same asset may serve its Story 01 card and Reader because it represents the same story, but its role-specific crop and rendering are explicit.

### Continuous article rhythm

Article prose is a single readable column. A serif drop cap begins the article; body text remains sans serif. The canonical story uses one pull quote and one key fact, followed by continued prose. These are the two major editorial interruptions, not a card around every paragraph.

### Outlook, sources, and corrections

“What to watch next” and “Key uncertainties” form a paired evidence module. The source-transparency section then shows two full-width Microsoft Research rows with publisher, title, role, date, and external-link affordance.

Corrections are a collapsed, secondary disclosure. The canonical story reports no correction as of the edition date and links to the editorial method. No unrelated recommendation feed follows.

### Calmer than the Mosaic

The Mosaic uses variation to support scanning. The Reader reduces surface changes, keeps one body measure, and concentrates color in the stroke, hero, and evidence blocks. It removes bottom navigation so persistent discovery controls do not compete with long-form reading.

## Real-content transition

V2.2 replaces illustrative concept copy with a verified prototype edition. It remains a frozen editorial synthesis, not a live wire service.

| Role | Implemented story | Publication date | Presentation | Source roles |
|---|---|---:|---|---|
| 01 Technology | Microsoft builds small AI agents for everyday computer tasks | 21 May 2026 | `technology` | two official sources |
| 02 Work | Four-day workweek trials show well-being gains, with limits | 21 July 2025 | `work` | research |
| 03 Education | Students use AI to learn; educators want clearer boundaries | 25 February 2026 | `education` | two research sources |
| 04 Explainer | Will AI replace your job? Exposure is not the same as job loss | 20 May 2025 | `explainer` | official and research |
| World support | Ceasefire talks resume over Gaza | 7 June 2026 | `world-support`; developing | independent reporting and primary document |
| Culture support | Y2K nostalgia moves from fashion trend into exhibition culture | 2 February 2026 | `culture-support` | independent reporting and primary document |

The edition-level update time is 4:30 PM on 16 July 2026. Story dates remain their source-grounded publication dates rather than being made artificially current.

## Image-system transition

V2.2 treats image purpose as data.

| Role | Purpose | Reuse rule |
|---|---|---|
| `topic-cover` | Identifies the featured editorial question | Never reused as the canonical Reader hero |
| `story-card` | Expresses one story in its Mosaic variant | May be shared with that story’s Reader only when semantically exact |
| `reader-hero` | Sustains the story’s opening and caption context | Must belong to the story, not merely its category |

The seven retained records include local master file, responsive derivatives, creator, ownership, licence and licence URL, source page, retrieval date, modifications, crop, focal point, role, alt text, caption, and attribution.

Licensed images are the Shixart1985 topic portrait (CC BY 2.0), Nduati.githae classroom photograph (CC BY-SA 4.0), and U.S. Department of State 2014 archive photograph (public domain). Four illustrations are project-owned assets created by the MoodBoard project with OpenAI image generation. The archive photograph is visibly dated; licensed and project-owned assets are not represented as MoodBoard reporting.

## What V2.2 preserved from V2.1

- two primary views, Mosaic and Reader;
- direct story access and removal of Topic Board;
- Editorial Folio identity and finite-edition ending;
- featured-topic cover distinct from Story 01;
- four numbered, visually varied primary stories;
- maximum two Mosaic columns and one-column fallback;
- category-sensitive art direction;
- page rules, clipping, paper, tape, grid, and restrained marks;
- calm, continuous Reader prose;
- visible trust, source, and correction structures;
- no popularity mechanics, authentication, live news API, or infinite feed;
- readability before fixed composition;
- static-first, local-first, immutable content architecture;
- accessibility, reduced-motion, and offline expectations.

## What changed from V2.1

| Area | V2.1 concept | V2.2 implementation |
|---|---|---|
| Status | Generated visual and design intent | Functioning responsive PWA |
| Content | Illustrative editorial copy | Six mapped stories with dates and sources |
| Topic cover | Concept portrait collage | Licensed, locally stored monochrome portrait with verified attribution metadata |
| Primary stories | Visual archetypes | Zod-backed explicit variants with real headline growth |
| Imagery | Suggested role and mood | Seven local records with roles, crops, focal points, derivatives, and licences |
| Reader hero | Folded conceptual image | Project-owned workflow illustration for the canonical story |
| Disagreement | Visual comparison idea | Two source-labelled positions with equal weight and no vote state |
| Sources | Conceptual source area | Two full-width official source rows in the canonical Reader |
| Corrections | Required accountability concept | Collapsed disclosure; no correction recorded for the canonical story |
| Responsiveness | Intended | Captured at 360, 390, and 430 px; tested from 320 to 768 px |
| PWA | Requirement | Installable, precached, offline-capable finite edition with update notice |
| Saved state | Requirement | Device-local bookmark persistence and Saved route |
| Accessibility | Requirements | Semantic landmarks, focus treatment, accessible controls, alt/caption metadata, reduced motion, and automated checks; manual assistive-technology review remains |
| Production realism | Design hypothesis | Published accepted prototype with static content and compatibility routes |

## Accepted deviations from the original PNG references

| Deviation | Reason | Classification |
|---|---|---|
| Device/browser chrome is absent from canonical screenshots | The app specification concerns the web surface, not a mocked phone frame | implementation clarity |
| Real headlines wrap differently and cards grow | Factual copy is not shortened to mimic a generated image | content integrity and responsiveness |
| Topic portrait and crop differ | A retained, attributable licensed image replaced an unverified concept image | licensing |
| Story 01 uses a workflow collage rather than fabricated product UI | The image communicates browser/file/orchestration roles without inventing a Microsoft interface | factual clarity and ownership |
| Physical paper texture is restrained | Flat CSS surfaces preserve contrast, image weight, and rendering stability | accessibility and implementation |
| Reader trust context is a two-cell structure | Separates synthesis provenance from source-reporting provenance | interaction clarity |
| Reader source count is two, not the concept’s illustrative count | The number follows the actual canonical story record | factual content |
| Reader source area is calm and row-based | Prevents source transparency from overpowering article flow | reading hierarchy |
| “What to watch next” and “Key uncertainties” are paired | Makes evidence and uncertainty scannable without adding multiple cards | comprehension |
| Corrections are collapsed when none exist | Accountability stays discoverable without giving an empty state equal weight | interaction clarity |
| Two-column primary stories persist across accepted phone captures | The real headlines remain readable at those widths; one-column fallback exists below 340 px and for large text | responsive implementation |
| Category labels link to Topics rather than filtering the Mosaic inline | Preserves clear destinations in the finite prototype; personalization quality is not falsely implied | scope and interaction clarity |
| Historical `/reference/v2-1` aliases and V2.1 page-title identifiers remain | They preserve validation links and implementation history; V2.2 is the accepted-state documentation name | compatibility |

## Decisions rejected

- generic repeated story cards;
- endless or algorithmically continued feeds;
- Pinterest-style masonry;
- views, likes, trending ranks, votes, or other popularity mechanics;
- a heavy scrapbook treatment throughout the Reader;
- tiny body text or text shrinking to preserve a visual shape;
- decorative treatments on utility controls;
- essential text over busy images;
- one category image reused for topic cover, every card, and Reader hero;
- unlicensed publisher imagery or hotlinks;
- automatic art direction based only on category;
- hidden or nested headline links that compete with bookmark actions;
- an unrelated post-article story feed.

## Remaining open issues

The following are genuine limitations, not concealed commitments:

- usability and comprehension have not been validated with a representative reader study;
- personalization is local preference storage and static recommendation copy, not measured recommendation quality;
- only one accepted V2.2 edition has full presentation metadata;
- category labels on the Mosaic are destinations, not live filters;
- content and licence operations remain manual and need an editorial owner at scale;
- external source failure is not detected in-page; the local synthesis remains, but a failed publisher link can still fail after opening;
- save state changes are visible through the bookmark control, but there is no toast with Undo;
- “updated since read,” archived-edition, low-resolution-image, and material-correction emphasis are not complete V2.2 UI states;
- translations, right-to-left layout, forced-colors mode, large dynamic-type extremes, and physical screen-reader testing need further validation;
- the disagreement comparison does not currently stack at the 340 px breakpoint;
- native install-prompt behavior varies by browser and is not fully represented in screenshots;
- protected route names and the canonical Reader document title retain V2.1 identifiers for compatibility.

## Canonical V2.2 status

> **MoodBoard V2.2 — Implemented Editorial Folio PWA**

Canonical documents:

- `Docs/04_MoodBoard_V1_to_V2.2_Design_History.md`
- `Docs/05_MoodBoard_V2.2_Design_Specification.md`

Canonical images are the twelve files in `artifacts/v2-1-parity/final/`, with the 390 px Mosaic and Reader top/full captures as primary references.

Implementation routes:

```text
/
/story/:slug
/reference/v2-1
/reference/v2-1/story/:slug
/topics
/saved
/profile
/about-sources
/offline
```

Published implementation: <https://moodboard-editorial-folio.noor-tanjim2000.chatgpt.site/>
