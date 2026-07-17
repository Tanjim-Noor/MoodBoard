# MoodBoard V1 to V2.3.3 Design History

## Purpose

This file carries the protected V1-V2.3.2 decisions forward and records only the V2.3.3 delta. Earlier history files remain unchanged.

## Decisions retained

- MoodBoard remains a finite Editorial Folio with direct Mosaic-to-Reader access.
- Edition 021 remains at `/`; the 70-story Campus collection remains isolated under `/campus`.
- The immutable Campus content snapshot remains `2026-07-16-university-v2-2`.
- V2.3 deterministic presentation, V2.3.1 visual remediation, and the V2.3.2 crop-aware pipeline remain architectural foundations.
- A+ topic opener and Reader B2 direction remain, with the human-requested refinements.
- Full poster/source artwork remains available later in the Reader when the opening uses an editorial crop.
- Human visual acceptance and publication approval remain separate manual gates.

## V2.3.3 corrective decision

Human review rejected the blanket protected-text-first policy because it removed visual discovery from poster-led and mixed-media stories. The binding product rule is now:

```text
story exists -> approved card image + approved Reader opening image
```

Text-first is no longer a production outcome. A story without an acceptable image treatment is blocked from publication instead of silently losing media.

## Audit correction

The V2.3.2 review described 20 protected records. A repository-wide manifest audit found 25 image-suppressed cards and 24 image-suppressed Reader openings. V2.3.3 restores all of them. The difference is recorded rather than hidden because the implementation gate applies to the complete 70-story corpus.

## Selection-policy changes

- Source format and dominant visual content are recorded separately.
- Every role receives candidates for its own orientation and aspect ratio.
- Cards and Reader openings have independent approval records.
- Posters may supply a portrait, speaker, team, award, identity, or object-detail crop while retaining the intrinsic full poster later.
- The Composer fails when approved media is absent and checks the first two, supporting stories, topic/card crop distinction, and full-folio coverage.
- Screenshot evidence waits for image decoding and checks real pixel content for the original record.

## Human status

Engineering remediation is complete only after the full validation suite passes. Human visual acceptance remains **not approved** and Campus publication approval remains **not approved** until the user records both decisions.
