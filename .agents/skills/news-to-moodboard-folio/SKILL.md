---
name: news-to-moodboard-folio
description: Turn supplied news text, source links, metadata, and images into source-transparent MoodBoard topics, finite editorial folios, direct Readers, and evidence-led Mosaic placements. Use when importing publisher, university, community, event, or organisation news into an existing MoodBoard UI without replacing protected routes, copying full articles, fabricating facts, hotlinking images, or weakening the established V2.2 design system.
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
5. Cluster related stories into finite folios. In MoodBoard V2.2, allocate exactly four primary and two supporting stories per folio. Create additional folios when the collection is larger; do not create an infinite feed, generic card grid, or intermediate Topic Board.
6. Write original synthesis. Preserve exact dates, times, venues, speakers, prices, eligibility, deadlines, prizes, registration links, and qualifiers. Mark absent facts as `null` or a visible missing-information notice. Mark unreviewed briefs `needs-review`; never imply fact-checking that did not occur.
7. Assign presentation from the reading task and evidence, not category alone. Choose a supported Mosaic variant, keep the topic cover distinct from Story 01 when possible, and ensure every story opens a direct Reader.
8. Promote only approved images. Store them locally, generate responsive derivatives, retain source/creator/rights metadata, add factual editorial alt text, preserve poster legibility with `contain`, and use intentional crops only for suitable photographs. Never hotlink production media.
9. Integrate additively. Preserve the root edition and historical routes unless the user explicitly replaces them. Add topic navigation, Reader return paths, saved-state compatibility, scroll restoration, offline assets, and direct URLs.
10. Validate before handoff. Run content validation, image generation, type checking, lint, formatting, unit, end-to-end, accessibility, visual, and production-build checks. Inspect representative phone and tablet widths in a real browser and compare protected routes.
11. Commit in scoped phases. Keep extraction/content, application UI, skill/docs, and validation evidence understandable in Git. Merge only after the working tree and full suite are verified.

## Decision gates

- Stop publication when source completeness fails, rights are unresolved, a promoted story remains unreviewed, or a protected route or snapshot changes unexpectedly.
- Continue local review with approved originals when the repository owner explicitly authorizes that use; record the scope without claiming a general licence.
- Prefer multiple coherent finite folios over forcing unrelated stories together.
- Permit deliberate cross-topic placement only when one story genuinely serves both contexts; keep one canonical Reader.
- Keep uncertainty visible. Never invent disagreement, event details, outcomes, quotes, or attribution to complete a layout.

## MoodBoard repository contract

When working in the MoodBoard repository, read [references/moodboard-v2-2-contract.md](references/moodboard-v2-2-contract.md) before implementation. It defines the paths, route contract, presentation choices, APU refresh commands, review states, and acceptance checks used by the Campus workflow.
