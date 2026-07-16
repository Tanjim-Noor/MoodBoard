# MoodBoard news snapshot research log

Snapshot: `2026-07-16`  
Research window: primarily `2026-06-15` to `2026-07-16`  
Access timezone: `Asia/Kuala_Lumpur`  
Status: frozen prototype corpus

## Scope

- 36 original MoodBoard story syntheses
- 9 thematic clusters
- 10 Reader-ready records with extended bodies
- All required categories represented, including Malaysia and Southeast Asia
- 36 retained source records; no article body text copied into the snapshot

## Search queries used

- `site:openai.com 2026 latest model release July 2026`
- `site:about.fb.com/news 2026 AI June July`
- `site:blog.google AI updates June 2026`
- `site:oecd.org Employment Outlook 2026`
- `site:bls.gov employment situation June 2026`
- `site:education.gov.au international student monthly summary 2026`
- `site:educause.edu students technology report 2026`
- `site:mohe.gov.my Malaysia Higher Education Blueprint 2026 2035`
- `site:universitiesuk.ac.uk July 2026 student loans`
- `site:un.org July 2026 humanitarian briefing`
- `site:apnews.com July 2026 humanitarian aid ASEAN`
- `site:imf.org July 2026 World Economic Outlook update`
- `site:apec.org July 2026 ABAC AI energy openness`
- `site:kln.gov.my Malaysia Thailand joint statement July 2026`
- `site:mida.gov.my 2026 investment performance Malaysia`
- `site:science.nasa.gov July 2026 science news`
- `site:wmo.int July 2026 El Niño official`
- `site:who.int July 2026 health news official`
- `site:unesco.org July 2026 culture news`
- `site:designmuseum.org press office July 2026`
- `site:vam.ac.uk press 2026 exhibition programme`

## Sources inspected and retained

Primary and official material was preferred: OpenAI, Meta, Google, OECD, U.S. Bureau of Labor Statistics, Australian Department of Education, Ministry of Higher Education Malaysia, United Nations, IMF, APEC, Malaysia's Ministry of Foreign Affairs, MIDA, NASA, WMO, WHO, UNESCO, Design Museum, and the V&A.

Independent or sector reporting was retained where it added a distinct role: Associated Press for humanitarian and geopolitical reporting, Thomson Reuters Institute for a workplace survey, Universities UK for an explicitly labelled sector position, and Wallpaper* for exhibition-programme reporting.

Every retained URL, publisher, role, publication date when available, and access time is recorded in `sources.json`.

## Verification choices

- High-impact stories are labelled `developing` when conditions can change rapidly.
- Political, conflict, health, climate, and economic records separate documented facts from MoodBoard interpretation.
- Forecasts and surveys include uncertainty notes; vendor announcements are identified as vendor claims.
- Precise figures appear only where they were visible in the inspected source record.
- Sector advocacy is labelled as such and not presented as neutral consensus.
- Source-count validation, referential integrity, category coverage, and Reader-ready depth run through `npm run validate:content`.

## Limitations

- This is a dated prototype snapshot, not a live news service.
- Several records rely on one authoritative primary source because the story is an official release; those entries explicitly avoid claiming independent confirmation.
- External pages may later move, change, or become unavailable. The local MoodBoard synthesis remains frozen.
- No image licence decision is made in this phase. Image provenance is recorded separately with the asset pipeline.
