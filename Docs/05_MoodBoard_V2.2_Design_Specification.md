# MoodBoard V2.2 Design Specification

## 1. Document purpose and authority

This specification defines the accepted implemented version of the Editorial Folio system: **MoodBoard V2.2 — Implemented Editorial Folio PWA**. It is the preservation and extension reference for future editions, UI work, components, content and image selection, responsive review, accessibility review, and usability testing.

V2.2 is a static-first editorial product, not a newsroom CMS or live news API. “Implemented” means the behavior exists in the current prototype unless a section explicitly labels it **future-required** or **partially implemented**.

When references conflict, use this order:

1. accepted V2.2 screenshots and current rendered application;
2. current components, styles, schemas, and canonical content;
3. this specification;
4. V2.1 gap analysis;
5. V2.1 specification and history;
6. original V2.1 concept PNGs.

Never preserve a screenshot silhouette by clipping, shrinking, or mistranslating new content.

## 2. Canonical references

### Primary 390 px references

![Mosaic top at 390 × 844](../artifacts/v2-1-parity/final/mosaic-top-390x844.png)

![Mosaic full page at 390 px](../artifacts/v2-1-parity/final/mosaic-full-390x844.png)

![Reader top at 390 × 844](../artifacts/v2-1-parity/final/reader-top-390x844.png)

![Reader full page at 390 px](../artifacts/v2-1-parity/final/reader-full-390x844.png)

### Responsive references

- 360 px: [`Mosaic top`](../artifacts/v2-1-parity/final/mosaic-top-360x800.png), [`Mosaic full`](../artifacts/v2-1-parity/final/mosaic-full-360x800.png), [`Reader top`](../artifacts/v2-1-parity/final/reader-top-360x800.png), [`Reader full`](../artifacts/v2-1-parity/final/reader-full-360x800.png).
- 430 px: [`Mosaic top`](../artifacts/v2-1-parity/final/mosaic-top-430x932.png), [`Mosaic full`](../artifacts/v2-1-parity/final/mosaic-full-430x932.png), [`Reader top`](../artifacts/v2-1-parity/final/reader-top-430x932.png), [`Reader full`](../artifacts/v2-1-parity/final/reader-full-430x932.png).

[`Mosaic View V2.1.png`](<Mosaic View V2.1.png>) and [`Reader View V2.1.png`](<Reader View V2.1.png>) are historical concept references. They explain composition intent but are not the current implementation source of truth.

## 3. Product and information model

MoodBoard has two primary views:

```text
Mosaic: scan + contextualise
Reader: read + verify
```

There is no intermediate Topic Board. A headline opens a direct, refresh-safe Reader URL. The Mosaic provides the featured question, four primary stories, a disagreement, two supporting stories, and an end state. The Reader provides original MoodBoard synthesis, evidence context, sources, and correction disclosure.

The edition is finite. It does not continue into an infinite feed, silently reorder itself, or imply a live wire service. The accepted edition has four numbered primary stories plus two supporting stories. Direct legacy story URLs remain readable through a compatibility adapter.

## 4. Core design principles

1. **Editorial Folio.** The page reads as an authored issue, not a grid of interchangeable cards.
2. **Magazine discipline.** Rules, typography, image crops, numbers, and spacing establish hierarchy.
3. **Moodboard composition.** Paper, clipping, tape, diagrams, and varied geometry provide association without obscuring information.
4. **Real-content adaptability.** Components expand for factual headlines, dates, captions, and source names.
5. **Readability over fixed composition.** Text may wrap and modules may grow; text never shrinks or clips to match a reference.
6. **Calm consumption.** The Reader limits major editorial interruptions and removes persistent bottom navigation.
7. **Trust before novelty.** Synthesis, source role, attribution, uncertainty, and corrections are visible and accurately labelled.
8. **Category-sensitive art direction.** Tone changes by story needs, not by decorative stereotypes.
9. **Modular variation without generic repetition.** Behavior is shared; geometry can differ.
10. **Finite attention.** No popularity signals, autoplay, engagement loops, or unrelated continuation.

## 5. Global visual system

### 5.1 Implemented tokens

