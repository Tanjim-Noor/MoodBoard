# MoodBoard V2.3.4 design specification

## Product architecture

- Preserve React, strict TypeScript, Vite, React Router, Zod, and Workbox.
- Preserve two primary views: Mosaic and Reader.
- Preserve finite folios: topic opener, four primary stories, context spread, two supporting stories, and colophon.
- Preserve mandatory approved local media for every story card and Reader opening.
- Preserve protected production and historical routes.

## Art-direction data

`ArtDirectionBrief` records the reading goal, subject priority, emotional register, density, source form, embedded-text risk, image role, reference family, desired Reader calmness, and human status.

`ArtDirectionTreatment` records the family, option, silhouette, image placement, scale, mask, tone, surface, embedded-text policy, breakpoint composition, rationale, and review state. The generated manifest contains 70 stories × 3 options = 210 records.

## Reference families

1. Documentary Statement
2. Portrait-Led Profile
3. Achievement Record
4. Qualification Pathway
5. Deadline and Opportunity
6. Culture Poster
7. Technical Blueprint
8. Evidence and Document

Each family has one protected reference route and golden story. Families guide quality; they are not universal templates.

## Options and promotion

- Restrained reduces motifs and image dominance.
- Balanced combines expressive hierarchy with stable reading rhythm.
- Expressive increases scale contrast and compositional tension within the same accessibility contract.

Balanced is the selected review candidate. No option is promoted to `/campus` without explicit human acceptance.

## Folio Composer

- Use no primary silhouette more than twice.
- Vary adjacent silhouettes and image placement.
- Reject an all-images-at-top folio.
- Reject adjacent dense-poster fragments.
- Use one high-impact moment and follow it with calm.
- Keep the topic opener distinct from Story 01.
- Keep supporting stories quieter and Readers calmer.

## Visual system

The layer uses warm paper, deep ink, cobalt, coral, and lavender OKLCH tokens. It preserves readable contrast, visible focus, 44 px interaction targets, reduced-motion behavior, and one-column fallback. Typography may wrap; text may never be clipped or shrunk to preserve composition.

## Review routes

- `/review/v2-3-4/reference/:family`
- `/review/v2-3-4/folio/:option`
- `/review/v2-3-4/reader/:storySlug/:option`

## Additive public routes

- `/campus-v2`
- `/campus-v2/:topicSlug`
- `/campus-v2/story/:slug`

These routes use the balanced V2.3.4 treatment without review diagnostics. The original `/campus` route family retains the first-published V2.2 implementation from commit `b15c071dcb68c4d89ac6e18897de9aa1f28a0845`, and both versions are linked together as “Campus” and “Campus V2”.

The root edition-category rail is the shared public navigation contract on `/`, `/campus`, and `/campus-v2`. All three routes use the same order, labels, typography, spacing, underline treatment, and horizontal overflow behavior; only the active item changes.

## Validation

Run `npm run validate:v2.3.4`. The gate covers deterministic generation, schema and Composer checks, content/media validation, TypeScript, lint, formatting, unit, browser, accessibility, visual evidence, and production build. Human visual acceptance and publication approval remain separate.
