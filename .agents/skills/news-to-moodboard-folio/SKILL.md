---
name: news-to-moodboard-folio
description: Turn supplied news text, source links, metadata, and images into source-transparent MoodBoard topics, finite editorial folios, direct Readers, mandatory crop-aware local media, and review evidence. Use when importing publisher, university, community, event, or organisation news into an existing MoodBoard UI without replacing protected routes, copying full articles, fabricating facts, hotlinking images, suppressing difficult images, or bypassing human publication gates.
---

# News to MoodBoard Folio

Convert a news collection into original, reviewable MoodBoard synthesis. Preserve the product's Mosaic-to-Reader model, finite editions, local media, source transparency, accessibility, and immutable-content rules.

## Workflow

1. Inspect the repository before editing. Read `AGENTS.md`, the canonical design specification, design history, active content pointer, schemas, image ledger, current routes, and accepted screenshots. Identify protected snapshots and routes.
2. Establish source completeness. Record discovered count, stable IDs, titles, publication and update times, canonical URLs, full source text, links, image URLs, and extraction failures. Keep copied bodies and raw originals outside Git until promotion is explicitly approved.
3. Separate three layers:
   - raw evidence: unchanged source payloads and files;
   - normalized evidence: parsed blocks, facts, hashes, links, classifications, rights status;
   - editorial output: original headlines, standfirsts, summaries, context, uncertainty, and UI presentation.
4. Classify from the complete record. Use title, body, event facts, organiser, intended audience, links, and image context. Never infer a topic from poster colour or one keyword.
5. Cluster related stories into finite folios. In the current MoodBoard Campus contract, allocate exactly four primary and two supporting stories per folio. Create additional folios when the collection is larger; do not create an infinite feed, generic card grid, or intermediate Topic Board.
6. Write original synthesis. Preserve exact dates, times, venues, speakers, prices, eligibility, deadlines, prizes, registration links, and qualifiers. Mark absent facts as `null` or a visible missing-information notice. Mark unreviewed briefs `needs-review`; never imply fact-checking that did not occur.
7. Assign presentation from the reading task and evidence, not category alone. Create an `ArtDirectionBrief`, resolve one reference family, and choose a bounded treatment before composing the folio. Keep the topic cover distinct from Story 01 when possible, and ensure every story opens a direct Reader.
8. Promote only approved images. Store them locally, retain source/creator/rights metadata, record source format separately from dominant visual content, assign mandatory card and Reader-opening roles, and generate breakpoint-specific crop candidates and responsive derivatives. Use factual alt text for the derivative actually shown. Never hotlink production media.
9. Treat embedded text as evidence, not a reason to remove media. For posters, awards, screenshots, and mixed graphics, try a speaker, person, team, award, identity, object, action, or other truthful visual crop. Preserve a full original record later. If no candidate or alternate approved asset is semantically acceptable, block the story from publication; production text-first is forbidden.
10. Separate crop, treatment, and composition. Reuse an approved crop when it still supports the intended subject; define treatment controls for placement, masking, tone, embedded-text handling, and surface; then define breakpoint composition independently. Never treat `cover` as the art direction.
11. Generate restrained, balanced, and expressive review options when art direction is being established. Preserve facts, media rights, routes, and accessibility across all three. Record the selected candidate without auto-promoting it.
12. Compose the folio with a novelty budget. Vary adjacent silhouettes, avoid repeated top banners and dense-poster adjacency, create one high-impact moment, follow expressive moments with calm ones, and keep Readers calmer than Mosaic cards.
13. Review role decisions on the rendered page. Record selected rectangles, focal points, orientation, ratio, fit, strategy, embedded-text policy, treatment, breakpoint composition, reference-family match, engineering status, and a real contact sheet containing the original, standard-ratio candidates, selected card and Reader treatments, and original-record treatment. Inspect the actual Mosaic and Reader at required widths; a crop sheet alone is insufficient. Keep human visual acceptance and publication approval separate from engineering resolution.
14. Integrate additively. Preserve the root edition and historical routes unless the user explicitly replaces them. Add topic navigation, Reader return paths, saved-state compatibility, scroll restoration, offline assets, and direct URLs.
15. Validate before handoff. Run content validation, image and crop generation, art-direction schema and Composer checks, type checking, lint, formatting, unit, end-to-end, accessibility, visual, and production-build checks. Assert every story card and Reader opening has approved local media, every rendered image has an allowed ratio, raw source fragments are absent from composed cards, and no text-first or empty media mode exists. Inspect representative phone and tablet widths in a real browser, await actual image decoding, verify original-record pixels, and compare protected routes. Keep transient notices out of canonical screenshots and capture them separately as state evidence.
16. Commit in scoped phases. Keep extraction/content, application UI, skill/docs, and validation evidence understandable in Git. Merge only after the working tree and full suite are verified.

## Decision gates

- Stop publication when source completeness fails, rights are unresolved, a promoted story remains unreviewed, or a protected route or snapshot changes unexpectedly.
- Continue local review with approved originals when the repository owner explicitly authorizes that use; record the scope without claiming a general licence.
- Prefer multiple coherent finite folios over forcing unrelated stories together.
- Permit deliberate cross-topic placement only when one story genuinely serves both contexts; keep one canonical Reader.
- Keep uncertainty visible. Never invent disagreement, event details, outcomes, quotes, or attribution to complete a layout.
- Stop crop promotion when a face, ceremony action, document, logo, or essential embedded text is cut in a way that changes meaning.
- Stop story publication when no truthful card and Reader-opening image treatment can be approved. Never convert that block into text-first or blank media.
- Reject a composed folio when any primary/supporting card lacks media, the first two are not both image-backed under the mandatory contract, adjacent crops become unreadable poster fragments, or the topic and repeated card reuse the same crop without explicit approval.
- Reject a treatment when it lacks a reference family, exposes accidental source-text fragments, repeats the same primary silhouette more than twice, or makes the Reader more expressive than its Mosaic card.
- Never auto-promote restrained, balanced, or expressive options. Record a candidate selection and leave publication `human-pending` until explicit acceptance.
- Resolve an engineering crop record only when its data, derivative, contact sheet, and runtime use agree. Leave publication `human-pending` until explicit human acceptance exists.

## MoodBoard repository contract

When working in the MoodBoard repository, read both contracts before implementation:

- [references/moodboard-v2-3-3-contract.md](references/moodboard-v2-3-3-contract.md) defines protected paths, mandatory media roles, candidate and review contracts, decoded-image evidence, APU commands, human gates, and acceptance checks.
- [references/moodboard-v2-3-4-art-direction-contract.md](references/moodboard-v2-3-4-art-direction-contract.md) defines briefs, reference families, treatments, breakpoint composition, bounded options, novelty limits, and artistic review evidence.
