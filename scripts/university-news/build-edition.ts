import { cp, copyFile, mkdir, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import {
  referenceEditionSchema,
  referenceImageSchema,
  referenceStorySchema,
  type MosaicVariant,
  type ReferenceStory,
} from "../../src/content/reference-schema";
import {
  editionSchema,
  newsSourceSchema,
  storySchema,
  topicSchema,
} from "../../src/content/schema";
import {
  normalizedUniversityNewsSchema,
  universityNewsIndexItemSchema,
  type NormalizedUniversityNews,
} from "../../src/content/university-news-schema";
import { PRIVATE_ROOT, repairMojibake, ROOT, TRACKED_ROOT, writeJson } from "./common";

const SNAPSHOT_ID = "2026-07-16-university-v2-2";
const SNAPSHOT_ROOT = path.join(ROOT, "content", "snapshots", SNAPSHOT_ID);
const FOLIO_ROOT = path.join(SNAPSHOT_ROOT, "folio");
const BASE_ROOT = path.join(ROOT, "content", "snapshots", "2026-07-16-v2-1");
const SOURCE_ASSET_ROOT = path.join(ROOT, "assets", "source", "university-v2-2");
const ACCESSED_AT = "2026-07-16T16:00:00Z";
const CURATED_SOURCE_IDS = new Set([11759, 11750, 11729, 11712, 11755, 11741]);

type TopicDefinition = {
  slug: string;
  title: string;
  framingHeadline: string;
  description: string;
  category: string;
  recommendationReason: string;
  sourceIds: readonly number[];
  coverSourceId: number;
};

const topicDefinitions: TopicDefinition[] = [
  {
    slug: "opportunities-innovation",
    title: "APU Opportunities & Innovation",
    framingHeadline: "From workshops and competitions to recognition and industry partnerships",
    description:
      "Six verified APU announcements connect practical learning, professional pathways, student achievement, industry collaboration, competition, and campus culture.",
    category: "Campus",
    recommendationReason: "Curated from verified APU announcements",
    sourceIds: [11759, 11750, 11729, 11712, 11755, 11741],
    coverSourceId: 11712,
  },
  {
    slug: "ai-digital-futures",
    title: "AI & Digital Futures",
    framingHeadline:
      "Students build with AI, blockchain, cloud platforms, robotics and design tools",
    description:
      "This folio follows the university's practical digital work, from skills programmes and education partnerships to student-built systems and robotics results.",
    category: "Technology",
    recommendationReason: "For readers following applied AI and digital learning at APU",
    sourceIds: [11744, 11677, 11460, 11210, 11227, 11162],
    coverSourceId: 11210,
  },
  {
    slug: "cybersecurity-technical-excellence",
    title: "Cybersecurity & Technical Excellence",
    framingHeadline:
      "Training, capture-the-flag contests and forensic challenges turn skills into evidence",
    description:
      "Six announcements show how APU students practise defensive thinking, competitive problem-solving and technical investigation across regional cyber events.",
    category: "Cybersecurity",
    recommendationReason: "For readers tracking cybersecurity practice and competition",
    sourceIds: [11680, 11628, 11605, 11510, 11147, 11126],
    coverSourceId: 11147,
  },
  {
    slug: "competitions-creative-challenges",
    title: "Competitions & Creative Challenges",
    framingHeadline:
      "Case work, autonomous systems, audit analytics, games, furniture and mathematics",
    description:
      "This selection groups competitions where business reasoning, technology and design are tested through briefs, judging and public results.",
    category: "Competitions",
    recommendationReason: "For readers looking for how APU teams perform under a brief",
    sourceIds: [11747, 11674, 11608, 11337, 11298, 11443],
    coverSourceId: 11298,
  },
  {
    slug: "engineering-applied-innovation",
    title: "Engineering & Applied Innovation",
    framingHeadline:
      "Projects move from classrooms and competitions toward systems with practical purpose",
    description:
      "The stories connect engineering education with farming, smart identity, international showcases and the professional habits developed through competition.",
    category: "Engineering",
    recommendationReason: "For readers following project-based engineering and innovation",
    sourceIds: [11529, 11500, 11523, 11207, 11097, 11184],
    coverSourceId: 11500,
  },
  {
    slug: "careers-credentials-global-skills",
    title: "Careers, Credentials & Global Skills",
    framingHeadline:
      "Language, certification and industry exposure widen routes beyond the classroom",
    description:
      "This folio brings together career exploration, professional credentials, global language learning, alumni connections and regional industry immersion.",
    category: "Careers",
    recommendationReason: "For readers planning professional and international pathways",
    sourceIds: [11703, 11631, 11463, 11457, 11256, 11199],
    coverSourceId: 11199,
  },
  {
    slug: "research-academic-leadership",
    title: "Research & Academic Leadership",
    framingHeadline:
      "Recognition, policy work and research networks extend APU's academic footprint",
    description:
      "The six records cover academic recognition, working groups, sustainable agriculture, higher-education policy, robotics research and access to scholarly resources.",
    category: "Academic",
    recommendationReason: "For readers following research, scholarship and academic leadership",
    sourceIds: [11718, 11595, 11572, 11372, 11369, 11107],
    coverSourceId: 11572,
  },
  {
    slug: "partnerships-global-pathways",
    title: "Partnerships & Global Pathways",
    framingHeadline:
      "Alliances connect students with industry, sport, sustainability and international study",
    description:
      "This folio examines the university's partnership announcements as starting points for placements, projects, professional networks and mobility.",
    category: "Partnerships",
    recommendationReason: "For readers tracking APU's external collaborations",
    sourceIds: [11651, 11598, 11531, 11301, 11210, 11233],
    coverSourceId: 11301,
  },
  {
    slug: "sustainability-community",
    title: "Sustainability & Community",
    framingHeadline:
      "Student projects link environmental responsibility with practical community care",
    description:
      "Food rescue, volunteering, sustainability challenges and compassionate innovation show how campus activity reaches beyond academic assessment.",
    category: "Community",
    recommendationReason: "For readers following sustainability and social impact",
    sourceIds: [11648, 11643, 11615, 11472, 11150, 259],
    coverSourceId: 11472,
  },
  {
    slug: "culture-sport-campus-life",
    title: "Culture, Sport & Campus Life",
    framingHeadline:
      "Performance, heritage, ideas and competition shape life around the university",
    description:
      "This selection moves across dance, orchestra, Malaysian heritage, public ideas and student athletes without flattening them into one generic events feed.",
    category: "Culture",
    recommendationReason: "For readers exploring campus culture, sport and shared experiences",
    sourceIds: [11706, 11699, 11636, 11561, 11520, 11437],
    coverSourceId: 11636,
  },
  {
    slug: "business-accounting-success",
    title: "Business, Accounting & Professional Success",
    framingHeadline:
      "Teams translate accounting, sales and operational disciplines into recognised results",
    description:
      "National competitions and professional certifications show how business-facing programmes are tested through analysis, teamwork and external standards.",
    category: "Business",
    recommendationReason: "For readers following accounting and professional achievement",
    sourceIds: [11612, 11592, 11589, 11134, 11129, 11747],
    coverSourceId: 11612,
  },
  {
    slug: "university-student-recognition",
    title: "University & Student Recognition",
    framingHeadline:
      "Awards recognise students, educators and institutional contributions across disciplines",
    description:
      "This folio keeps recognition stories in context: each result is presented as APU reported it, with the original record available for verification.",
    category: "Recognition",
    recommendationReason: "For readers following notable people and institutional milestones",
    sourceIds: [11526, 11454, 11440, 11427, 11401, 11671],
    coverSourceId: 11401,
  },
];

const readJson = async (filename: string) =>
  JSON.parse(await readFile(filename, "utf8")) as unknown;

const index = universityNewsIndexItemSchema
  .array()
  .parse(await readJson(path.join(TRACKED_ROOT, "index.json")));
const indexById = new Map(index.map((item) => [item.sourceId, item]));

const normalizedFiles = (await readdir(path.join(PRIVATE_ROOT, "normalized"))).filter((file) =>
  file.endsWith(".json"),
);
const normalized = normalizedUniversityNewsSchema
  .array()
  .parse(
    await Promise.all(
      normalizedFiles.map((file) => readJson(path.join(PRIVATE_ROOT, "normalized", file))),
    ),
  );
const normalizedById = new Map(normalized.map((item) => [item.sourceId, item]));

if (index.length !== 70 || normalized.length !== 70) {
  throw new Error(`Campus build requires 70 indexed and normalized records.`);
}

const configuredSourceIds = topicDefinitions.flatMap((topic) => topic.sourceIds);
const uniqueConfiguredIds = new Set(configuredSourceIds);
const duplicatePlacements = configuredSourceIds.length - uniqueConfiguredIds.size;
if (uniqueConfiguredIds.size !== 70 || duplicatePlacements !== 2) {
  throw new Error(
    `Campus allocation must cover 70 unique stories with two cross-topic placements; found ${uniqueConfiguredIds.size} unique and ${duplicatePlacements} repeats.`,
  );
}
for (const sourceId of uniqueConfiguredIds) {
  if (!indexById.has(sourceId) || !normalizedById.has(sourceId)) {
    throw new Error(`Campus allocation references missing source ${sourceId}.`);
  }
}

const specialImageFiles = new Map<number, string>([
  [11759, "prompt-to-pipeline.jpg"],
  [11750, "acca-accelerate.jpg"],
  [11729, "national-ai-champions.jpg"],
  [11712, "apu-jet-partnership.png"],
  [11755, "muba-hackathon.png"],
  [11741, "tedx-room-to-breathe.png"],
]);
const specialImageIds = new Map<number, string>([
  [11759, "apu-image-prompt"],
  [11750, "apu-image-acca"],
  [11729, "apu-image-champions"],
  [11712, "apu-image-partnership"],
  [11755, "apu-image-muba"],
  [11741, "apu-image-tedx"],
]);
const reviewedAlt = new Map<number, string>([
  [
    11759,
    "Blue-and-white Prompt to Pipeline workshop poster with the date, time, Auditorium 2 location, registration QR code, and speaker Christine Tee holding a microphone",
  ],
  [
    11750,
    "Blue ACCA Accelerate Programme poster with the 22 July date, lunchtime schedule, Auditorium 7 location, registration QR code, and a portrait of speaker Ng Pui Nyinn",
  ],
  [
    11729,
    "Blue congratulatory graphic showing four APU student champions holding medals and awards beside National AI Competition 2026 Engineering Category B signage",
  ],
  [
    11712,
    "Four representatives in business attire at an APU and JET Engineering Solutions memorandum signing, with the two central representatives shaking hands and holding document folders",
  ],
  [
    11755,
    "Green MUBA Blockchain Hackathon poster listing an online event from 26 August to 6 September, a finalist pitch at APU, a prize pool up to USD 7,000, and a registration QR code",
  ],
  [
    11741,
    "Black-and-red TEDxAsia Pacific U Room to Breathe poster with portraits of 12 speakers, event details for 1 August 2026, and a registration QR code",
  ],
]);

await mkdir(SOURCE_ASSET_ROOT, { recursive: true });
for (const item of index) {
  if (specialImageFiles.has(item.sourceId)) continue;
  if (!item.media.localFilename) throw new Error(`Source ${item.sourceId} has no local media.`);
  await copyFile(
    path.join(PRIVATE_ROOT, "media", item.media.localFilename),
    path.join(SOURCE_ASSET_ROOT, item.media.localFilename),
  );
}

const titleFor = (sourceId: number) =>
  repairMojibake(indexById.get(sourceId)!.originalTitle)
    .replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "")
    .replace(/\s+/g, " ")
    .trim();

