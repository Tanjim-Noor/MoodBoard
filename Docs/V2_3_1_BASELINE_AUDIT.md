# MoodBoard V2.3.1 baseline audit

## Scope and authority

This audit tests the supplied `MoodBoard_V2.3_UI_UX_Implementation_Review.md` against the committed V2.3 implementation on branch `codex/moodboard-v2-3-adaptive-folio`, commit `1b3fe07`.

Authority order:

1. current rendered Campus routes and computed layout;
2. committed React, CSS, tokens, presentation metadata, and immutable content;
3. fresh V2.3 screenshots under `artifacts/v2-3-1/baseline/`;
4. accepted V2.2 screenshots under `artifacts/v2-2-university/final/`;
5. the supplied review and remediation prompt.

The review is treated as a hypothesis set, not as implementation authority.

## Frozen technical baseline

| Item | Result |
|---|---|
| Branch and commit | `codex/moodboard-v2-3-adaptive-folio` at `1b3fe07` |
| Package manager | npm 11.3.0 |
| Runtime | Node.js 22.22.3 |
| Release command | `npm run validate:v2.3` |
| Unit/component tests | 25 passed |
| Playwright tests | 58 passed |
| Content | 42 root stories and 70 Campus Readers across 12 folios validated |
| Images | 392 responsive derivatives and four app icons generated from 98 sources |
| V2.3 presentation | 12 themes, 70 stories, 12 compositions, and 82 image signals validated deterministically |
| Required screenshots | 20 passed the V2.3 existence gate |
| Known build warning | Campus data chunk is larger than 500 kB after minification |

The baseline gate passed uninterrupted on 17 July 2026. Passing proves route, schema, build, accessibility-automation, and screenshot-contract health. It does not prove visual acceptance.

## Fresh evidence

Current V2.3 baseline captures:

- `artifacts/v2-3-1/baseline/mosaic-top-{320x568,360x800,390x844,430x932,768x1024}.png`;
- `artifacts/v2-3-1/baseline/mosaic-full-{320x568,360x800,390x844,430x932,768x1024}.png`;
- `artifacts/v2-3-1/baseline/reader-top-{320x568,360x800,390x844,430x932,768x1024}.png`;
- `artifacts/v2-3-1/baseline/reader-full-{320x568,360x800,390x844,430x932,768x1024}.png`.

Accepted V2.2 comparison captures:

- `artifacts/v2-2-university/final/mosaic-{360x800,390x844,430x932}.png`;
- `artifacts/v2-2-university/final/reader-{360x800,390x844,430x932}.png`.

## Measured first-viewport evidence

Measurements use the live development route and browser-computed boxes.

| View | Measured result | Product impact |
|---|---|---|
| Mosaic 360 x 800 | top rail is 119 px high; topic copy begins at 296 px and ends at 741 px; topic image begins at 741 px; Story 01 begins at 999 px | navigation wraps; no useful editorial visual or story appears before the fixed navigation |
| Mosaic 430 x 932 | topic opener begins at 242 px and ends at 971 px; image begins at 680 px; Story 01 begins at 971 px; fixed navigation begins at 868 px | image is compositionally cut at the fold; no story begins in the first viewport |
| Mosaic 768 x 1024 | split opener is 700 x 624 px; image pane is 322 x 620 px; Story 01 begins at 866 px | a 905 x 547 landscape source is forced into a tall pane; story row begins behind the fixed-navigation region |
| ACCA Reader 320 x 568 | document scroll width is 315 px against a 305 px client width; H1 is 41.6 px and 168 px tall; opening is 543 px tall | small horizontal overflow exists; brand diamond drops under wordmark; trust begins at the fold |
| ACCA Reader 430 x 932 | trust grid remains one column and 118 px high; contained poster occupies 279 px plus caption | trust and source poster consume excessive opening height |
| ACCA Reader 768 x 1024 | H1 is 76.8 px and 226 px tall; poster is 676 x 507 px; article block measure is 686 px; source H2 is 53.76 px | headline, source document, reading measure, and source ending are too dominant |

