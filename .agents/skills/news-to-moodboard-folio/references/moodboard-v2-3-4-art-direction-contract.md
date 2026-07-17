# MoodBoard V2.3.4 art-direction import contract

## Scope and state

- Apply this contract after the V2.3.3 mandatory-image contract succeeds.
- Keep published snapshots, protected routes, prior documents, and prior artifacts immutable.
- Build new art direction as a review candidate. Never infer human visual acceptance or publication approval from engineering validation.

## Story brief

Create one `ArtDirectionBrief` per story from the normalized evidence. Record the story goal, subject priority, emotional register, information density, source format, visual content, embedded-text risk, preferred image role, reference family, desired Reader calmness, and human-review status.

Resolve exactly one of these reference families:

- `documentary-statement`
- `portrait-led-profile`
- `achievement-record`
- `qualification-pathway`
- `deadline-opportunity`
- `culture-poster`
- `technical-blueprint`
- `evidence-document`

Do not resolve a family from category or poster colour alone. Use the reading task, named subject, evidence type, and action the story asks of the reader.

## Treatment contract

Keep crop, treatment, and composition separate:

1. Crop identifies a truthful subject region from approved local media.
2. Treatment defines placement, scale, mask, tone, surface, text policy, and subject emphasis.
3. Breakpoint composition defines the card-image-copy relationship at compact, medium, and wide widths.

Every treatment records its family, reference artboard, option, subject priority, silhouette, image treatment, surface, embedded-text policy, breakpoint compositions, rationale, and review state.

Allowed embedded-text policies are `exclude`, `identity-only`, `decompose`, and `retain-as-evidence`. Accidental partial words, duplicated headlines, clipped dates, tiny QR codes, and poster debris fail review. Preserve the intrinsic original later when evidence must remain available.

## Bounded options

Create restrained, balanced, and expressive options when establishing or revising art direction. Keep content, rights, routes, mandatory media, keyboard behavior, and contrast invariant. Record the candidate selection, but do not promote it automatically.

Use the balanced option as a review candidate only when it passes schema, Composer, rendered-page, accessibility, and visual-evidence checks. Human visual acceptance and publication approval remain separate gates.

## Folio Composer

- Use no primary silhouette more than twice in one folio.
- Vary adjacent silhouettes and image placements.
- Reject all-images-at-top composition.
- Do not place two dense source posters next to each other.
- Budget one high-impact moment per folio; follow it with a calmer card or module.
- Keep the topic opener distinct from Story 01.
- Use the context spread to explain the route through the folio, not as a generic fact grid.
- Keep supporting stories visually present but quieter than primary stories.
- Keep every Reader calmer than its Mosaic entry.

## Review evidence

Capture protected routes for each reference family and all three options. At minimum retain:

- eight reference artboards;
- representative 360, 430, and 768 px Mosaic and Reader captures;
- six flagship story openings;
- option comparisons;
- before/after comparison with the protected baseline;
- Composer audit output;
- artistic review records for reference match, subject clarity, raw-fragment absence, silhouette rhythm, Reader calmness, responsive stability, and accessibility.

Use a real browser, wait for image decoding, and inspect the rendered result. A schema record or crop sheet is not visual acceptance.

## Forward-test cases

Before treating a skill revision as proven, dry-run at least:

- a dense event poster into `culture-poster` or `deadline-opportunity`;
- an event/team photograph into `documentary-statement`;
- a named-person source into `portrait-led-profile` or `qualification-pathway`.

The dry-run passes only when each case resolves a family, produces bounded treatments, removes accidental source fragments, keeps a calmer Reader, and leaves publication `human-pending`.
