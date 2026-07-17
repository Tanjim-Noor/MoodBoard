# MoodBoard V2.3.3 mandatory-image import contract

## Canonical inputs and protected state

- Read `AGENTS.md`, the canonical design specification/history named there, `Docs/V2_3_3_MANDATORY_IMAGE_REVIEW.md`, and the latest visual acceptance record.
- Treat `content/current.json`, published snapshots, accepted historical artifacts, and protected root/reference routes as immutable.
- Preserve `/` and `/story/:slug`; add or refresh Campus content under `/campus`, `/campus/:topicSlug`, and `/campus/story/:slug`.
- Create new dated/revision content and presentation directories. Never overwrite earlier-version evidence.

## Editorial data

- A folio contains one topic cover, four primary stories, one topic-specific context spread, and two supporting stories.
- A topic cover is an editorial entry surface, not Story 01 duplicated at larger size.
- Every story needs a stable source ID/hash, verification state, source link, original synthesis, next steps, uncertainties, and approved card/Reader media.
- Event Readers may add date, time, venue, organiser, speakers, price, eligibility, deadline, and registration. Missing facts remain null and render honestly.
- Keep copied source bodies in ignored private exports. Track only safe metadata, synthesis, hashes, classifications, rights records, and links.

## Mandatory image policy

Production presentation has no text-first branch. Every primary/supporting Mosaic card and every Reader opening requires an approved local image. Missing approval blocks the story from publication and fails validation.

For each story:

1. Inventory all original and alternate approved source assets.
2. Record `sourceFormat` separately from `visualContent`; a poster can contain a useful portrait, group, award, ceremony, identity, or object-detail region.
3. Generate card candidates for `4:3`, `3:2`, `1:1`, and `4:5`; generate Reader candidates for `3:2`, `16:9`, `4:5`, or an approved source-derived ratio.
4. Select card and Reader crops independently by visible meaning, not automatic score alone.
5. Store role, breakpoint, pixel rectangle, focal point, orientation, ratio, fit, strategy, embedded-text policy, density, crop ID, approval, and review status.
6. Generate responsive local AVIF/WebP derivatives and derivative-specific alt text.
7. Preserve an intrinsic full `original-record` later for posters, award graphics, screenshots, and information-dense sources.

Reject crops with face/head/hand/document cuts, wrong subject emphasis, context loss, unreadable embedded text, accidental duplicate headlines, tiny QR codes, letterboxing, blank bands, upscaling, role mismatch, footer-like placement, or poor card/row balance.

## Composer contract

- Every one of the six stories has card media.
- Every direct Reader has opening media.
- Both first-row cards are image-backed under the mandatory contract.
- Supporting stories keep visual media.
- Adjacent poster crops cannot both be unreadable fragments.
- Topic and repeated story card crops are distinct by default.
- Missing approved media is a validation failure, never a hidden region.

## Review evidence and gates

Every story needs original, standard-ratio candidates, selected compact/wide card crops, selected Reader crop, original-record treatment, findings, rationale, and contact-sheet evidence. Then inspect actual rendered cards, topic opener, Reader opening, full Reader, and required breakpoints.

Canonical full-page capture must scroll through the page, await every `img.decode()`, reject zero natural dimensions, and verify actual non-blank original-record pixels. File presence or DOM presence alone is insufficient.

Keep statuses separate:

- candidate generated;
- Codex reviewed;
- card crop approved;
- Reader crop approved;
- human visual accepted;
- publication approved.

Do not infer the last two from engineering evidence.

## APU Campus commands

```text
npm run news:inspect
npm run news:sync
npm run news:validate
npm run news:build-edition
npm run build:images
npm run validate:content
npm run images:v2.3.3:build
npm run images:v2.3.3:validate
npm run screenshots:v2.3.3
npm run screenshots:v2.3.3:check
npm run validate:v2.3.3
```

For later revisions, create equivalent versioned commands/directories rather than overwriting V2.3.3.

## Acceptance checklist

- Protected content, routes, snapshots, and historical artifacts remain unchanged.
- Source count equals normalized count; every source maps to one canonical Reader.
- Every folio resolves four primary and two supporting stories.
- Every card/Reader image is local, rights-tracked, decoded, responsive, and approval-backed.
- Every rendered role has an allowed, justified ratio and crop.
- Every high-risk source retains an intrinsic original record and embedded-text policy.
- Composer rules pass across all folios.
- Contact sheets and rendered-page evidence agree with runtime media IDs.
- Direct routes, Saved/share/back, scroll restoration, offline reload, keyboard focus, reduced motion, large text, and 320-768 px layouts pass.
- Canonical and state evidence remain separate.
- Human visual and publication states are reported honestly.
