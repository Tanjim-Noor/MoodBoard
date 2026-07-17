# MoodBoard V2.3.2 Skill Discovery

## Search

Skill Creator was intentionally used only after the product remediation, crop validation, screenshot validation, unit tests, and scoped browser tests passed.

Repository skill discovery found three existing skills:

- `.agents/skills/ui-ux-pro-max/SKILL.md`;
- `.agents/skills/color-expert/SKILL.md`;
- `.agents/skills/news-to-moodboard-folio/SKILL.md`.

The reusable news-to-folio skill is the only skill that owns source ingestion, local media promotion, immutable snapshots, finite Campus folios, Readers, review states, and validation. Git history confirms it was introduced in commit `2750f42` as the reusable Campus workflow.

## Decision

Update `.agents/skills/news-to-moodboard-folio/` in place. Do not create a second crop skill.

A separate skill would split one lifecycle across competing entry points: source collection in one skill and image semantics in another. Crop review is not an optional post-process; it depends on source rights, story purpose, asset class, Reader role, and publication status. The existing skill is therefore the correct owner.

## Gaps found

- Description was limited to the V2.2 design system.
- Image guidance reduced poster handling to `contain` and photograph handling to an intentional crop.
- No asset-class or image-role contract existed.
- No compact versus wide crop decision existed.
- No candidate, rectangle, embedded-text policy, or derivative-specific alt text existed.
- No dedicated contact-sheet requirement existed.
- Engineering resolution, human visual acceptance, and publication approval were not explicitly separate.
- Canonical screenshots and state screenshots were not explicitly separated.
- The repository reference pointed to archived V2.2 documents rather than canonical V2.3.2 sources.

## Selected scope

Upgrade the skill workflow, replace its repository contract with a V2.3.2 import-and-crop contract, and refresh `agents/openai.yaml`. Keep the skill name and invocation stable: `$news-to-moodboard-folio`.