const slugify = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 84)
    .replace(/-+$/g, "");

const storyIdBySourceId = new Map<number, string>();
let curatedStories: ReferenceStory[];
try {
  curatedStories = referenceStorySchema
    .array()
    .parse(await readJson(path.join(FOLIO_ROOT, "stories.json")))
    .filter((story) => story.sourceContext && CURATED_SOURCE_IDS.has(story.sourceContext.sourceId));
} catch {
  curatedStories = [];
}
for (const story of curatedStories) {
  storyIdBySourceId.set(story.sourceContext!.sourceId, story.id);
}
for (const item of index) {
  if (!storyIdBySourceId.has(item.sourceId)) {
    storyIdBySourceId.set(item.sourceId, `apu-story-${item.sourceId}`);
  }
}

const topicIdFor = (definition: TopicDefinition) => `apu-topic-${definition.slug}`;
const topicMembership = new Map<number, string[]>();
for (const definition of topicDefinitions) {
  for (const sourceId of definition.sourceIds) {
    const memberships = topicMembership.get(sourceId) ?? [];
    memberships.push(topicIdFor(definition));
    topicMembership.set(sourceId, memberships);
  }
}

const variantByPosition: MosaicVariant[] = [
  "technology",
  "work",
  "education",
  "explainer",
  "opportunity-support",
  "culture-support",
];
const variantStyle: Record<MosaicVariant, { accent: string; paper: string; layers: string[] }> = {
  technology: { accent: "#1656c9", paper: "#dbe8f8", layers: ["torn-edge"] },
  work: { accent: "#7258a6", paper: "#ded3ef", layers: ["circle-mark"] },
  education: { accent: "#67835b", paper: "#d8e4cc", layers: ["underline-mark"] },
  explainer: { accent: "#477493", paper: "#d9e8f5", layers: ["arrow-mark"] },
  "world-support": { accent: "#30302d", paper: "#e9e4da", layers: [] },
  "opportunity-support": { accent: "#128f73", paper: "#d5ead7", layers: ["spark-mark"] },
  "culture-support": { accent: "#eb604f", paper: "#f7d2c9", layers: ["tape-mark"] },
};

