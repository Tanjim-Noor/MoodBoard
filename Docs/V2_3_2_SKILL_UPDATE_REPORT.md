# MoodBoard V2.3.2 Skill Update Report

## Updated skill

Path: `.agents/skills/news-to-moodboard-folio/`

The skill now treats crop governance as part of the news-to-folio lifecycle rather than a later styling task.

## Changes

- Expanded the trigger description to cover crop-aware local media, unsafe poster crops, and human publication gates.
- Added asset classification, role assignment, breakpoint decisions, candidate generation, explicit rectangles, derivative-specific alt text, and responsive derivative generation.
- Added a protected text-first decision for semantically unsafe posters.
- Required full original records for information-dense media.
- Required real contact sheets and structured review status.
- Separated engineering resolution, human visual acceptance, and publication approval.
- Required canonical screenshots to exclude transient notices and state screenshots to record them separately.
- Replaced the V2.2 repository reference with `references/moodboard-v2-3-2-contract.md`.
- Updated agent metadata while keeping the skill name and explicit invocation stable.

## Validation

```text
python C:\Users\noort\.codex\skills\.system\skill-creator\scripts\quick_validate.py .agents\skills\news-to-moodboard-folio
```

Result: `Skill is valid!`

## Forward dry-run

The updated skill was read as the only instruction source for a representative three-asset import:

1. A signing-ceremony photograph where a naive compact crop removes the handshake.
2. A QR-heavy event poster with a speaker, programme identity, and small event details.
3. A transient offline-ready PWA notice present during evidence capture.

Expected decisions from the updated skill:

| Input | Skill route | Required evidence | Gate |
| --- | --- | --- | --- |
| Ceremony photo | Classify as ceremony photo; create compact and wide candidates; reject crops that remove people, action, or documents | Dedicated contact sheet with selected role treatments | Engineering may resolve; human remains pending |
| QR-heavy poster | Preserve full original; use a truthful crop only if identity remains legible and QR/tiny details are excluded; otherwise use text-first | Original record, derivative-specific alt text, contact sheet | Engineering may resolve; human remains pending |
| PWA notice | Exclude from canonical screenshots; capture separately under state evidence | Canonical and state paths | No effect on publication status |

The dry-run produced the intended routing without inventing a licence, changing a protected route, forcing a crop, or converting engineering success into human approval.

## Limitation

The skill defines review behavior and validation obligations. It does not make aesthetic approval automatic. A human must still inspect the rendered evidence and explicitly authorize publication.
