# MoodBoard V2.3.3 Skill Update Report

## Existing skill updated

The existing skill was updated in place:

```text
.agents/skills/news-to-moodboard-folio/
```

No duplicate skill was created. Skill Creator guidance was applied only after the product pipeline, rendered screenshots, lint, unit tests, and scoped V2.3.3 browser tests passed.

## Changed resources

- `SKILL.md`: mandatory card/Reader media workflow, source-format/visual-content separation, rendered-page crop review, publication blocking, Composer rules, and decoded-image proof.
- `references/moodboard-v2-3-3-contract.md`: current repository contract and versioned commands; replaces the stale V2.3.2 contract reference.
- `agents/openai.yaml`: concise discovery description and a default prompt that states the mandatory-image outcome.
- `artifacts/v2-3-3/skill-dry-run/forward-test.md`: forward tests for speaker posters, object-detail posters, speaker grids, award graphics, no-acceptable-asset blocking, and decoded original-record evidence.

## New operational rules

1. Every primary/supporting story card and every Reader opening needs approved local media.
2. Production text-first and blank media are forbidden.
3. Difficult posters are inspected for meaningful portrait, group, award, ceremony, identity, action, or object-detail regions.
4. Source format and dominant visual content are separate decisions.
5. Card and Reader crops are generated, inspected, selected, and approved independently.
6. Standard ratio candidates and role-specific rendered-page evidence are required.
7. Full intrinsic posters remain later as original records where relevant.
8. A story with no truthful/rights-cleared media is blocked from publication instead of losing its image.
9. Composer validation enforces complete folio media coverage and crop balance.
10. Canonical captures await image decoding and validate actual original-record pixels.
11. Engineering, human visual acceptance, and publication approval remain separate statuses.

## Validation

The skill package passes the Skill Creator `quick_validate.py` check. The forward-test artifact records six passing scenarios against the implemented V2.3.3 pipeline. Human visual acceptance and publication approval remain pending.