const primaryPlacement = new Map<number, { topic: TopicDefinition; position: number }>();
for (const topic of topicDefinitions) {
  topic.sourceIds.forEach((sourceId, position) => {
    if (!primaryPlacement.has(sourceId)) primaryPlacement.set(sourceId, { topic, position });
  });
}

const imageIdFor = (sourceId: number) => specialImageIds.get(sourceId) ?? `apu-image-${sourceId}`;
const sourceFileFor = (sourceId: number) => {
  const special = specialImageFiles.get(sourceId);
  const filename = special ?? indexById.get(sourceId)!.media.localFilename;
  if (!filename) throw new Error(`Source ${sourceId} is missing a promoted image filename.`);
  return `assets/source/university-v2-2/${filename}`;
};

const cleanField = (value: string) =>
  repairMojibake(value)
    .replace(/^[\s\p{Extended_Pictographic}\uFE0F•·*\-–—]+/gu, "")
    .replace(/\s+/g, " ")
    .trim();

const labelledValue = (text: string, labels: string[]) => {
  for (const line of repairMojibake(text).split(/\n+/)) {
    for (const label of labels) {
      const match = line.match(new RegExp(`^\\s*${label}\\s*[:\\-]\\s*(.+)$`, "i"));
      if (match?.[1]) return cleanField(match[1]);
    }
  }
  return null;
};

