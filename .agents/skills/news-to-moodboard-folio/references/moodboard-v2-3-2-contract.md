# MoodBoard V2.3.2 import and crop contract

## Canonical inputs and protected state

- Read `AGENTS.md`, the canonical design specification and history named there, `Docs/V2_3_2_CROP_SYSTEM_SPECIFICATION.md`, and the latest visual acceptance record.
- Treat `content/current.json`, published snapshot folders, accepted historical artifacts, and protected V2.1 and V2.3.1 routes as immutable.
- Preserve `/` and `/story/:slug`; add or refresh Campus content under `/campus`, `/campus/:topicSlug`, and `/campus/story/:slug`.
- Create a new dated or revision snapshot for editorial changes and a new presentation directory for presentation or crop changes.

## Editorial data

- A folio contains one topic cover, four primary stories, one topic-specific context spread, and two supporting stories.
- A topic cover is an editorial entry surface, not Story 01 duplicated at larger size.
- Every story needs a stable source ID, deterministic source hash, verification state, original source link, headline, standfirst, body synthesis, next-step notes, uncertainties, and local image role.
- Event Readers may add date, time, venue, organiser, speakers, price, eligibility, deadline, and registration. Missing values stay null and render honestly.
- Keep copied source bodies in ignored private exports. Track only safe metadata, original synthesis, hashes, classifications, rights records, and links.

## Crop-aware media

Classify each source as documentary photo, portrait, ceremony photo, event poster, award graphic, screenshot, diagram, illustration, logo mark, or archive photo.

Assign only the roles the surface needs: topic cover, compact story card, wide story card, Reader hero, Reader supporting figure, original record, and source thumbnail. Record decisions for compact phone, phone, large phone, tablet, and wide breakpoints.

Every selected crop records role, breakpoint, explicit pixel rectangle, focal point, ratio, `cover` or `contain`, candidate strategy, embedded-text policy, pixel density, engineering approval, and review status.

Generate stored-focal, Sharp attention, Sharp entropy, and center candidates. Add a manual candidate when a human decision or semantic requirement exists. Prefer the candidate that preserves the event action, people, documents, programme identity, and other evidence required by the story. Candidate scores never overrule visible meaning.

For posters, awards, and screenshots:

- preserve the uncropped original as an `original-record`;
- avoid QR codes and tiny instructions in decorative heroes;
- use a crop only when the remaining identity is truthful and legible;
- otherwise use an intentional text-first card or Reader opening;
- write derivative-specific alt text rather than copying an inaccurate full-source description.

## Review evidence and gates

Each reviewed asset needs a contact sheet containing the original, 1:1, 4:3, 3:2, 16:9, and 4:5 candidates, selected compact and wide treatments, selected topic or Reader role, original-record treatment, and review metadata.

Keep these statuses distinct:

- engineering resolved: schema, derivative, contact sheet, runtime, and tests agree;
- human visual accepted: a person explicitly accepts the rendered evidence;
- publication approved: a person explicitly authorizes deployment.

Do not infer the latter two from an engineering pass.

Canonical screenshots must not contain transient PWA notices or other state overlays. Capture offline, saved, update, and error states under a separate state evidence directory.

## APU Campus commands

```text
npm run news:inspect
npm run news:sync
npm run news:validate
npm run news:build-edition
npm run build:images
npm run validate:content
npm run crops:v2.3.2:build
npm run crops:v2.3.2:validate
npm run screenshots:v2.3.2
npm run screenshots:v2.3.2:check
npm run validate:v2.3.2
```

The V2.3.2 crop commands apply when this presentation version is active. For a later presentation revision, create equivalent versioned commands and directories rather than overwriting V2.3.2 evidence.

## Acceptance checklist

- Root content, protected references, published snapshots, and historical Readers are unchanged.
- Source count equals normalized count; every source maps to one canonical Reader.
- Every folio resolves four primary and two supporting stories.
- Every promoted image is local, rights-tracked, and available in responsive AVIF/WebP.
- Every high-risk source has an original-record treatment and explicit embedded-text policy.
- Role crops preserve semantic subjects and do not cut meaning-critical people, actions, documents, or identity.
- Dedicated contact sheets exist for every manual, P0, and former pending crop decision.
- Direct routes, navigation, save, share, back behavior, scroll restoration, offline reload, keyboard focus, reduced motion, large text, and 320-768px layouts pass.
- Canonical and state screenshots are separate.
- Engineering, human visual, and publication statuses are reported honestly.
