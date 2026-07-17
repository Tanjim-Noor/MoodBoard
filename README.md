# MoodBoard Editorial Folio

## Campus V2 — V2.3.4 artistic edition

V2.3.4 adds the artistic adaptive editorial layer requested by the V2.2-to-V2.3.3 human review: explicit story briefs, eight art-direction families, separate crop/treatment/composition decisions, three bounded options, and whole-folio novelty control. The balanced treatment is published additively under `/campus-v2`; the original `/campus` experience remains the first-published V2.2 implementation from commit `b15c071dcb68c4d89ac6e18897de9aa1f28a0845`.

- Public V2 routes: `/campus-v2`, `/campus-v2/:topicSlug`, and `/campus-v2/story/:slug`
- Reference routes: `/review/v2-3-4/reference/:family`
- Option routes: `/review/v2-3-4/folio/:option`
- Reader routes: `/review/v2-3-4/reader/:storySlug/:option`
- Artifacts: `artifacts/v2-3-4/`
- Specification: `Docs/05_MoodBoard_V2.3.4_Design_Specification.md`
- Implementation report: `Docs/V2_3_4_IMPLEMENTATION_REPORT.md`
- Build and validate: `npm run art-direction:v2.3.4:build && npm run validate:v2.3.4`

## V2.3.3 mandatory-image restoration

V2.3.3 keeps the crop-aware system and removes `text-first` from its protected review presentation. Every reviewed Campus story card and Reader opening uses an approved local, role-specific image treatment. It does not replace the original `/campus` route family.

- Review routes: `/review/v2-3-3/mosaic/mandatory-image` and `/review/v2-3-3/reader/acca/b2-human`
- Baseline, final screenshots, crop sheets, states, reviews, and comparisons: `artifacts/v2-3-3/`
- Baseline audit: `Docs/V2_3_3_BASELINE_AUDIT.md`
- Story-by-story decisions: `Docs/V2_3_3_MANDATORY_IMAGE_REVIEW.md`
- Acceptance gate: `Docs/V2_3_3_VISUAL_ACCEPTANCE.md`
- Build mandatory media and derivatives: `npm run images:v2.3.3:build`
- Validate media and evidence: `npm run images:v2.3.3:validate && npm run screenshots:v2.3.3:check`
- Full release gate: `npm run validate:v2.3.3`

V2.3.3 remains available for comparison through its protected review routes.

MoodBoard V2.3 is a mobile-first, installable visual-news prototype. It turns a finite dated snapshot into two primary experiences: a context-led Mosaic and a focused Reader with retained sources, event facts, uncertainty, next steps, and correction history. The deterministic adaptive presentation layer remains available through versioned review routes and the separate `/campus-v2` publication; the original `/campus` route preserves its first-published implementation.

The active root snapshot remains **2026-07-16-v2-1**, with its original 42-story corpus and Edition 021 experience unchanged. A separate immutable university snapshot, **2026-07-16-university-v2-2**, powers 12 finite Campus folios covering all 70 extracted APSpace announcements. It is a prototype, not a live publisher or automated news feed.

Edition 021 remains at `/` and `/story/:slug`, with additive Campus navigation links. Campus Edition 022 remains at `/campus`, while the balanced V2.3.4 edition is available separately at `/campus-v2`; both expose the same 12 finite folios and 70 direct Readers without replacing one another. The protected `/reference/v2-1` routes remain stable comparison aliases, and legacy story URLs continue to resolve through the compatibility Reader.

## Product shape

- **Mosaic:** one expanded topic, four numbered primary stories, a factual context spread, two supporting stories, and a definitive edition colophon.
- **Reader:** direct story access, local save/share controls, original synthesis, structured event details, source transparency, and correction history.
- **Supporting routes:** Topics, Saved, Profile, source methodology, offline, and not found.
- **Local-first preferences:** follows, saves, category, reading scale, motion preference, and Mosaic scroll restoration remain in the browser.
- **PWA:** same-origin app shell, edition data, fonts, icons, and image derivatives are precached; external publisher pages are never cached.

## Stack

React 19, strict TypeScript, Vite, React Router, Zod, date-fns, Lucide, Vitest, Playwright, axe, Style Dictionary, textlint, `vite-plugin-pwa`, Workbox, Sharp, and OpenAI Sites.

The browser build is emitted to `dist/`. Sites-specific output includes:

- `dist/server/index.js` — SPA fallback worker.
- `dist/.openai/hosting.json` — persisted Sites project configuration.
- `dist/client/manifest.webmanifest` and `dist/client/sw.js` — install/offline assets.

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Production preview:

```bash
npm run build
npm run preview
```

## Validation commands

```bash
npm run validate:content
npm run build:images
npm run typecheck
npm run lint
npm run format:check
npm run test:unit
npm run test:e2e
npm run test:a11y
npm run test:visual
npm run tokens:check
npm run presentation:validate
npm run screenshots:check
npm run textlint
npm run validate:v2.3
npm run crops:v2.3.2:build
npm run crops:v2.3.2:validate
npm run screenshots:v2.3.2
npm run screenshots:v2.3.2:check
npm run validate:v2.3.2
npm run images:v2.3.3:build
npm run images:v2.3.3:validate
npm run screenshots:v2.3.3
npm run screenshots:v2.3.3:check
npm run validate:v2.3.3
npm run art-direction:v2.3.4:build
npm run art-direction:v2.3.4:validate
npm run screenshots:v2.3.4
npm run screenshots:v2.3.4:check
npm run validate:v2.3.4
```

`npm test` runs the unit/component and full production-browser suites. Coverage includes production and comparison routes, legacy URL compatibility, axe scans, seven responsive sizes, direct navigation, saved-state persistence, visual evidence, and offline reload coverage.