| Token or family | Value | Use |
|---|---:|---|
| paper | `#f6f1e8` | primary canvas and Reader background |
| ink | `#171715` | primary text and rules |
| muted ink | `#67645d` | secondary metadata |
| rule | `#242420` | editorial separators |
| cobalt | `#1b55c7` | topic paper, stroke, technology identity |
| lavender | `#ded4ef` | Work/research plate |
| green paper | `#d8e4cc` | Education plate |
| pale blue | `#d9e8f5` | Explainer plate |
| coral | `#ee927e` | Culture plate |
| focus | `#ff6b00` | visible 3 px focus outline |

The system uses DM Serif Display for editorial display type and Inter for utility, metadata, and article body text. Serif creates publication hierarchy; sans serif supports sustained reading and interface clarity.

### 5.2 Surface families

- **Editorial surfaces:** warm paper, cobalt cover, lavender, green, pale blue, and coral story fields.
- **Image plates:** local responsive images with explicit crop and focal point; may be full-bleed, monochrome, cutout, or paper-plate.
- **Category plates:** color and composition chosen for the story’s editorial function; never a category-only automatic skin.
- **Utility surfaces:** flat paper, thin rules, predictable icons, no scrapbook decoration.

Corners are generally square. V2.2 uses zero elevation and no decorative card shadow. Thin dark rules create structure. At wide layouts, the app becomes a bounded sheet with a maximum shell width of 60 rem; Reader content is bounded at 52 rem and article body measure at 40 rem.

### 5.3 Editorial marks

The cobalt stroke is a short, irregular-looking editorial underline, never a progress bar. Grid fragments, tape, dotted marks, clipping, and radial publication marks are decorative and hidden from assistive technology. Each section should use only the marks needed for authorship; repeating every mark in every module destroys contrast.

### 5.4 Spacing and controls

Spacing is compact in folio metadata and generous at major section boundaries. Borders separate regions more often than floating gaps. Interactive targets are at least 44 × 44 CSS px. Lucide icons are permitted for familiar utility actions; an icon never replaces an accessible name.

## 6. Editorial image system

> Image selection follows an editorial role and explicit presentation metadata; it is not inferred only from category.

### 6.1 Roles

| Role | Required meaning | Current use |
|---|---|---|
| `topic-cover` | represents the edition-level question | licensed monochrome portrait on cobalt paper |
| `story-card` | represents one story in the Mosaic | all six stories |
| `reader-hero` | represents the individual Reader story | canonical Technology Reader |

A topic-cover image must not become the default Reader hero. A story-card image may also be that story’s Reader hero only when the subject and crop remain exact. Category similarity is insufficient.

### 6.2 Treatments

- **Documentary:** preserves people, place, and event meaning; crop must not distort context.
- **Project-owned illustration:** clearly presented as illustration, never documentary evidence or fabricated product UI.
- **Archive:** displays a visible archive label and year whenever temporal ambiguity is possible.
- **Cutout:** isolates a subject on editorial paper without hiding an informative subject edge.
- **Monochrome:** supports cover or restrained news tone; it must not imply a historical date by itself.
- **Full-bleed:** permitted only when headline and controls remain outside the busy image.
- **Paper-plate:** combines illustration with a category surface when documentary photography is inappropriate.

### 6.3 Required asset record

Every retained image requires:

- stable ID and one or more roles;
- story or topic relationship;
- local master path and generated AVIF/WebP derivatives at supported widths;
- width and height;
- creator, ownership, source type, source page, licence, licence URL, attribution, and retrieval date;
- modifications;
- crop ratio and focal-point percentages;
- treatment mode and paper color where applicable;
- precise alt text, visible caption, and attribution.

No image hotlinking. Publisher imagery cannot be copied because it is convenient. Decorative graphics use empty/hidden semantics. Informative images require alt text that states what the image communicates, not a duplicate headline.

### 6.4 Failure and sensitivity

The implemented renderer uses responsive sources, intrinsic dimensions, lazy loading where appropriate, and focal-position cropping. If loading fails, it replaces the image with a role-labelled “Illustration unavailable” fallback rather than leaving an empty broken-image icon.

