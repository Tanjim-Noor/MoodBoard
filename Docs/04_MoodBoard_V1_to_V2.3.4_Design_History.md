# MoodBoard V1 to V2.3.4 design history

## Durable product line

MoodBoard remains a static-first, finite Editorial Folio with direct Mosaic-to-Reader access, transparent sources, local media, and no feed or authentication layer. Root Edition 021 and historical routes remain protected.

## Visual progression

- V2.2 established the strongest Campus visual character: varied composition, image-as-material, and deliberate folio rhythm.
- V2.3 introduced deterministic adaptive presentation, but repeated card structures reduced visual identity.
- V2.3.1 repaired hierarchy and visual defects without changing the architecture.
- V2.3.2 added crop-aware responsive media, but dense posters could still appear as generic fragments.
- V2.3.3 made approved local images mandatory for every Campus card and Reader opening.
- V2.3.4 adds the missing artistic layer: story briefs, eight reference families, bounded treatments, breakpoint composition, option comparison, and whole-folio novelty control.

## V2.3.4 decisions

1. Crop, treatment, and composition are separate decisions.
2. Every story resolves one reference family from its reading task and evidence.
3. Restrained, balanced, and expressive options are review surfaces, not automatic release choices.
4. The Composer varies adjacent silhouettes, avoids repeated top banners, and budgets one high-impact moment per folio.
5. Reader openings remain calmer than their Mosaic entries.
6. Accidental source-text fragments are forbidden; full source evidence remains available later where required.
7. V2.3.4 may be published only as the separate Campus V2 route family; it does not replace the first-published Campus implementation.

## Current status

The balanced V2.3.4 treatment remains available under protected `/review/v2-3-4/*` routes and is also published additively as Campus V2 under `/campus-v2`. The original `/campus` route retains the first-published V2.2 implementation from commit `b15c071dcb68c4d89ac6e18897de9aa1f28a0845`; the V2.3.3 presentation remains available through protected review routes, and earlier documents, artifacts, snapshots, and root production routes remain unchanged.