The current ACCA Reader exposes five high-emphasis blocks before sources. Its manifest contains eleven rendered block records because the compatibility adapter appends event, pathway, people, next-step, and uncertainty records without a visual interruption budget.

## Issue ledger

| ID | Review status | Severity | Visible symptom | Actual cause | User/product impact | Experiment |
|---|---|---:|---|---|---|---|
| B01 | Confirmed | P0 | Campus shell is pale blue from header through bottom navigation | `.v23-shell` owns `--v23-canvas`; header and bottom navigation explicitly mix that topic canvas | brand shell, Campus identity, and topic atmosphere collapse into one institutional field | compare neutral paper shell with a 4–6% Campus tint shell |
| B02 | Confirmed | P0 | 360 px top navigation wraps `Saved` to a second line | four 44 px targets plus padding and 8 px gaps sit in a wrapping flex rail | slower discovery and broken navigation hierarchy | compare two-scope rail with three-scope rail; keep global destinations only in bottom navigation |
| B03 | Confirmed | P0 | `Topics` and `Saved` appear in both top and bottom navigation | Mosaic JSX mixes editorial scopes and global destinations | duplicate hierarchy and extra vertical cost | remove duplicate global links from top rail |
| B04 | Confirmed | P1 | folio selector consumes a full band | `<details>` owns a separate 44 px row below the rail | archive control delays current edition | compare selector integrated with folio line against compact standalone selector |
| B05 | Confirmed | P0 | recommendation and folio metadata form two administrative rows | `.v23-folio-intro` is a two-row grid with 1 rem block padding | trust information reads like records metadata | merge provenance and edition identity into one compact publication header |
| B06 | Confirmed | P0 | atmosphere, rhythm, and motif diagnostics are customer-visible | React prints `theme.atmosphere`, `theme.rhythm`, and `theme.motifFamily` | interface resembles an authoring preview | remove from customer DOM; retain manifest and review diagnostics |
| B07 | Confirmed | P0 | opener dominates 360 and 430 first viewports | two display headings, full description, diagnostic `dl`, responsive padding, and a 16 rem visual minimum stack vertically | no story discovery before fold | compare compact split and layered horizontal opener with edited orientation copy |
| B08 | Confirmed | P0 | 768 topic photo is a tall crop and grid crosses people | fixed 1.08/0.92 split, 28 rem image minimum, universal 50/50 focal point, `cover`, and motif overlay over the image | ceremony meaning and subject integrity weaken | role-specific wide crop; shorter 55/45 split; move motif behind or outside human photo |
| B09 | Confirmed | P0 | cards are dense and variants feel mechanically reordered | shared primitive always renders context label, full headline, paragraph summary, footer, and media; CSS mostly changes order, borders, and media height | slow scanning; visual system feels generated | compare four/five refined card families using concise scan headlines and optional one-line context |
| B10 | Confirmed | P0 | card images behave like attachments or footers | `.v23-story-card__footer` uses `margin-top: auto`; several variants place a short media slot after variable copy | headline and image lack editorial relationship | define image/text proportions and row-level optical anchors; remove default paragraph summary |
| B11 | Confirmed | P0 | full posters are unreadable in small cards | image records classify ACCA, MUBA, prompt, and TEDx only as generic publisher media with `roles`; no asset class exists; derivatives use `contain` | source fidelity is preserved but visual communication fails | add asset taxonomy, poster restrictions, text-first/crop policy, and full original-record placement |
| B12 | Confirmed | P0 | ACCA full poster dominates Reader opening with blank bands | story card and Reader share `apu-image-acca`; override uses `paper-plate`; hero is fixed 4:3 and treatment forces `contain` | repeated headline/details, weak article opening | compare route/pathway editorial hero against speaker/programme crop; move original poster before sources |
| B13 | Confirmed | P1 | large `Key context` is generic source policy | immutable edition interlude contains source/correction caution and renderer treats it as major editorial context | context block adds little topic understanding | add presentation-layer topic context derived from six story purposes; keep generic policy in colophon/About |
| B14 | Confirmed | P1 | supporting poster cards remain visually noisy | supporting cards hide summary but retain full poster media and variant decoration | folio ends with brochure thumbnails | use concise scan headline plus one crop/detail or text-first plate |
| B15 | Confirmed | P1 | colophon is another dominant feature panel | H2 uses up to 5.5 rem and 9 vw inside a strong dark field | terminal state competes with opener | reduce display tier and vertical padding while retaining finite ending |
| B16 | Confirmed | P0 | 320 Reader diamond drops below wordmark | `.v23-reader-wordmark` is block-level with normal white-space in a compressed three-column header | visible brand defect | make non-wrapping inline-flex brand group and reserve center width |
| B17 | Confirmed, stronger than review | P0 | 320 Reader has 10 px horizontal overflow | header actions plus grid gap exceed available client width; later content also inherits full-width boxes | violates required reflow contract | tighten header grid and gutters without reducing 44 px targets |
| B18 | Confirmed | P0 | Reader opening is administrative and tall | two wrapping metadata rows, long H1, long standfirst, stacked trust cells, and poster hero | useful article content starts late | compress metadata, add length roles, shorten display standfirst, use truthful compact trust copy |
| B19 | Confirmed | P1 | 768 H1 reaches 76.8 px and source H2 reaches 53.76 px | both use viewport-heavy `clamp()` roles without content-length classification | terminal hierarchy competes with story and wastes space | explicit short/long headline roles and smaller source tier |
| B20 | Confirmed | P0 | Reader becomes checklist/form | adapter appends Key Fact, Event Details, Eligibility, Registration, Pathway, People, Next Step, and Uncertainty; renderer gives most their own rules/sections | article continuity and calmness decline | introduce consolidated practical-action and paired-conclusion blocks while preserving facts |
| B21 | Confirmed | P1 | 768 article measure is 686 px | token is `68ch`, but the current font's `ch` width makes the rendered column broader than intended | sustained reading measure is too wide | constrain with both `ch` and absolute max width |
| B22 | Confirmed | P1 | source ending is theatrical | display H2 scales to 4 rem and source count is a 2.8 rem ornament | source truth competes with H1 | compact heading, inline count, same descriptive source row |
| B23 | Partially confirmed | P1 | ten schema variants exist, but not all are equally useful in production | schema support is sound; Composer exercises all ten to prove coverage | deleting schema support would weaken fallback flexibility | retain schema support but select approximately five refined visual families for accepted Campus composition |
| B24 | Rejected as a global rule | P2 | review implies every image needs a manually designed derivative | many documentary photos already communicate well with approved role crops | universal hand-designed derivatives would not scale across 82 records | require manual role review for posters, people, ceremonies, low resolution, and sensitive/archive assets; allow validated automatic crops for low-risk documentary images |

## Root-cause map

```text
topic canvas applied at shell root
  -> blue utilities and navigation

four mixed-purpose links + wrapping flex
  -> two-line 360 rail
  -> duplicated global destinations

separate selector + two-row folio intro + verbose opener
  -> first story at 999 px on 360

generic asset metadata + one focal point + contain derivatives
  -> unreadable card posters
  -> letterboxed Reader hero
  -> same crop reused across roles

compatibility adapter appends every available semantic record
  -> five strong inserts and eleven ACCA records
  -> form-like Reader rhythm
```

## Experiments required before promotion

1. Neutral shell versus restrained Campus-tint shell.
2. Two-scope top rail versus three-scope top rail.
3. Compact split opener versus layered horizontal opener.
4. Integrated card crop versus text-first poster card.
5. ACCA route/pathway hero versus speaker/programme crop.
6. One consolidated practical module versus two-tier details plus registration.
7. Compact source heading with inline count versus compact heading with count beside the source row.

Experiments must preserve 44 px targets, direct routes, semantic source rows, factual text, no Reader bottom navigation, reduced motion, Saved compatibility, and deterministic metadata.
