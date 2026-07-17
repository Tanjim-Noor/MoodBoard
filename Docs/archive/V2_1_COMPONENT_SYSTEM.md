# V2.1 Component System

## Protected routes

- `/reference/v2-1`: finite canonical Mosaic.
- `/reference/v2-1/story/:slug`: focused Reader for each mapped story.
- Existing `/` and `/story/:slug` routes remain unchanged.

## Shared primitives

`EditorialRule`, `PaperSurface`, `CategoryLabel`, `StoryNumber`, `FolioMetadata`, `BookmarkButton`, `BlueEditorialStroke`, `GridFragment`, and `TapeMark` provide editorial vocabulary without imposing one repeated card geometry. `EditorialImage` resolves responsive local assets, native dimensions, focal position, attribution, and an accessible failure fallback.

## Mosaic compositions

| Variant | Use | Image requirement | Behaviour |
| --- | --- | --- | --- |
| Technology | Tools, systems, applied AI | Workflow or product-process plate; no fabricated UI | Image-led cobalt composition |
| Work | Labour and organisational evidence | Calendar, research, or document geometry | Text-led lavender coverline |
| Education | Classrooms and learning | Documentary image with precise caption | Green notebook/report edge |
| Explainer | Concepts requiring distinction | Diagram or task/process plate | Pale-blue instructional composition |
| World support | Sensitive/current affairs | Documentary image; archive status explicit | Restrained grayscale, no playful marks |
| Culture support | Design and cultural trend | Licensed or project-owned cutout | Coral plate with one annotation |

All modules expose one semantic headline link plus a separate bookmark button. Standard phones use a semantic two-by-two primary sequence; narrow/large-text modes retain source order in one column.

## Reader

Reader uses a quiet utility header, folio line, display opening, unique story hero, single Inter body column, one pull quote, one key fact, paired outlook/uncertainty block, calm source rows, and collapsed corrections. There is no Reader bottom navigation or related-story feed.

## Selection and fallback

Canonical stories contain explicit `mosaicVariant` and role assignments. Legacy fallback considers category, content type, sensitivity, evidence type, headline length, and optional image orientation. Explicit editorial metadata always wins. Missing images use the existing local accessible fallback; long headlines wrap naturally; sensitive content selects the restrained World treatment.

## Anti-patterns

Do not add generic repeated cards, duplicate “Read story” controls, multi-column article prose, hotlinked imagery, decorative sensitive-news treatments, infinite continuation, floating rounded surfaces, social metrics, or text clipping.
