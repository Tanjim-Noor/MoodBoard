# V2.1 Image Sourcing Log

Verified: 2026-07-16. Production files are local; the application never hotlinks editorial images. Machine-readable provenance, crops, focal points, alt text, captions, dimensions, and derivative paths are in `content/reference-v2-1/images.json`.

| Role | Local source | Origin and rights | Treatment |
| --- | --- | --- | --- |
| Topic cover | `assets/source/reference-v2-1/topic-cover-woman.jpg` | Shixart1985, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Professional_woman_working_on_a_laptop_while_enjoying_coffee_in_a_modern_office_setting.jpg), CC BY 2.0 | Cropped, grayscale, contrast adjustment, cobalt paper; never reused as a story hero |
| Technology card + Reader hero | `technology-agent-workflow.png` | Original MoodBoard asset created with OpenAI image generation | 4:3 paper collage; browser, file, and orchestration motifs; no Microsoft logo or fabricated UI |
| Work card | `work-four-day-calendar.png` | Original MoodBoard asset created with OpenAI image generation | Lavender calendar and research-paper plate; no embedded claims |
| Education card | `education-classroom.jpg` | Nduati.githae, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Teacher_teaches_computers.jpg), CC BY-SA 4.0 | Documentary crop, restrained grayscale treatment |
| Explainer card | `explainer-ai-jobs.png` | Original MoodBoard asset created with OpenAI image generation | Human, AI tool, and separate task cards on pale blue paper; no robot-hand cliché |
| World support | `world-ceasefire-archive-2014.jpg` | U.S. Department of State, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Secretary_Kerry_Sits_With_Fellow_Foreign_Ministers_For_Group_Discussion_in_Paris_About_Cease-Fire_in_Gaza_Strip_(14562629907).jpg), public domain | Grayscale documentary crop with visible `Archive image, 2014` label |
| Culture support | `culture-y2k-accessories.png` | Original MoodBoard asset created with OpenAI image generation | Generic flip phone, glasses, bag, charm, and disc on coral paper; no logos |

## Processing

`npm run build:images` reads both the production asset manifest and the reference ledger. It generates 640/1280 AVIF and WebP derivatives in `public/assets/editorial/`. Licensed photographs use attention-aware crops; project-owned plates use centred crops. Native source dimensions are retained in metadata to prevent layout shift.

## Licence gate

- Creator, source page, licence name, licence URL, attribution, retrieval date, modifications, crop, focal point, roles, alt text, and caption are present for all seven records.
- CC BY and CC BY-SA attribution remains visible in the Reader caption or the attribution documentation.
- The public-domain World image is explicitly historical and is not presented as a current photograph.
- Inspiration screenshots are not shipped.