For sensitive stories, future editors must review subject dignity, graphic content, location risk, minors, grief, and misleading crop. Warning copy and a non-graphic alternative are future-required when an image could cause harm. V2.2 has metadata for sensitive content in the wider story model but no complete reference-Reader warning treatment.

## 7. Folio system

The folio identifies the edition rather than pretending content is continuously live.

| Element | Mosaic | Reader |
|---|---|---|
| edition | `Edition 021` | `Edition 021` |
| section | `For You` | `For You` |
| count/time | `4 stories` and full edition date | `5 min` for canonical story |
| category/topic | module labels and featured cover | Technology and AI & The Future of Work |
| update | colophon: `Updated 4:30 PM` | story publication date; updated data when applicable |
| end mark | six-story colophon | source and correction ending |

The Mosaic primary count is four even though the visible edition total is six. Supporting World and Culture stories remain outside primary numbering. Dates use semantic `<time>` elements. The colophon must state that the issue ends and may be refreshed when verified context changes.

## 8. Mosaic View specification

### 8.1 Ordered anatomy

The order is fixed:

1. application header;
2. category navigation;
3. recommendation reason;
4. folio line;
5. featured-topic cover;
6. Story 01 Technology;
7. Story 02 Work;
8. Story 03 Education;
9. Story 04 Explainer;
10. Key disagreement;
11. World supporting story;
12. Culture supporting story;
13. edition colophon;
14. bottom navigation.

Changing this order requires an editorial rationale and new responsive/accessibility evidence.

### 8.2 Region contract

| Region | Purpose and visible content | Interaction and accessibility | Resilience and prohibitions |
|---|---|---|---|
| Header | wordmark, source-notes utility, profile utility | banner landmark; named links; 44 px targets | no decorative utility chrome or hidden unlabeled icons |
| Category rail | For You, Tech, World, Culture, Business | named navigation; current state is visually distinct | current non-For You items go to Topics; do not claim inline filtering |
| Recommendation | “Because you follow AI” | labelled region; no action | reason must be truthful; no opaque personalization claim |
| Folio | section, edition, primary count, date | semantic date; linear reading order | wraps before shrinking; never substitutes popularity |
| Topic cover | featured label, title, framing, description, portrait | labelled region and accessible image | topic title and framing grow; no story bookmark or generic card CTA |
| Primary grid | four numbered stories | one headline link plus separate bookmark button per story | no nested controls, duplicate “Read” link, or equalised fixed text height |
| Disagreement | two evidence positions and source labels | labelled region; parallel semantic articles | no vote, winner, sentiment count, or false equivalence wording |
| Support grid | World and Culture stories | direct headline links; dates and image semantics | no continuation beyond two accepted modules in this edition |
| Colophon | terminal title, six-story total, update time, refresh copy, About sources | heading and source-method link | no infinite continuation or disguised recommendation feed |
| Bottom nav | Home, Topics, Saved, Profile | primary navigation; safe area; active state | absent from Reader; labels remain visible |

### 8.3 Featured-topic cover

The cover divides text and imagery. The text side carries the featured label, large serif topic title, cobalt stroke, framing headline, and one orientation sentence. The image side uses the portrait at editorial scale over cobalt paper with grid, tape, dots, and clipping.

DOM reading order remains text before image. Decorative layers do not enter the accessibility tree. The portrait has informative alt text. At narrow widths the split remains, but min-heights and decorative scale reduce. The title side must expand if a translation needs more lines; it must not be absolutely positioned into clipping.

Prohibited: overlaying the full topic title on the portrait, using Story 01 as the cover, adding bookmark/share controls, or inferring a cover from the first story’s category image.

### 8.4 Shared primary-story logic

All four primary variants require: two-digit number, editorial label, headline, date, story-specific image, one direct story link, and one independent bookmark control. The article is semantically coherent even when CSS rearranges its visual pieces. Bookmark state uses “Save story” and “Remove story from saved” labels and persists locally.

There is no separate read-state indicator in V2.2. Future read-state work must not add visual noise equal to the story number or headline.

### 8.5 Technology variant

