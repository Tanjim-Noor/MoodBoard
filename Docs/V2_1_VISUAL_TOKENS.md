# V2.1 Visual Tokens

The canonical PNGs and V2.1 design specification override generic library defaults. Tokens are scoped under `--v21-*` so protected reference routes do not restyle production routes.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| Paper | `#f6f1e8` | Canvas and quiet utility surfaces |
| Ink | `#171715` | Primary copy and rules |
| Muted | `#67645d` | Secondary metadata |
| Cobalt | `#1b55c7` | Editorial stroke, active state, numbering |
| Lavender | `#ded4ef` | Work research plate |
| Education green | `#d8e4cc` | Documentary Education plate |
| Explainer blue | `#d9e8f5` | Conceptual Explainer and key fact |
| Culture coral | `#ee927e` | Culture support plate |

World uses neutral paper and grayscale imagery. Sensitive coverage never uses playful decoration.

## Type and rhythm

- Display: DM Serif Display, compact leading, editorial hierarchy.
- Utility/body: Inter, single-column Reader measure up to 40rem.
- Metadata: uppercase, 0.58–0.68rem, with deliberate tracking.
- Headlines use responsive `clamp()` scales; text is never transformed, clipped, or shrunk to fit.
- Base spacing is an 8px rhythm with 4px half-steps for rules and tight labels.

## Surfaces and imagery

- Editorial rules: 1px near-black.
- Default radius: 0. Circular radius is reserved for utility/profile controls.
- Shadows: none. Separation comes from rules, paper colour, crop, and overlap.
- Story images: 4:3 masters with role-specific crop/focal metadata.
- Topic cover: separate portrait asset, cobalt plane, grid, one tape strip, one dot field.
- Decorative tape, grids, strokes, dots, quote marks, and bursts are `aria-hidden`.

## Interaction and safety

- Minimum interactive target: 44×44 CSS px.
- Focus uses the existing visible global focus treatment.
- Safe-area padding is applied to the fixed Mosaic navigation.
- Reduced-motion users receive no decorative animation.
- Standard Mosaic uses at most two columns; 320px and large-text states collapse safely where required.
