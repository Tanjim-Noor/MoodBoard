# V2.3.4 skill update report

## Timing

The reusable skill was updated only after the V2.3.4 product layer passed type, lint, schema/Composer, unit, browser, and accessibility checks.

## Changed skill

`.agents/skills/news-to-moodboard-folio/`

- `SKILL.md` now requires an `ArtDirectionBrief`, one reference family, separate crop/treatment/composition, three bounded options, a novelty budget, rendered artistic review, and honest human gates.
- `references/moodboard-v2-3-4-art-direction-contract.md` defines the proven V2.3.4 contract.
- Existing V2.3.3 mandatory-image rules remain intact and are still required first.
- UI metadata remains accurate because the skill still transforms sourced news into mandatory-media MoodBoard folios; no metadata regeneration was needed.

## Validation

`quick_validate.py` reports `Skill is valid!`.

The forward test in `artifacts/v2-3-4/skill-dry-run/forward-test.md` passed three distinct cases:

1. TEDx dense poster → `culture-poster`
2. APU–JET event photograph → `documentary-statement`
3. Named academic recognition poster → `portrait-led-profile`

Each case resolved one family, produced restrained/balanced/expressive treatments, retained mandatory local media, kept a calmer Reader, removed accidental source fragments, and left publication `human-pending`.
