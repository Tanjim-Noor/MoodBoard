# MoodBoard V2.2 news-import contract

## Canonical inputs

- Read `AGENTS.md`, `Docs/05_MoodBoard_V2.2_Design_Specification.md`, and `Docs/04_MoodBoard_V1_to_V2.2_Design_History.md`.
- Treat `content/current.json` and published snapshot folders as immutable unless the user explicitly approves a new pointer.
- Preserve `/` and `/story/:slug`; add collections under a distinct base path such as `/campus`.

## Editorial data

- A folio contains one topic cover, four primary stories, one evidence-led interlude, and two supporting stories.
- A topic cover is an editorial entry surface, not Story 01 duplicated at larger size.
- Every story needs a stable source ID, deterministic source hash, verification state, original source link, headline, standfirst, body synthesis, what-next notes, uncertainties, and local image role.
- Event Readers may add date, time, venue, organiser, speakers, price, eligibility, deadline, and registration. Missing values stay null and render honestly.
- Keep copied source bodies in ignored private exports. Track only safe metadata, original synthesis, hashes, classifications, rights records, and links.

## Presentation decisions

| Evidence and reading task                          | Placement                              |
| -------------------------------------------------- | -------------------------------------- |
| Lead development with strong visual evidence       | primary lead variant                   |
| Technical process, demonstration, or system        | technical primary variant              |
| Career, credential, or practical opportunity       | opportunity primary or support variant |
| Award or result where recognition is the main fact | achievement primary variant            |
| Partnership or institutional relationship          | partnership primary variant            |
| Culture, performance, sport, or campus life        | culture support variant                |

Use only variants supported by the schema and stylesheet. Confirm image legibility at the assigned aspect ratio; use `contain` for information-dense posters and intentional `cover` crops for suitable photographs.

## APU Campus implementation

```text
npm run news:inspect
npm run news:sync
npm run news:validate
npm run news:build-edition
npm run build:images
npm run validate:content
```

- Safe source projection: `content/university-news/`.
- Ignored evidence and originals: `private-exports/university-news/`.
- Promoted originals: `assets/source/university-v2-2/`.
- Immutable collection: `content/snapshots/2026-07-16-university-v2-2/`.
- Lead route: `/campus`; topic routes: `/campus/:topicSlug`; canonical Readers: `/campus/story/:slug`.
- The APU collection contains 70 unique Readers across 12 finite folios. Seventy-two folio slots include exactly two intentional cross-topic placements.
- The first six Edition 022 stories are manually fact-checked. Generated archive briefs remain `needs-review` until an editor verifies them against the original APU announcement.

## Acceptance checklist

- Root content, protected references, and historical Readers are unchanged.
- Source count equals normalized count; every source maps to one Reader.
- Every folio resolves exactly four primary and two supporting stories.
- Every topic and story image resolves locally in AVIF/WebP with provenance and alt text.
- No full copied article, token, browser profile, cookie, or unapproved media enters Git.
- Direct routes, navigation, save, share, back behavior, scroll restoration, offline reload, keyboard focus, reduced motion, large text, and 320-768px layouts pass.
- Visual captures are stored outside accepted reference captures and reviewed before publication.
