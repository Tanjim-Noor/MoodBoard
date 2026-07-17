# MoodBoard V2.3.2 Baseline Audit

## Authority

This audit compares the committed V2.3.1 implementation with the supplied human review and the V2.3.2 remediation brief. Rendered behavior and repository state are the technical source of truth; the human review provides the binding option decisions.

## Human decisions confirmed

| Surface | Decision | Engineering interpretation |
| --- | --- | --- |
| Mosaic | A refined to A+ | Keep compact structure and early stories; repair ceremony crop, title grouping, and human-image decoration |
| Reader | B2 | Use a crop of the original ACCA source as hero; preserve the full poster later; move the pathway after the introduction |
| Pending media | Resolve all 20 | Use a conservative text-first policy where embedded poster text makes an unapproved crop unsafe |
| Screenshots | Separate canonical and state evidence | Hide PWA toast in canonical captures and capture the notice under `states` |
| Release | Human owned | Engineering may resolve implementation records but cannot grant visual acceptance or publication approval |

No supplied feedback was rejected. The implementation narrows one request: a high-risk poster is not force-cropped merely to populate a media field. Text-first presentation is the truthful crop decision when no semantically safe crop exists.

## Confirmed root causes

1. V2.3.1 stored one card crop and one Reader crop per story rather than role-by-breakpoint crop sets.
2. The topic opener reused one focal point inside radically different container ratios.
3. The ceremony source was cropped too far right on compact layouts, removing the handshake.
4. A decorative grid was rendered over human subjects.
5. Reader Option A replaced source media with a generic pathway diagram.
6. Reader Option B reused a broad poster crop without a selected semantic rectangle.
7. The compatibility adapter rendered repeated facts as separate high-emphasis blocks.
8. Text-first cards still rendered a missing-image placeholder and retained media-grid geometry.
9. The transparent colophon inherited low-confidence color relationships.
10. Canonical evidence could include a transient PWA notice.
11. Twenty poster records were marked pending but had no dedicated review ledger or contact sheet.

## Fresh measured baseline

V2.3.1 evidence is copied, not moved, into `artifacts/v2-3-2/baseline/`. At 360 by 800, V2.3.1 showed the first story early but removed the handshake from the opener crop. At 768 by 1024, the grid still crossed the signing principals. The ACCA Reader used a generic pathway before any article narrative. Text-first media geometry could leave an empty visual region at tablet width. Canonical full-page captures could show a PWA toast over the composition.

## Remediation acceptance targets

- first story top below 800 px at 360 px width;
- no document horizontal overflow at required widths;
- no missing-image placeholder in V2.3.2 cards;
- A+ crop contains the handshake and two signing principals;
- B2 crop excludes the QR code and retains source identity;
- pathway follows the first narrative block;
- no qualification-pathway, people, next-step, or uncertainty duplicate panel in the ACCA Reader;
- exactly one practical action unit;
- explicit colophon foreground and background;
- 20 former pending poster records resolved for engineering;
- 33 dedicated contact sheets: 20 former pending posters, 12 topic covers, and ACCA B2;
- publication status remains `human-pending`.