Technology is image-led with cobalt identity. The workflow illustration occupies the dominant plate and communicates browser, file, folder, and orchestration nodes without logos or fabricated product screens. Number and category remain distinct from the image. The headline grows below/alongside the plate according to the accepted geometry. Bookmark remains an independent utility target.

Use this variant for a technology story only when an image-led workflow or object relationship is the best explanation. Do not use it automatically for every Technology & AI item.

### 8.6 Work variant

Work uses lavender paper and a research/document composition. Text hierarchy leads; the calendar and note plate supports evidence. Its geometry must remain visibly different from Technology. This treatment suits trials, schedules, employment studies, and policy documents when the evidence object is more useful than a generic office photograph.

### 8.7 Education variant

Education uses a documentary photograph and muted green paper. The tone is human-centred and restrained. Crops must preserve the relationship between people and learning context, especially when children or vulnerable groups are depicted. No playful annotation may point at a person.

### 8.8 Explainer variant

Explainer uses pale-blue paper and conceptual or diagrammatic imagery. It signals interpretation: exposure is not identical to job loss. Labels and image treatment must not imply a new event photograph. Use for mechanisms, distinctions, timelines, or causal explanation, not merely because a story has no photograph.

### 8.9 Key disagreement

Both positions receive equal editorial weight: descriptor, evidence statement, interpretation text, and source label. A central rule and VS marker make the comparison legible. “VS” means competing interpretations, not a poll.

The current implementation remains two columns at the tested widths. Future translated or very-large-text editions must add a stacked layout if readability or overflow requires it; the semantic order is position one followed by position two. Source IDs must resolve to retained source records.

### 8.10 World support

World uses documentary restraint, neutral paper, a grayscale image, category, headline, date, and visible archive status. Any archive image must state its year next to the module and in the caption metadata. It must never imply that a past photograph depicts the current event.

### 8.11 Culture support

Culture may use coral paper, still life, collage, and one playful annotation. The accepted module uses generic Y2K accessories without copied logos. The headline remains on a solid readable surface; expression cannot become text-over-image clutter.

### 8.12 Colophon

The colophon includes “End of today’s edition,” `6 stories • Updated 4:30 PM`, refresh copy, About sources, publication marks, and sufficient terminal spacing above the fixed navigation. It is a product boundary, not decoration.

## 9. Reader View specification

### 9.1 Ordered anatomy

1. utility navigation and reading progress;
2. publication folio;
3. category, topic, and date metadata;
4. headline;
5. cobalt stroke;
6. standfirst;
7. trust/context metadata;
8. hero image plate;
9. caption and attribution;
10. article prose;
11. pull quote;
12. subheading;
13. key fact;
14. continued prose;
15. What to watch next;
16. Key uncertainties;
17. source-transparency header;
18. source rows;
19. correction and accountability disclosure.

### 9.2 Region rules

| Region | Implemented treatment | Interaction/accessibility | Content rule |
|---|---|---|---|
| Utility header | sticky flat paper; back, wordmark, save, share, overflow; progress line | named buttons/links; progress has a reading label | no bottom navigation or decorative tape |
| Folio | compact uppercase edition/section/read time | text remains selectable and ordered | wraps; no false “live” marker |
| Functional metadata | category, topic, publication date | semantic date | updated status shown only from content data |
| Opening | large serif headline, cobalt stroke, serif-weight standfirst | one page H1 | no image-overlay headline; never truncate |
| Trust pair | MoodBoard synthesis/source count and edited-for-context note | plain text, not a certification badge | count derives from resolved source IDs |
| Hero | story-specific local responsive image | exact alt; visible caption/credit | illustration must be labelled as such |
| Body | single sans-serif column with serif drop cap | semantic paragraphs and H2s | original synthesis; no copied full article |
| Pull quote | one strong quotation interruption | blockquote and source label | maximum one canonical pull quote; source ID required |
| Key fact | one compact complementary block and evidence anchor | `aside`/complementary semantics; link to sources | one fact; source IDs required |
| Outlook | paired watch-next and uncertainties lists | labelled region and real lists | concise, distinct, evidence-aware |
| Sources | header, count, full-width rows | descriptive external-link names, new tab with safe relationship | publisher, title, role, date required |
| Corrections | collapsed secondary disclosure | native details/summary and method link | material corrections need stronger future treatment |