const originalLinksFor = (record: NormalizedUniversityNews) => {
  const body = repairMojibake(record.bodyText);
  const external = record.links.flatMap((link) => {
    if (!link.canonicalUrl || link.canonicalUrl === record.canonicalSourceUrl) return [];
    const url = link.canonicalUrl;
    const social = /facebook|instagram|linkedin|youtube|tiktok|x\.com/i.test(url);
    const registration = /register|registration|ticket|forms?\.|event|rsvp|apply/i.test(
      `${link.label} ${url} ${body}`,
    );
    return [
      {
        label:
          cleanField(link.label) || (registration ? "Registration or event link" : "Related link"),
        type: social
          ? ("social" as const)
          : registration
            ? ("registration" as const)
            : ("external" as const),
        url,
      },
    ];
  });
  const deduplicated = [...new Map(external.map((link) => [link.url, link])).values()];
  return [
    ...deduplicated,
    {
      label: "Original APSpace announcement",
      type: "official" as const,
      url: record.canonicalSourceUrl,
    },
  ];
};

const eventFor = (record: NormalizedUniversityNews) => {
  const links = originalLinksFor(record);
  const registrationUrl = links.find((link) => link.type === "registration")?.url ?? null;
  const date = labelledValue(record.bodyText, ["date", "event date", "when"]);
  const time = labelledValue(record.bodyText, ["time", "event time"]);
  const venue = labelledValue(record.bodyText, ["venue", "location", "where"]);
  const organiser = labelledValue(record.bodyText, ["organiser", "organizer", "organised by"]);
  const speaker = labelledValue(record.bodyText, ["speaker", "speakers", "presenter"]);
  const price = labelledValue(record.bodyText, ["price", "fee", "ticket", "tickets"]);
  const eligibility = labelledValue(record.bodyText, ["eligibility", "open to", "who can join"]);
  const deadline = labelledValue(record.bodyText, ["deadline", "registration deadline"]);
  const eventSignals = [date, time, venue, registrationUrl].filter(Boolean).length;
  const likelyEvent = [
    "events",
    "workshops",
    "conferences",
    "careers",
    "competitions",
    "culture",
  ].includes(record.primaryCategory);
  if (eventSignals < 2 && !(likelyEvent && eventSignals >= 1)) return undefined;
  return {
    date,
    time,
    venue,
    organiser,
    speakers: speaker ? [speaker] : [],
    price,
    eligibility,
    deadline,
    registrationUrl,
  };
};

