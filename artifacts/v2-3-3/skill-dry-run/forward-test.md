# News-to-MoodBoard Folio V2.3.3 forward test

## Purpose

Verify the updated existing skill routes difficult media toward approved role crops or a publication block, never production text-first.

## Cases

| Input case | Expected skill decision | Observed repository proof | Result |
|---|---|---|---|
| Event poster with speaker, APU mark, logistics, and QR | Generate speaker/identity candidates; approve separate card and Reader crops; preserve intrinsic poster later | ACCA uses 4:5 B2-Human Reader crop, 4:5/3:2 card crops, and decoded original record | Pass |
| Dense competition poster with useful emblem/prize region | Select identity/object-detail crop; exclude QR/small copy; keep original later | MUBA restores card and Reader media with object-detail classification | Pass |
| Speaker-grid poster | Select recognisable grid/event-identity crop; do not show tiny full poster | TEDx restores card and Reader media with mixed-photo-and-text classification | Pass |
| Announcement graphic containing award/team photo | Separate source format from visual content; crop people/result region | Former text-first award records now classify as award-photo/group-photo and render approved media | Pass |
| No acceptable or rights-cleared asset | Fail approval and block publication; do not create text-first or blank media | Schema/Composer reject missing approved IDs; `blockedStories` is the explicit channel | Pass |
| Canonical full Reader capture | Scroll, await `img.decode()`, reject zero dimensions, verify original pixels | Decoded audit has zero failures; screenshot validator confirms non-blank original record | Pass |

## Anti-regression assertions

- Skill path remains `.agents/skills/news-to-moodboard-folio/`; no duplicate skill was created.
- `text-first` appears only as a prohibited historical term, never as an allowed output.
- Card and Reader roles require separate selection and approval.
- Composer and rendered-page review are required in addition to contact sheets.
- Human visual acceptance and publication approval remain explicit manual gates.