### 9.3 Article rhythm

Body measure is capped at 40 rem. Body text uses Inter with generous line height and paragraph spacing. The first paragraph may use a serif drop cap. Subheadings create argument structure, not visual filler.

The canonical rhythm permits two major editorial interruptions: one pull quote and one key fact. The outlook pair is a concluding evidence structure, not another set of article cards. Do not wrap every paragraph, add a floating related-story module, or append unrelated continuation.

Long headlines increase opening height. Short headlines retain whitespace rather than being enlarged without limit. Standfirsts should state the story’s real distinction in one or two compact paragraphs, not repeat the headline.

### 9.4 Source and correction model

The canonical Reader resolves two **official** Microsoft Research sources. Other stories may use official, primary-document, independent-reporting, analysis, research, local-reporting, or expert-commentary roles as allowed by the schema. Role labels describe provenance, not truth scores.

Each source row displays sequence number, publisher, title, role, date, and an external-link affordance. External sources are not precached. Offline or failed source pages do not erase the local MoodBoard synthesis. V2.2 does not actively test a publisher URL at click time; a future failed-source state should preserve the row, explain the failure, and offer copied URL/retry without claiming removal.

Corrections remain discoverable after sources. When no correction exists, a collapsed disclosure states that fact as of the edition date. A future **material correction** must surface near the opening metadata, describe what changed and when, preserve the prior record, and repeat the detail in the correction section. Silent replacement is prohibited.

## 10. Shared interaction model

| Interaction | Contract |
|---|---|
| Mosaic → Reader | one headline link per module opens `/story/:slug` |
| Reader → Mosaic | Back restores exact saved Mosaic scroll when entered from Mosaic; otherwise falls back to `/` |
| Bookmark | separate button toggles device-local saved ID; state persists and appears in Saved |
| Share | uses native share when available, clipboard fallback otherwise, then a screen-reader status message |
| Sources | descriptive external links open the original page in a new tab |
| Category navigation | For You returns to `/`; accepted other labels route to `/topics` |
| Bottom navigation | Home, Topics, Saved, Profile; present on Mosaic/secondary shell, absent in Reader |
| Utility overflow | provides source and correction anchors; it does not hide the core back/save/share actions |

The bookmark must never be nested inside the headline link. Clicking an image may not create a second ambiguous story target unless its accessible behavior is deliberately specified.

Preferences use the backward-compatible `moodboard:preferences:v1` local record for saved, followed, hidden, category, text scale, reduced motion, and Mosaic scroll positions. No account or public profile is implied.

## 11. Content and presentation architecture

Editorial meaning and visual treatment are separate validated layers:

```text
story/source/topic content
+ edition order
+ explicit StoryPresentation
+ role-specific ImageTreatment
→ component variant
→ accessible responsive rendering
```

`StoryPresentation` selects a discriminated `mosaicVariant`: `technology`, `work`, `education`, `explainer`, `world-support`, or `culture-support`. It resolves story-card and optional Reader assets by ID and may define accent/composition metadata. Image treatment specifies role, crop ratio, focal point, rendering mode, paper color, caption, attribution, and decorative layers.

Explicit presentation overrides win. The compatibility adapter supplies a bounded fallback for legacy stories based on content type, sensitivity, category, evidence type, headline length, and orientation. Fallback is continuity protection, not automatic art direction for a new flagship edition.

Reusable behavior—linking, saving, dates, image fallback, semantics—belongs in shared primitives. Visual composition may remain variant-specific. A new variant requires a distinct editorial need, schema addition, component/CSS support, accessibility review, and responsive screenshots.

## 12. Future-edition migration contract

This section is the canonical workflow for migrating any future news category or story type.

### 12.1 Intake package

For each story, editors provide:

1. stable ID and slug;
2. category and one or more topic IDs;
3. status: published, developing, updated, or corrected;
4. headline, standfirst, scan summary, and original MoodBoard body blocks;
5. publication/update dates and reading time;
6. reason-for-inclusion copy;
7. source IDs, with publisher, title, URL, role, and date;
8. optional source-backed pull quote and key fact;
9. What to watch next and Key uncertainties;
10. sensitive-content and correction notes;
11. presentation variant and explicit image roles;
12. complete image provenance and treatment metadata.

The edition record then defines featured topic, exactly four primary IDs for the current folio pattern, two supporting IDs, disagreement positions/source IDs, update time, and colophon copy. A different count is a product change requiring a new specification review, not a data-only update.

### 12.2 Variant-selection decision table

| Editorial need | Prefer | Do not infer from |
|---|---|---|
| workflow, tool relationship, product mechanism | Technology image-led or a future explicit mechanism variant | category label alone |
| trial, survey, schedule, labour evidence | Work/research plate | any office story |
| people, institutions, community effect | Education/documentary pattern or future documentary variant | age or geography stereotype |
| mechanism, distinction, forecast interpretation | Explainer | absence of photography |
| serious current event with valid documentary image | World-support restraint or a future primary documentary variant | “World” as a color theme |
| arts, fashion, media, design object | Culture-support expressive plate | permission to reduce legibility |

Politics, health, science, climate, business, sport, local news, and entertainment are not forced into category skins. Editors first determine evidence type, temporal status, sensitivity, image truth, and reading task. If an existing variant communicates those needs without distortion, it may be explicitly selected. Otherwise create and validate a new variant. Examples are guidance, not implemented mappings:

- science research may use research-document or explainer logic;
- health and disaster stories generally require documentary restraint and sensitivity review;
- finance may use research/explainer logic but must avoid decorative charts that imply unsupported precision;
- sport may need an action/documentary variant with event-specific rights;
- climate may alternate between documentary evidence and diagrammatic explanation;
- local reporting must preserve place context and locally appropriate attribution;
- entertainment may use expressive Culture logic only when the story’s evidence and tone allow it.

### 12.3 Text-resilience review

No hard character limit may be used to force layout. Before acceptance, test:

- short and long headlines;
- multi-line labels and source names;
- body subheadings, lists, and standfirsts;
- date/role combinations;
- large-text preference and 200% browser zoom;
- representative translation expansion;
- missing pull quote or key fact where schema permits.

Headline editing may improve clarity, but cannot remove a factual qualifier merely to reduce a line. Components grow in block direction; fixed heights cannot conceal overflow.

### 12.4 Image and rights review

Confirm the image represents the story, its time, and its role. Verify licence at the source page, save local master, record creator/licence/retrieval/modifications, define crop/focal point/alt/caption, generate derivatives, and inspect every rendered role. Archive and illustration status must be visible. If no suitable image exists, use a designed text/diagram plate or text-only composition; never hotlink or use an unverified screenshot.

### 12.5 Source and correction review

Every factual story needs source records appropriate to the claim. A vendor announcement must not be framed as independent confirmation. Developing stories require status and uncertainty language. Conflicting sources should be represented in synthesis/disagreement, not collapsed into false certainty. Corrections append history; frozen snapshots are never silently edited.

### 12.6 Edition acceptance checklist

- content and presentation schemas parse;
- IDs, slugs, topics, sources, images, and edition references resolve;
- four primary and two supporting stories are unique;
- all story images are local and role-correct;
- no topic-cover/Reader-hero misuse;
- licences and visible attributions are complete;
- source counts match rendered trust/source areas;
- story order and disagreement are editorially approved;
- Mosaic and Reader pass narrow, large-text, keyboard, offline, and direct-route checks;
- visual screenshots show no clipping, accidental repetition, or generic continuation;
- a new dated snapshot is created for promoted editorial changes; frozen snapshots remain byte-unchanged.

## 13. Responsive specification

