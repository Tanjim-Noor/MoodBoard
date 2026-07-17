# MoodBoard V2.3.3 Baseline Audit

## Inputs and protection

The V2.3.2 human visual feedback, V2.3.3 prompt, V2.3.2 specification/reports, final screenshots, comparisons, contact sheets, pending-image decisions, and current import skill were inspected as read-only inputs. V2.3.2 and earlier docs/artifacts were not edited.

## Baseline result

The V2.3.2 manifest contained:

- 70 Campus stories and 12 topic folios;
- 25 cards with `text-first`/no-image presentation, not only the 20 described in the earlier review;
- 24 Reader openings with `text-first`/no-image presentation;
- ACCA already image-led in the Reader but image-suppressed in its Mosaic card;
- viable visual regions in multiple records coarsely labelled as event posters;
- no Composer requirement that every card and Reader resolve approved media;
- a canonical-capture race that could record a blank lazy original image.

## Binding human decisions

| Decision | Status |
|---|---|
| V2.3.2 crop infrastructure | Keep |
| A+ topic opener | Keep and refine |
| Reader B2 concept | Keep and recrop |
| Blanket protected text-first | Reject |
| Every story card has image | Mandatory |
| Every Reader opening has image | Mandatory |
| ACCA option | B2-Human selected; B2-Identity retained as alternate |
| Full original poster later | Keep |
| Human visual acceptance | Not approved |
| Campus publication approval | Not approved |

## V2.3.3 remediation inventory

- 70 approved image-led cards.
- 70 approved image-led Reader openings.
- 25 card restorations.
- 24 Reader-opening restorations.
- 631 candidate crop records.
- 608 local AVIF/WebP derivative files.
- 70 crop contact sheets.
- 0 blocked stories.

## Main risks addressed

1. A source-format label no longer determines whether a usable photo/detail exists.
2. Role-specific card and Reader crops prevent full-poster rendering with illegible embedded copy.
3. Composer validation prevents visually dead rows and supporting clusters.
4. Runtime uses the V2.3.3 media treatment, so old `text-first` CSS cannot hide restored heroes.
5. Capture scrolls and decodes all images and the validator checks actual original-record pixels.
