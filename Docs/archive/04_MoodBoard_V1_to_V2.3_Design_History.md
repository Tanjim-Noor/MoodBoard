# MoodBoard — V1 to V2.3 design history and decision record

## Purpose

This record preserves the product decisions that led to MoodBoard V2.3 and
explains why the Campus presentation changed. It extends, rather than replaces,
the complete V2.2 record in
[`04_MoodBoard_V1_to_V2.2_Design_History.md`](04_MoodBoard_V1_to_V2.2_Design_History.md).
Older decisions remain binding unless this record explicitly changes them.

The version sequence is:

```text
V1 three-view concept
→ V2 two-view architecture
→ V2.1 Editorial Folio direction
→ V2.2 accepted PWA and Campus corpus
→ V2.3 bounded adaptive editorial presentation
```

## Authority

V2.3 decisions use this order:

1. accepted current behavior and code;
2. V2.2 design specification;
3. V2.2 design history;
4. the supplied V2.3 end-to-end implementation prompt;
5. V2.1 visual references and older concepts.

The prompt named a separate discussion document headed “V2.3 should become an
adaptive editorial system—not a collection of templates.” That document was
not present in the repository or supplied download directory. No behavior was
invented to fill that evidence gap.

## Decisions preserved from V1 through V2.2

### Editorial identity

- MoodBoard remains an authored visual publication, not a conventional feed.
- The Editorial Folio has a finite issue, ordered stories, context, and a real
  colophon.
- Serif display type and sans-serif reading/interface type remain stable.
- Visual expression supports comprehension and source truth.

### Information architecture

- Mosaic and Reader remain the two primary views.
- No intermediate Topic Board returns.
- Story URLs remain direct, refresh-safe, shareable, and offline-capable.
- Returning from a Reader restores the exact Mosaic position.
- The Reader has no bottom navigation or unrelated continuation feed.

### Trust and interaction

- Headline and bookmark remain separate targets.
- Saved state remains device-local under `moodboard:preferences:v1`.
- Sources use descriptive full-width rows.
- Corrections remain visible but secondary.
- Local imagery retains alt text, caption, attribution, rights, and source
  metadata.
- No likes, rankings, reactions, autoplay, authentication, database, or
  infinite feed were added.

### Technical foundation

- Static-first React, strict TypeScript, Vite, React Router, Zod, and Workbox
  remain protected.
- The root Edition 021 and `/reference/v2-1` compatibility surface remain
  unchanged.
- Published content snapshots remain immutable.

## V2.2 problem that motivated V2.3

V2.2 proved the full product contract. It also exposed a presentation limit in
the 12 Campus folios: distinct topics and stories shared the same surrounding
geometry. Color and imagery changed, but topic atmosphere, story hierarchy,
Reader structure, motif, and pacing did not change enough.

The problem was structural repetition, not missing decoration. Adding more
ornaments or one-off pages would have produced fragile special cases. Runtime
generation would have weakened reproducibility, offline behavior, and review.

## V2.3 governing decision

V2.3 adopts:

> Fixed macro-anatomy with variable, content-aware micro-composition.

Every Campus Mosaic keeps navigation, folio identity, topic opener, primary
sequence, one context module, supporting sequence, and colophon. Every Reader
keeps utility navigation, story metadata, editorial opening, story-specific
hero, continuous article, semantic inserts, sources, and corrections.

Within that anatomy, validated metadata may change atmosphere, token choices,
motif, density, rhythm, story variant, image treatment, contextual block, and
Reader inserts.

## Architecture decision

V2.3 separates editorial truth from presentation truth:

```text
immutable V2.2 Campus content and rights records
→ deterministic compatibility adapter
→ editorial-intent model
→ local image-signal analysis
→ reviewed topic themes and story overrides
→ bounded presentation resolver
→ whole-page Folio Composer
→ versioned V2.3 manifest
→ generated design tokens
→ deterministic Campus React rendering
```

No LLM, remote service, random value, or arbitrary CSS generator runs in the
browser. The manifest is generated at build time, validated, committed, and
used across Mosaic, Reader, Saved, refresh, offline, and screenshots.

## Identity layers

V2.3 formalizes four levels:

1. **Brand:** wordmark, type relationship, paper character, navigation,
   source/correction treatment, focus, and interaction language.
2. **Category tendency:** broad editorial tendencies such as analytical,
   practical, celebratory, formal, cultural, or restrained.