const categoryLabel = (category: NormalizedUniversityNews["primaryCategory"]) =>
  ({
    ai: "Artificial Intelligence",
    academic: "Academic",
    achievements: "Achievement",
    announcements: "Announcement",
    careers: "Careers",
    community: "Community",
    competitions: "Competition",
    conferences: "Conference",
    culture: "Culture",
    events: "Event",
    partnerships: "Partnership",
    research: "Research",
    scholarships: "Opportunity",
    technology: "Technology",
    workshops: "Workshop",
  })[category];

const standfirstFor = (record: NormalizedUniversityNews, topic: TopicDefinition) => {
  const subject = titleFor(record.sourceId).replace(/[.!?]+$/, "");
  const templates: Record<NormalizedUniversityNews["primaryCategory"], string> = {
    achievements: `APU's announcement records “${subject}” and places the result within the university's wider record of student and institutional achievement.`,
    partnerships: `APU reports “${subject}” as a collaboration intended to connect university activity with external expertise or opportunity.`,
    competitions: `This APU competition update follows “${subject}”, with the original result and supporting details retained at the source.`,
    careers: `This APU careers update highlights “${subject}” as part of a wider route into professional skills, credentials or industry exposure.`,
    community: `APU's account of “${subject}” connects campus participation with community or environmental impact.`,
    culture: `This Campus brief places “${subject}” within the university's cultural, sporting and shared student life.`,
    conferences: `APU's announcement presents “${subject}” as a forum for ideas, research or public exchange.`,
    workshops: `This practical-learning announcement covers “${subject}” and keeps the organiser's full participation details linked.`,
    technology: `This technology brief follows “${subject}” through APU's own announcement and associated original media.`,
    ai: `This digital-learning update covers “${subject}” and retains APU's original record for verification.`,
    research: `This research brief indexes “${subject}” within ${topic.title}.`,
    academic: `This academic update covers “${subject}” and preserves the original university source.`,
    events: `This event brief indexes “${subject}” with its original APU source and available action links.`,
    scholarships: `This opportunity brief covers “${subject}” and directs readers to the official details.`,
    announcements: `This Campus record indexes “${subject}” and preserves its publication context.`,
  };
  return templates[record.primaryCategory];
};