| Width/state | Mosaic | Reader |
|---|---|---|
| 320 px | primary/support grids become one column at the 340 px rule; topic cover reduces heights; no horizontal overflow | single column; trust/outlook pairs stack at 340 px; sources wrap |
| 360 px | accepted two-column primary/support composition; compact split cover; fixed safe-area nav | single column; large headline wraps naturally; full-width hero and source rows |
| 390 px | canonical standard-phone composition | canonical standard-phone composition |
| 430 px | two columns with more measure; same content order | single column with more headline/body breathing room |
| 768 px | maximum two Mosaic columns inside expanding sheet | bounded single Reader column; body measure remains controlled |
| large-text preference | primary/support grids force one column; text grows | type grows; body remains single column; no clipping |
| 60 rem+ | bounded, bordered editorial sheet | bounded Reader shell and 40 rem body measure |

The bottom navigation remains fixed with safe-area inset padding and adequate terminal spacing. The Reader header remains sticky and its progress line updates with reading position. Source rows wrap metadata rather than overflowing. Images use explicit aspect/crop behavior and focal position.

Decorative detail may reduce in scale or density at narrow widths. Information, labels, attribution, and controls may not disappear. **Never shrink text to preserve the composition.**

## 14. Accessibility requirements

- Preserve DOM reading order independent of visual grid placement.
- Use one page H1 and hierarchical H2/H3 headings.
- Use links for navigation and buttons for state changes.
- Maintain separate, named headline and bookmark targets.
- Keep source links descriptive, including publisher and role in the accessible name.
- Hide tape, strokes, grids, dots, arrows, and publication marks from assistive technology.
- Maintain minimum 44 × 44 CSS px touch targets.
- Preserve the 3 px orange focus indicator and keyboard-visible skip link.
- Never encode category, archive, status, or selection by color alone.
- Provide exact alt text, captions, and visible attribution for informative imagery.
- Honour operating-system reduced motion and the local Reduce motion preference.
- Avoid essential animation; progress changes may be instantaneous under reduced motion.
- Support browser zoom and large text without horizontal scrolling or clipped prose.
- Announce share-result status without forcing visual interruption.
- Use native details/summary semantics for secondary disclosure.

Automated axe and responsive checks are evidence, not a universal compliance claim. Physical VoiceOver/TalkBack, forced-colors, native Safari/Firefox zoom, and representative user testing remain required release work for a broader production claim.

## 15. Content resilience

| Condition | Required behavior | V2.2 state |
|---|---|---|
| long/short headline | grow or retain whitespace; never ellipsize essential text | implemented |
| translation | allow expansion and retest composition | future-required |
| right-to-left | mirror directional layout/marks where semantic; preserve numerals and source order | future-required/unvalidated |
| missing image | role-labelled fallback with layout stability | implemented |
| low-resolution image | reject, use smaller non-upscaled treatment, or text plate | future-required editorial state |
| text-only story | valid authored plate, not an empty image frame | future-required variant |
| developing story | visible status, update time, uncertainty | data implemented; reference support story uses developing status, fuller Reader emphasis partial |
| correction | retained disclosure and method | basic no-correction state implemented; material correction emphasis future-required |
| sensitive content | dignified crop, warning/alternative where needed | metadata exists; complete UI future-required |
| archive image | visible archive label/year and truthful caption | implemented for World support |
| conflicting sources | balanced synthesis or disagreement with source labels | implemented at edition disagreement level |
| failed external link | retain local synthesis and source record; offer failure guidance | local resilience implemented; active failure UI future-required |
| old edition | keep immutable snapshot and explicit edition/date | architecture implemented; full archive-navigation UI partial |
| offline | cached local edition/Reader/Saved remain; external pages need network | implemented |

## 16. PWA and offline design behavior

MoodBoard is installable in standalone portrait mode. Same-origin folio assets are precached; external source pages are not. Safe areas protect header/nav content. The current edition, direct Readers, saved stories, local illustrations, and Offline route remain available after caching.

A network-status notice points to offline information. PWA update availability appears as a compact toast with an explicit Refresh action; update activation is not forced mid-reading. Offline-ready status may also be announced. Loading uses a lightweight route fallback. Images reserve intrinsic space and use browser loading plus a failure fallback; there is no bespoke shimmer skeleton in V2.2.

Do not claim an external source is available offline. Do not interrupt the Reader with an install prompt or automatic refresh.

## 17. System-state matrix

