# MoodBoard V2.1 Implementation Gap Analysis

## Summary

This document defines the implementation path for reproducing the approved
MoodBoard V2.1 Mosaic and Reader references. Work starts behind protected
reference routes. Production routes remain unchanged until visual, content,
accessibility, and release gates pass.

The implementation preserves the static-first architecture, finite-edition
model, accessibility, offline behavior, and immutable content history. It does
not add a component library or Tailwind. The bespoke editorial composition uses
custom React components and scoped CSS. Lucide remains available for suitable
utility icons.

UI/UX Pro Max guidance contributes flat surfaces, zero elevation, strong type
hierarchy, 44×44 touch targets, visible focus, restrained motion, and
mobile-first testing. The canonical references override generic palette or font
recommendations.

Current library decisions were checked against current
[React Router](https://github.com/remix-run/react-router/blob/main/docs/api/declarative-routers/BrowserRouter.md),
[Zod 4](https://zod.dev/v4), and
[vite-plugin-pwa React](https://github.com/vite-pwa/vite-plugin-pwa/blob/main/docs/frameworks/react.md)
documentation through Context7.

## Evidence-Based Gap Analysis

| Area | Preserve | Gap and required result |
|---|---|---|
| Architecture | React 19, strict TypeScript, Vite, React Router, Zod, and Workbox | Add protected V2.1 reference routes without disturbing production routes. |
| Live baseline | The live site matches the stored 360 px and 390 px screenshots. | The current design is a long, generic multi-topic folio rather than the approved compact V2.1 composition. |
| Mosaic opening | Warm paper, category navigation, and recommendation copy | Rebuild the compact header, folio metadata, topic cover, clipping, tape, portrait, grid, and blue-paper composition. |
| Story modules | Existing data-driven cards and navigation | Replace repeated rectangular cards with four visibly distinct, numbered editorial modules. Remove duplicate “Read story” controls and add functional bookmarks. |
| Lower Mosaic | Supporting topics and a colophon exist. | Replace the six-topic continuation with a disagreement spread, World/Culture pair, and definitive end-of-edition colophon. |
| Reader | Back, save, share, progress, trust, and source data | Rebuild the quiet folio header, opening hierarchy, story-specific hero, sans-serif article rhythm, pull quote, key fact, uncertainties, calm source rows, and compact corrections. Remove the unrelated next-story feed. |
| Imagery | Local image pipeline, responsive AVIF/WebP, and no hotlinking | Current topic plates are reused across stories. Introduce unique role-based story imagery with explicit crop, treatment, focal-point, caption, and attribution metadata. |
| Content model | Immutable snapshot, Zod validation, sources, and corrections | Presentation metadata is absent. Add a reference-only presentation package and compatibility adapter. Never mutate `content/snapshots/2026-07-16`. |
| Responsive behavior | Two-column maximum, narrow fallback, and reduced motion | Validate reference rhythm at 360 px and 390 px, plus 320–768 px, large text, and 200% zoom. Never shrink or clip text. |
| Validation | Unit, Playwright, accessibility, visual, and content checks exist. | Existing visual baselines describe the current UI. Add V2.1 reference-route baselines. Repository-wide `format:check` already fails on 62 files, so avoid unrelated formatting churn. |

## Current Code and Infrastructure to Preserve

- Static-first build, strict TypeScript, React Router route model, Zod parsing,
  Vite, and Workbox.
- Immutable snapshot workflow, `content/current.json`, the 36-story corpus,
  source provenance, corrections, and the content validator.
- `moodboard:preferences:v1`, including saved, followed, hidden, category,
  text-scale, reduced-motion, and Mosaic scroll state. Any extension must remain
  backward-compatible.
- Existing direct story URLs, scroll restoration, offline route, update prompt,
  network status, install support, and same-origin precaching.
- Sites worker, hosting configuration, SPA fallback, and the rule that Git must
  be pushed before a Sites version is saved.
- DM Serif Display, Inter, the cream/cobalt token direction, focus styles,
  reduced-motion support, and the Topics, Saved, Profile, About/Sources, and
  Offline routes.
- Local asset processing and responsive image generation.
- Existing unit, end-to-end, accessibility, and PWA tests as regression
  coverage.

## Component-by-Component Implementation Plan

| Component group | Disposition | Implementation |
|---|---|---|
| App shell and bottom navigation | Refine | Preserve routing and behavior. Match compact reference spacing, rules, icon sizing, active states, safe areas, and 44×44 targets. |
| Site header | Major refinement | Add the compact wordmark, weather/date treatment, category tabs, recommendation reason, and folio line. Prevent sticky-header duplication in visual captures. |
| Topic cover | Rebuild | Create `FeaturedTopicCover` with blue paper, portrait cutout, tape, editorial grid, stroke, clipped edge, and an accessible topic link. |
| Story 01—Technology | Rebuild | Create a dominant numbered module with a story-specific workflow image and strong display headline. |
| Story 02—Work | Rebuild | Create a lavender research/calendar composition with geometry distinct from Story 01. |
| Story 03—Education | Rebuild | Create a documentary image-led composition with a green notebook accent. |
| Story 04—Explainer | Rebuild | Create a pale-blue diagrammatic module with clear explainer labeling. |
| Story actions | Refine | Use one semantic story link per module and a separate bookmark button. Preserve saved-state persistence and keyboard operation. |
| Key disagreement | Rebuild | Create a two-position editorial spread explaining acceleration versus augmentation. Do not use a generic banner. |
| World/Culture pair | Rebuild | Create two compact supporting modules with independent imagery and clear status and caption treatments. |
| Edition colophon | Rebuild | Add “End of today’s edition,” edition metadata, an About/Sources link, and calm terminal spacing. Do not continue into an infinite feed. |
| Reader header | Major refinement | Preserve back, bookmark, share, overflow, and progress behavior. Add the publication folio line and match the reference hierarchy. |
| Reader opening | Rebuild | Add category, edition/date, display headline, decorative stroke, standfirst, author/trust metadata, and a unique story hero. |
| Article body | Refine | Use Inter body text, a controlled measure, deliberate paragraph rhythm, an embedded pull quote, key fact, paired evidence/uncertainty block, and no text clipping. |
| Sources and corrections | Rebuild and refine | Use calm full-width source rows with publisher, title, date, role, and an external-link indication. Keep corrections discoverable but visually subordinate. |
| Editorial image renderer | Rebuild | Resolve assets by presentation role instead of topic. Support crop, focal point, cutout/full-bleed modes, caption, attribution, and a failure fallback. |
| Secondary routes and PWA UI | Preserve | Apply only required token-level alignment. Do not redesign these surfaces during V2.1 parity work. |

## Interfaces and Content Model

No external API is added. Introduce the following internal, Zod-backed
presentation types:

- `ImageRole`: `topic-cover`, `story-card`, or `reader-hero`.
- `MosaicVariant`: `technology`, `work`, `education`, `explainer`,
  `world-support`, or `culture-support`.
- `ImageTreatment`: crop ratio, focal point, full-bleed/cutout/monochrome mode,
  paper color, caption, attribution ID, and decorative layers.
- `StoryPresentation`: story ID, Mosaic variant, story-card asset, Reader asset,
  optional accent, and composition metadata.
- `EditionPresentation`: ordered primary stories, supporting stories,
  topic-cover asset, disagreement content, and colophon metadata.

Use a Zod discriminated union keyed by `mosaicVariant`. Resolve new content
through `assetById` and role-specific presentation data. Keep a compatibility
adapter for the existing snapshot so unchanged routes continue to work.

Store experimental content under `content/reference-v2-1/`. Expose it through
`/reference/v2-1` and `/reference/v2-1/story/:slug`. Production promotion
requires a new dated snapshot. The frozen `2026-07-16` folder remains
byte-unchanged.

## Proposed Canonical Story and Image Mapping

The primary edition contains four stories. World and Culture are supporting
pieces outside that count.

| Role | Canonical story | Image decision |
|---|---|---|
| Topic cover | **AI & The Future of Work** | Retain a local copy of the [Wikimedia Commons portrait, CC BY 2.0](https://commons.wikimedia.org/wiki/File%3AProfessional_woman_working_on_a_laptop_while_enjoying_coffee_in_a_modern_office_setting.jpg). Render it as a monochrome cutout on cobalt paper. Never reuse it as a story hero. |
| 01 Technology | **Microsoft builds small AI agents for everyday computer tasks** | Create a project-owned workflow illustration showing browser, file, and agent nodes. Do not use a Microsoft logo or fabricated product UI. Ground the story in the [Microsoft Research release](https://www.microsoft.com/en-us/research/blog/magenticlite-magenticbrain-fara1-5-an-agentic-experience-optimized-for-small-models/?lang=ja). Use this story as the canonical Reader example. |
| 02 Work | **Four-day workweek trials show well-being gains, with limits** | Create a project-owned calendar and research-document plate on lavender paper. Keep the wording within the trial evidence reported by [Nature Human Behaviour](https://www.nature.com/articles/s41562-025-02259-6). |
| 03 Education | **Students use AI to learn; educators want clearer boundaries** | Retain a local copy of the [Wikimedia Commons classroom image, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File%3ATeacher_teaches_computers.jpg). Use a documentary caption and restrained crop. Balance the story with [Jisc student findings](https://www.jisc.ac.uk/reports/student-perceptions-of-ai-2025) and [College Board faculty research](https://newsroom.collegeboard.org/new-college-board-research-faculty-express-near-universal-concern-student-ai-use-undermines). |
| 04 Explainer | **Will AI replace your job? Exposure is not the same as job loss** | Create a project-owned human/workflow diagram on pale-blue paper. Ground the interpretation in the [ILO–NASK index](https://www.ilo.org/resource/news/one-four-jobs-risk-being-transformed-genai-new-ilo%E2%80%93nask-global-index-shows). |
| World support | **Ceasefire talks resume over Gaza** | Retain the public-domain [2014 ceasefire diplomacy photograph](https://commons.wikimedia.org/wiki/File%3ASecretary_Kerry_Sits_With_Fellow_Foreign_Ministers_For_Group_Discussion_in_Paris_About_Cease-Fire_in_Gaza_Strip_%2814562629907%29.jpg). Caption it explicitly as “Archive image, 2014.” Never imply it depicts current talks. |
| Culture support | **Y2K nostalgia moves from fashion trend into exhibition culture** | Create a project-owned cutout of generic period accessories. Do not copy logos or ship inspiration screenshots. Ground the editorial premise in [Wallpaper’s 2026 exhibition coverage](https://www.wallpaper.com/art/exhibitions-shows/internet-cafe-y2k-london-exhibition). |

Every retained image record must include its source page, creator, licence,
licence URL, attribution, retrieval date, local filename, modifications, crop,
focal point, role, alt text, and caption. Never hotlink an image.

## Staged Implementation Sequence and Review Gates

### Stage 1: Baseline and Protected Workspace

- Branch from `prototype/moodboard-v2-1-pwa` into
  `codex/v2-1-visual-parity`.
- Capture current local and live screenshots. Record each visible gap.
- Add protected reference routes without changing `/`.

**Gate 1:** Approve the routes, canonical copy, edition order, and source/image
ledger.

### Stage 2: Presentation Model and Assets

- Add the Zod presentation types, compatibility adapter, reference content,
  seven asset masters, attribution metadata, and generated AVIF/WebP
  derivatives.
- Validate that no canonical hero is reused and no licence field is missing.

**Gate 2:** The content validator passes. Every visual role has approved local
artwork and complete provenance.

### Stage 3: Mosaic Foundation

- Implement shared editorial primitives, compact shell, category rail,
  recommendation line, folio metadata, and topic cover.
- Capture normal and full-page images at 390×844 and 360×800.

**Gate 3:** Approve the header and topic-cover silhouettes before story work
continues.

### Stage 4: Primary Story Sequence

- Build Stories 01–04 individually. Share behavior while retaining distinct
  visual components.
- Verify one story link, a separate bookmark action, correct numbering, and an
  uninterrupted reading order.

**Gate 4:** Approve each module alone and as a four-story sequence.

### Stage 5: Mosaic Completion

- Add the disagreement spread, World/Culture pair, colophon, and terminal
  bottom navigation.
- Remove the generic supporting-topic continuation.

**Gate 5:** Approve the complete Mosaic at narrow, standard, and large mobile
widths.

### Stage 6: Reader Reconstruction

- Implement the Story 01 Reader opening first.
- Add the body rhythm, pull quote, key fact, evidence/uncertainty pair, sources,
  and corrections.
- Remove the oversized source hero and post-source feed.

**Gate 6:** Approve the Reader section by section and as a full-page
composition.

### Stage 7: Generalization and Resilience

- Apply presentation variants to all six mapped stories.
- Verify that legacy stories still render through the compatibility adapter.
- Test missing images, long headlines, long source names, offline entry, direct
  URLs, refreshes, and saved-state migrations.

**Gate 7:** Confirm no regression in the wider corpus or secondary routes.

### Stage 8: Accessibility, Responsive, and PWA Hardening

- Test 320×568, 360×800, 375×812, 390×844, 412×915, 430×932, and 768×1024.
- Test keyboard navigation, focus, screen-reader names, 44×44 targets, reduced
  motion, large-text mode, 200% zoom, service-worker updates, installation, and
  offline routes.
- Run content validation, typecheck, lint, unit, end-to-end, accessibility, and
  new V2.1 visual tests.
- Check formatting only on changed files. Keep the pre-existing repository-wide
  formatting failure separate.

**Gate 8:** All scoped checks pass. The comparison ledger contains no
unexplained reference deviation.

### Stage 9: Preview and Promotion

- Push only after Gates 1–8 pass, then save a Sites preview version.
- Do not replace production routes or deploy to production without explicit
  visual approval.
- After approval, create a new dated snapshot, promote the reference components
  to `/` and `/story/:slug`, update the README and validation evidence, run the
  complete release suite, and then deploy.

**Gate 9:** Production approval requires clean release validation and a
documented rollback target.

## Test Cases and Acceptance Criteria

- Pixel-level exactness is not required. Composition, hierarchy, spacing
  rhythm, content order, and the above-the-fold silhouette must visibly match
  both canonical PNGs.
- Mosaic uses no more than two columns. It falls back to one column at narrow
  widths and in large-text mode.
- No horizontal overflow, text shrinking, clipping, infinite feed, duplicate
  call to action, unrelated Reader continuation, image hotlink, or reused
  canonical hero is permitted.
- Bookmark, share, back navigation, direct story URLs, exact Mosaic scroll
  return, source links, offline mode, and the update prompt remain functional.
- Decorative graphics are hidden from assistive technology. Informative images
  have precise alt text and visible attribution.
- Visual tests cover the reference Mosaic and Reader at 360 px and 390 px, plus
  targeted component states.
- Production activation remains blocked while validation or licence review is
  incomplete.

## Assumptions and Defaults

- The canonical PNGs, V2.1 specification, design history, and master brief
  outrank the current live styling and generic UI-library recommendations.
- `Spec_v1/` is absent. The existing design history provides sufficient context
  unless that folder is later supplied with conflicting requirements.
- The current 36-story corpus remains valid. V2.1 starts as one curated finite
  reference edition.
- Inspiration Assets guide rhythm, collage, clipping, and typographic contrast
  only. None are production assets.
- Existing repository-wide formatting failures are not silently normalized
  within visual implementation commits.
- This document is the only artifact created during the planning task. All
  implementation, Git, preview, and deployment actions belong to later approved
  execution.