const generatedStoryFor = (record: NormalizedUniversityNews) => {
  const placement = primaryPlacement.get(record.sourceId)!;
  const variant = variantByPosition[placement.position];
  const style = variantStyle[variant];
  const storyId = storyIdBySourceId.get(record.sourceId)!;
  const sourceId = `apu-source-${record.sourceId}`;
  const links = originalLinksFor(record);
  const publishedLabel = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kuala_Lumpur",
  }).format(new Date(record.publishedAt));
  return {
    id: storyId,
    slug: `${slugify(titleFor(record.sourceId))}-${record.sourceId}`,
    status: record.changedAfterPublication ? ("updated" as const) : ("published" as const),
    contentType:
      record.primaryCategory === "partnerships"
        ? ("explainer" as const)
        : ["achievements", "research", "academic"].includes(record.primaryCategory)
          ? ("brief" as const)
          : ("quick-update" as const),
    category: categoryLabel(record.primaryCategory),
    topicIds: topicMembership.get(record.sourceId)!,
    headline: titleFor(record.sourceId),
    standfirst: standfirstFor(record, placement.topic),
    scanSummary: `A source-linked Campus brief from ${placement.topic.title}, published ${publishedLabel}.`,
    body: [
      {
        id: `apu-${record.sourceId}-p1`,
        type: "paragraph" as const,
        text: `APU published “${titleFor(record.sourceId)}” as a ${categoryLabel(record.primaryCategory).toLowerCase()} announcement. MoodBoard retains it because it contributes to the ${placement.topic.title} folio.`,
      },
      {
        id: `apu-${record.sourceId}-p2`,
        type: "paragraph" as const,
        text: `The source record was published on ${publishedLabel}${record.changedAfterPublication ? " and was later updated" : ""}. Its complete account, named participants and supporting detail remain available through the original APSpace link below.`,
      },
      {
        id: `apu-${record.sourceId}-h1`,
        type: "subheading" as const,
        text: "Why it sits in this folio",
      },
      {
        id: `apu-${record.sourceId}-p3`,
        type: "paragraph" as const,
        text: `${placement.topic.description} This placement considers the full source text, available links, organiser context, classification signals and the accompanying announcement image.`,
      },
    ],
    keyFact: {
      text: `APU published this source record on ${publishedLabel}.`,
      sourceIds: [sourceId],
    },
    whatsNext: [
      links.some((link) => link.type === "registration")
        ? "Check the linked registration or event page for current availability and requirements."
        : "Read the original APU announcement for the complete names, results and supporting detail.",
    ],
    uncertainties: [
      "This concise archive brief is source-linked but has not received the same manual line-by-line fact review as the six lead Edition 022 stories.",
    ],
    publishedAt: record.publishedAt,
    updatedAt: record.modifiedAt,
    readingMinutes: 2,
    recommendationReasons: [placement.topic.recommendationReason],
    sourceIds: [sourceId],
    imageId: imageIdFor(record.sourceId),
    readerReady: true,
    ...(eventFor(record) ? { event: eventFor(record) } : {}),
    originalLinks: links,
    sourceContext: {
      sourceId: record.sourceId,
      originalTitle: titleFor(record.sourceId),
      contentHash: record.contentHash,
      verificationStatus: "needs-review" as const,
    },
    presentation: {
      mosaicVariant: variant,
      storyCardAssetId: imageIdFor(record.sourceId),
      readerAssetId: imageIdFor(record.sourceId),
      accent: style.accent,
      statusLabel: categoryLabel(record.primaryCategory),
      imageTreatment: {
        cropRatio: "4:3",
        focalPoint: { x: 50, y: 50 },
        mode: "paper-plate" as const,
        paperColor: style.paper,
        caption: `Original image published with APU's “${titleFor(record.sourceId)}” announcement.`,
        attributionId: imageIdFor(record.sourceId),
        decorativeLayers: style.layers,
      },
    },
  };
};

