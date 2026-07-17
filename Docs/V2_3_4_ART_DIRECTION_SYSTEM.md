# V2.3.4 art-direction system

## Model

The system converts each approved story/media record into three layers:

1. Crop — the truthful approved subject region.
2. Treatment — placement, scale, mask, tone, surface, and embedded-text policy.
3. Composition — the image/copy relationship at compact, medium, and wide breakpoints.

The data contracts live in `src/content/v2-3-4/art-direction-schema.ts`; deterministic generation and validation live in `scripts/v2-3-4/`.

## Family map

| Family | Primary purpose | Golden story |
| --- | --- | --- |
| Documentary Statement | Event and partnership evidence | APU–JET |
| Portrait-Led Profile | Named person as entry point | APU academic recognition |
| Achievement Record | Team/result prominence | SentinAI |
| Qualification Pathway | Identity and next-step clarity | ACCA |
| Deadline and Opportunity | Scan urgency without poster debris | MUBA |
| Culture Poster | Atmospheric cultural entry | TEDx |
| Technical Blueprint | System and speaker explanation | Prompt to Pipeline |
| Evidence and Document | Research/report evidence | Sustainable agriculture conference |

## Embedded-text policy

- `exclude`: isolate the subject and remove source copy from the composed card.
- `identity-only`: retain only a complete identity mark or result where it remains legible.
- `decompose`: use selected visual material without reproducing the source poster as the layout.
- `retain-as-evidence`: preserve document context deliberately and keep the full original later.

Accidental partial words, duplicated headlines, clipped dates, unreadable QR codes, and raw poster debris fail the positive visual gate.

## Composer and novelty budget

The Composer checks silhouette repetition, top-banner repetition, adjacency, high-impact count, calm recovery, Reader restraint, and raw-fragment policy across all 12 folios. The balanced candidate is Composer-approved; restrained and expressive remain bounded comparison options.

## Human gate

Engineering resolution does not set `human visual accepted` or `publication approved`. Both remain explicit human decisions.