3. **Topic atmosphere:** shared canvas, accents, motif, density, rhythm, and
   sensitivity limits for one finite folio.
4. **Story expression:** layout variant, image treatment, contextual block,
   crop, tokens, confidence, and review state for one story.

Category is not a complete theme. Image color is not a page background. Story
type is not permission for unlimited geometry.

## Bounded layout decision

Ten archetypes cover the current corpus:

- image-led clipping;
- text-led coverline;
- documentary note;
- blueprint plate;
- deadline board;
- achievement record;
- partnership document;
- profile portrait;
- timeline strip;
- culture poster.

Shared behavior stays in one card primitive. Geometry changes through tested
variant classes and generated tokens. The Folio Composer prevents adjacent
duplicate variants, limits dominant saturation, keeps four primary and two
supporting stories, and preserves order.

## Reader decision

The Reader remains one calm article, but it is no longer one fixed sequence.
The compatibility adapter converts the existing body, key fact, quote, event,
next-step, uncertainty, and source data into validated semantic blocks.

Current blocks include narrative, heading, quote, key fact, event details,
eligibility, registration, people, achievement, partnership scope,
qualification pathway, next step, uncertainty, and source record. Blocks use
semantic HTML and restrained rules; they do not become a dashboard of cards.

## Color and token decision

Color Expert guidance changed the implementation in three concrete ways:

- reference colors are authored in OKLCH;
- semantic roles sit between palette values and components;
- text, muted text, and focus pairs are measured rather than assumed.

Style Dictionary generates CSS custom properties, JavaScript exports,
TypeScript declarations, and a JSON token manifest from one source. Images may
select between approved primary and secondary accents, but cannot invent a
palette or control the canvas.

## UI and accessibility decision

UI/UX Pro Max guidance reinforced content-first, flat, touch-first
composition. V2.3 uses 44 by 44 CSS-pixel targets, at least 8 px control gaps,
visible focus, no horizontal gesture dependency, responsive image reserves,
bounded body measure, and restrained motion.

The generic font and newsletter recommendations from the skill were rejected
because they conflict with the protected MoodBoard type system and finite
folio product model.

## Editorial override decision

Inference is a proposal, not editorial authority. A versioned override file can
set topic atmosphere, motif, density, story kind, variant, image treatment,
context block, tokens, focal point, confidence, and review state.

All 12 topic atmospheres and the five named proof stories received explicit
overrides. Manual overrides win over inferred values and are protected by unit
tests.

## Rejected approaches

| Rejected approach | Reason |
|---|---|
| Runtime LLM art direction | Non-deterministic, unavailable offline, difficult to review |
| One category color skin | Does not express story meaning or whole-page rhythm |
| Dominant image color as canvas | Risks poor contrast, unstable identity, and misleading emphasis |
| One custom component per story | Does not scale to 70 stories and bypasses shared behavior |
| Unlimited generated layouts | Breaks responsive, accessibility, and screenshot contracts |
| Font changes by topic | Weakens brand continuity and reading stability |
| Decorative Reader for every story | Competes with sustained reading and source trust |
| Editing the V2.2 snapshot | Violates published-snapshot immutability |
| Replacing root V2.1 production | Exceeds the Campus-scoped V2.3 change |

## Accepted implementation deviations

- The existing snapshot is unchanged; V2.3 presentation records live under
  `content/presentation/2026-07-17-v2-3/`.
- Sharp image statistics provide deterministic lightness, chroma, temperature,
  orientation, entropy, and resolution signals. No heavy computer-vision
  service was added.
- The schema supports 11 content kinds. The current corpus resolves to seven
  kinds because it contains announcement-led university content.
- All ten layout variants are exercised after deterministic page balancing.
- Automated axe checks are evidence, not a claim of full accessibility
  compliance.

## V2.3 result

V2.3 migrates 12 topic themes, 70 story presentations, 70 semantic Reader
block sets, 82 image-signal records, and 12 whole-page compositions. Root and
reference routes retain V2.2 behavior. Campus routes now vary topic atmosphere,
story geometry, image treatment, and Reader structure through one validated,
versioned system.

## Rollback decision

V2.3 is isolated. Rollback means reverting the V2.3 presentation, Campus page,
token, script, test, and documentation changes so `CampusPages.tsx` delegates
to the V2.1 reference Mosaic and Reader again. No content snapshot or local
preference migration must be undone.