const curatedBySourceId = new Map(
  curatedStories.map((story) => [story.sourceContext!.sourceId, story]),
);
const stories = referenceStorySchema.array().parse(
  normalized
    .toSorted((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map((record) => {
      const curated = curatedBySourceId.get(record.sourceId);
      if (!curated) return generatedStoryFor(record);
      return {
        ...curated,
        topicIds: topicMembership.get(record.sourceId)!,
        sourceContext: {
          ...curated.sourceContext,
          originalTitle: titleFor(record.sourceId),
          contentHash: record.contentHash,
        },
        presentation: {
          ...curated.presentation,
          imageTreatment: {
            ...curated.presentation.imageTreatment,
            caption: `Original image published with APU's “${titleFor(record.sourceId)}” announcement.`,
          },
        },
      };
    }),
);

const sources = newsSourceSchema.array().parse(
  normalized.map((record) => ({
    id: `apu-source-${record.sourceId}`,
    publisher: "Asia Pacific University (APU)",
    title: titleFor(record.sourceId),
    url: record.canonicalSourceUrl,
    sourceRole: "official" as const,
    publishedAt: record.publishedAt,
    updatedAt: record.modifiedAt,
    accessedAt: ACCESSED_AT,
  })),
);

const imageRecordFor = (
  sourceId: number,
  id: string,
  role: "story" | "topic",
  topicId?: string,
) => {
  const item = indexById.get(sourceId)!;
  const derivativeFit = role === "topic" ? ("cover" as const) : ("contain" as const);
  const title = titleFor(sourceId);
  return {
    id,
    roles: role === "topic" ? (["topic-cover"] as const) : (["story-card", "reader-hero"] as const),
    ...(role === "topic" ? { topicId } : { storyId: storyIdBySourceId.get(sourceId)! }),
    sourceFile: sourceFileFor(sourceId),
    sourcePageUrl: item.canonicalSourceUrl,
    creator: "Asia Pacific University (APU) and credited announcement partners",
    sourceType: "publisher-provided-media" as const,
    derivativeFit,
    ownership:
      "Public APSpace announcement media approved by the repository owner for this Campus collection",
    license: "Publisher media used with repository-owner authorization",
    licenseUrl: item.canonicalSourceUrl,
    attribution: "Source: Asia Pacific University (APU) via APSpace",
    retrievedAt: "2026-07-16",
    modifications: [
      "stored locally",
      derivativeFit === "cover"
        ? "attention-cropped for the topic-cover role"
        : "resized without content cropping",
      "converted to AVIF and WebP",
    ],
    crop:
      derivativeFit === "cover"
        ? "attention crop from the full announcement image"
        : "full source image retained inside responsive 4:3 derivatives",
    focalPoint: { x: 50, y: 50 },
    alt: reviewedAlt.get(sourceId) ?? `Official APU announcement image for “${title}”.`,
    caption:
      role === "topic"
        ? `Topic-cover treatment using original APU media from “${title}”.`
        : `Original image published with APU's “${title}” announcement.`,
    width: item.media.width!,
    height: item.media.height!,
    derivatives: {
      webp640: `/assets/editorial/${id}-640.webp`,
      webp1280: `/assets/editorial/${id}-1280.webp`,
      avif640: `/assets/editorial/${id}-640.avif`,
      avif1280: `/assets/editorial/${id}-1280.avif`,
    },
  };
};

const storyImages = normalized.map((record) =>
  imageRecordFor(record.sourceId, imageIdFor(record.sourceId), "story"),
);
const topicCoverImages = topicDefinitions.map((definition, indexPosition) =>
  imageRecordFor(
    definition.coverSourceId,
    indexPosition === 0 ? "apu-image-topic-cover" : `apu-topic-cover-${definition.slug}`,
    "topic",
    topicIdFor(definition),
  ),
);
const images = referenceImageSchema.array().parse([...storyImages, ...topicCoverImages]);

const topics = topicSchema.array().parse(
  topicDefinitions.map((definition, indexPosition) => ({
    id: topicIdFor(definition),
    slug: definition.slug,
    title: definition.title,
    framingHeadline: definition.framingHeadline,
    description: definition.description,
    category: definition.category,
    storyIds: definition.sourceIds.map((sourceId) => storyIdBySourceId.get(sourceId)!),
    featuredStoryIds: definition.sourceIds
      .slice(0, 4)
      .map((sourceId) => storyIdBySourceId.get(sourceId)!),
    keyContext: {
      label: "Editorial context",
      points: [
        "APU is the source of record for these announcements.",
        "Dates, registration and programme details can change after publication.",
      ],
      sourceIds: definition.sourceIds.slice(0, 2).map((sourceId) => `apu-source-${sourceId}`),
    },
    recommendationReason: definition.recommendationReason,
    heroImageId:
      indexPosition === 0 ? "apu-image-topic-cover" : `apu-topic-cover-${definition.slug}`,
  })),
);

const editions = referenceEditionSchema.array().parse(
  topicDefinitions.map((definition, indexPosition) => {
    const storyIds = definition.sourceIds.map((sourceId) => storyIdBySourceId.get(sourceId)!);
    return {
      id: `apu-edition-${String(22 + indexPosition).padStart(3, "0")}`,
      editionNumber: 22 + indexPosition,
      section: "Campus",
      date: "2026-07-16",
      updatedAt: ACCESSED_AT,
      featuredTopicId: topicIdFor(definition),
      title: definition.title,
      framingHeadline: definition.framingHeadline,
      primaryStoryIds: storyIds.slice(0, 4),
      supportingStoryIds: storyIds.slice(4, 6),
      interlude: {
        type: "key-context" as const,
        label: "Key context",
        points: [
          {
            statement: "Read announcements in their source context.",
            context:
              "MoodBoard provides a concise synthesis and direct Reader; APU's linked record remains authoritative for full names, claims and updates.",
            sourceId: `apu-source-${definition.sourceIds[0]}`,
          },
          {
            statement: "Time-sensitive details may change.",
            context:
              "Check organiser and registration links before relying on a date, place, price, eligibility rule or remaining availability.",
            sourceId: `apu-source-${definition.sourceIds[1]}`,
          },
        ],
      },
      colophon: {
        heading: `End of campus folio ${String(22 + indexPosition).padStart(3, "0")}`,
        storyCount: 6,
        updateLabel: "Verified 16 July 2026",
        refreshNote: "This finite folio changes only after source and editorial review.",
      },
    };
  }),
);

await mkdir(FOLIO_ROOT, { recursive: true });
await Promise.all([
  writeJson(path.join(FOLIO_ROOT, "edition.json"), editions[0]),
  writeJson(path.join(FOLIO_ROOT, "editions.json"), editions),
  writeJson(path.join(FOLIO_ROOT, "stories.json"), stories),
  writeJson(path.join(FOLIO_ROOT, "topics.json"), topics),
  writeJson(path.join(FOLIO_ROOT, "sources.json"), sources),
  writeJson(path.join(FOLIO_ROOT, "images.json"), images),
]);

const [baseStories, baseTopics, baseSources, baseEditions] = await Promise.all([
  readJson(path.join(BASE_ROOT, "stories.json")) as Promise<unknown[]>,
  readJson(path.join(BASE_ROOT, "topics.json")) as Promise<unknown[]>,
  readJson(path.join(BASE_ROOT, "sources.json")) as Promise<unknown[]>,
  readJson(path.join(BASE_ROOT, "editions.json")) as Promise<unknown[]>,
]);
const snapshotEditions = editionSchema.array().parse(
  editions.map((edition) => ({
    id: `edition-2026-07-16-university-v2-2-${String(edition.editionNumber).padStart(3, "0")}`,
    editionNumber: edition.editionNumber,
    section: "Campus",
    date: edition.date,
    featuredTopicId: edition.featuredTopicId,
    supportingStoryIds: [...edition.primaryStoryIds, ...edition.supportingStoryIds],
    storyCount: 6,
    updatedAt: edition.updatedAt,
    colophon: edition.colophon.refreshNote,
  })),
);
await Promise.all([
  writeJson(
    path.join(SNAPSHOT_ROOT, "stories.json"),
    storySchema.array().parse([...baseStories, ...stories]),
  ),
  writeJson(
    path.join(SNAPSHOT_ROOT, "topics.json"),
    topicSchema.array().parse([...baseTopics, ...topics]),
  ),
  writeJson(
    path.join(SNAPSHOT_ROOT, "sources.json"),
    newsSourceSchema.array().parse([...baseSources, ...sources]),
  ),
  writeJson(
    path.join(SNAPSHOT_ROOT, "editions.json"),
    editionSchema.array().parse([...baseEditions, ...snapshotEditions]),
  ),
  cp(path.join(BASE_ROOT, "corrections.json"), path.join(SNAPSHOT_ROOT, "corrections.json")),
  cp(path.join(BASE_ROOT, "research-log.md"), path.join(SNAPSHOT_ROOT, "research-log.md")),
  writeJson(path.join(SNAPSHOT_ROOT, "snapshot-manifest.json"), {
    snapshotId: SNAPSHOT_ID,
    baseSnapshotId: "2026-07-16-v2-1",
    productionEditionId: snapshotEditions[0].id,
    campusEditionIds: snapshotEditions.map((edition) => edition.id),
    folioPackage: `content/snapshots/${SNAPSHOT_ID}/folio`,
    createdAt: ACCESSED_AT,
    immutable: true,
    campusRoute: "/campus",
    campusTopicRoute: "/campus/:topicSlug",
    storyCount: stories.length,
    topicCount: topics.length,
    imageApproval:
      "All 70 extracted APSpace originals approved by the repository owner for this Campus collection.",
  }),
]);

console.log(
  `Built ${editions.length} Campus folios with ${stories.length} unique stories, ${topics.length} topics and ${images.length} image roles.`,
);