| State | Status | Required visible behavior |
|---|---|---|
| route loading | implemented | concise loading fallback; no blank app shell |
| image loading | partial | intrinsic space/browser loading; custom placeholder not implemented |
| offline | implemented | status notice, Offline route, cached local content |
| missing image | implemented | “Illustration unavailable” role fallback |
| save confirmation | partial | icon/accessible label and Saved list update; no toast |
| undo save/remove | future-required | temporary undo without losing current reading position |
| Empty Saved | implemented | clear empty message and return-to-edition link |
| failed source | future-required | keep citation, explain failure, retry/copy URL |
| corrected | partial | correction schema and disclosure; material opening treatment required |
| updated since read | future-required | compare saved last-read timestamp with story update; explain change |
| archived edition | partial | immutable dated data and archive labels exist; archive browsing/status UI incomplete |
| PWA update | implemented | non-blocking toast and explicit Refresh |
| no matching category/topic | implemented on Topics search | live-region result area and clear no-match copy |
| no category stories in a future edition | future-required | explain empty category and return to current edition; never show a fake feed |

## 18. Motion principles

Motion is functional and restrained. Reading progress may transition subtly; state changes must remain understandable without animation. No parallax, auto-scrolling collage, pulsing engagement badge, or decorative entrance sequence is permitted. Reduced-motion settings disable nonessential transitions, animations, and smooth scrolling.

## 19. Preservation rules

Future work must preserve:

1. two-view Mosaic/Reader architecture;
2. direct story URLs and exact return behavior;
3. Editorial Folio page-level authorship;
4. finite edition and explicit colophon;
5. featured-topic cover separate from Story 01;
6. four numbered, visibly varied primary stories for this canonical pattern;
7. category-sensitive, evidence-sensitive art direction;
8. real content, source roles, uncertainty, attribution, and corrections;
9. explicit topic-cover, story-card, and Reader-hero roles;
10. local licensed/project-owned assets and no hotlinking;
11. calm Reader with continuous single-column prose;
12. no more than one pull quote and one key fact as major canonical body interruptions;
13. full-width source rows and visible external-link meaning;
14. secondary correction disclosure when no material correction exists;
15. maximum two Mosaic columns and responsive reflow;
16. no text shrinking, clipping, or essential ellipsis;
17. separate semantic story-link and bookmark targets;
18. no generic or infinite feed;
19. no popularity mechanics or social proof counters;
20. no unlicensed, misleading, or temporally ambiguous imagery;
21. no decorative treatment around utility controls;
22. accessible labels, focus, touch targets, reduced motion, and semantic order;
23. backward-compatible local preferences and direct legacy stories;
24. immutable frozen snapshots and validated new dated snapshots;
25. offline local synthesis without false offline-source claims.

## 20. Known limitations

- Only one edition has complete accepted V2.2 presentation metadata and screenshots.
- The recommendation line does not represent evaluated personalization quality.
- Mosaic category labels route to Topics rather than filtering the current issue.
- Save has no toast/Undo; failed external sources have no detected failure state.
- Material correction, updated-since-read, text-only, low-resolution, and archive-browsing states need further design.
- Right-to-left, translation expansion, forced colors, extreme dynamic type, and physical assistive-technology testing remain.
- The disagreement stays two columns below the primary-grid stacking breakpoint.
- Image licensing/content operations are manual and require continuing editorial governance.
- Historical protected-route names, artifact paths, and the canonical Reader browser title retain V2.1 identifiers for compatibility.
- The prototype is a static editorial synthesis, not a production newsroom, live feed, or automated publication pipeline.

## 21. Canonical V2.2 variant

> **MoodBoard V2.2 — Implemented Editorial Folio PWA**

Reference files:

```text
Docs/04_MoodBoard_V1_to_V2.2_Design_History.md
Docs/05_MoodBoard_V2.2_Design_Specification.md
artifacts/v2-1-parity/final/mosaic-top-390x844.png
artifacts/v2-1-parity/final/mosaic-full-390x844.png
artifacts/v2-1-parity/final/reader-top-390x844.png
artifacts/v2-1-parity/final/reader-full-390x844.png
```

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

Published reference: <https://moodboard-editorial-folio.noor-tanjim2000.chatgpt.site/>