See [Docs/V2_3_4_IMPLEMENTATION_REPORT.md](Docs/V2_3_4_IMPLEMENTATION_REPORT.md) for the current review candidate, evidence, accessibility notes, and gates. V2.3.3 remains the production Campus presentation; earlier evidence remains versioned and unchanged.

## Content workflow

- `content/current.json` points to the active immutable snapshot.
- Dated content lives in `content/snapshots/YYYY-MM-DD/`; same-day promoted revisions may use a descriptive suffix.
- Create a new dated or revision folder for an editorial refresh; do not mutate a published snapshot.
- Store original MoodBoard synthesis and source metadata only. Never mirror full articles.
- Run `npm run validate:content` before activating or committing a snapshot.

### University news extraction

```bash
npm run news:inspect
npm run news:sync
npm run news:validate
npm run news:build-edition
```

`news:sync` fetches the two public APSpace endpoints, validates exactly 70 posts, parses full records, unwraps Microsoft SafeLinks, enriches media metadata, downloads 70 source images, and computes deterministic hashes. Copied source bodies and originals are written only to ignored `private-exports/university-news/`. Safe metadata, classification, hashes, source URLs, media status, completeness evidence, and rights review are tracked in `content/university-news/`.

`news:build-edition` produces 12 immutable four-primary-plus-two-support Campus folios, 70 canonical Readers, and 82 local image roles in `content/snapshots/2026-07-16-university-v2-2/` without changing `content/current.json`. The six lead Edition 022 stories retain manual fact review; 64 generated archive briefs remain visibly `needs-review`. See [Docs/UNIVERSITY_NEWS_APPROVAL_BRIEF.md](Docs/UNIVERSITY_NEWS_APPROVAL_BRIEF.md).

The reusable repo-local workflow is documented as `$news-to-moodboard-folio` in `.agents/skills/news-to-moodboard-folio/`.

The source presentation package remains in `content/reference-v2-1/`. Its promoted content is copied into `content/snapshots/2026-07-16-v2-1/`; the base `2026-07-16` snapshot remains byte-unchanged.

### V2.3 presentation workflow

The immutable Campus editorial snapshot remains the source of factual truth. Presentation truth is versioned separately under `content/presentation/2026-07-17-v2-3/`.

To add a topic, add its Editorial Folio to a new immutable snapshot, then add a reviewed topic override with an approved atmosphere, semantic token paths, motif, density, and rhythm. To add a story, preserve its source, rights, image, correction, and factual fields; regenerate image signals and the presentation manifest; then review confidence and any quality-gate reasons.

```bash
npm run tokens:check
npm run presentation:build
npm run presentation:validate
npm run test:v2.3
```

To add a layout variant safely, extend the Zod variant enum, resolver compatibility rules, shared card primitive, bounded CSS variant, and unit/Playwright matrices together. A variant may alter geometry and image weight; it must not alter factual content, route behavior, source semantics, control targets, or DOM reading order. Never hand-edit generated token or manifest files.

### V2.3.3 mandatory-image workflow

The mandatory-image layer is versioned under `content/presentation/2026-07-17-v2-3-3/`. It keeps the V2.3.2 crop architecture, separates source format from visual content, generates role and breakpoint candidates, records story-by-story engineering review, and creates local AVIF/WebP derivatives plus contact sheets. Every story card and Reader opening must resolve approved media; full source artwork remains later as evidence where relevant.

```bash
npm run images:v2.3.3:build
npm run images:v2.3.3:validate
npm run screenshots:v2.3.3
```

Do not hand-edit generated crop records or files under `public/assets/editorial/v2-3-3/`. Adjust the source override or generator, rebuild, review the role-specific page output and contact sheet, and rerun validation. A story without acceptable media is blocked; it never becomes text-first. Engineering review does not replace human visual acceptance or publication approval.

## Image workflow

Production artwork is local and permission-documented in `assets/source/`. `npm run build:images` creates responsive AVIF/WebP derivatives, PWA icons, and the public asset manifest. The Campus collection uses all 70 repository-owner-approved original APU announcement images in `assets/source/university-v2-2/`, plus 12 intentional topic-cover roles. Information-dense posters use contained derivatives; suitable photographs may use an editorial cover crop.

The protected V2.1 edition retains its documented licensed/project-owned image set. Attribution and processing details are in [Docs/V2_1_IMAGE_SOURCING_LOG.md](Docs/V2_1_IMAGE_SOURCING_LOG.md) and [Docs/ASSET_ATTRIBUTIONS.md](Docs/ASSET_ATTRIBUTIONS.md).

## Sites deployment

The repo is bound to the Sites project recorded in `.openai/hosting.json`. A release must follow this order:

1. Commit and validate the exact source state.
2. Push that commit to the Sites source repository using a short-lived credential.
3. Build and package `dist/` from the same commit.
4. Save a Sites version with that commit SHA and archive.
5. Deploy only the saved version, then verify direct app routes, manifest, service worker, local assets, and external source links.

Git remains the source of truth. Hosting-only fixes must be made here and committed.

## Known limits

- No account, database, CMS, live API, social metrics, or infinite feed.
- Browser-local preferences do not sync across devices.
- The content snapshot does not refresh itself.
- APSpace extraction is an explicit editorial command, not a runtime API dependency.
- The repository owner authorized all 70 public university announcement images for this attributed Campus collection; that approval does not create a general licence.
- External sources require connectivity and may later move.
- Physical-device screen-reader, install-prompt, forced-colour, and cross-browser 200% zoom checks remain manual release gates.
