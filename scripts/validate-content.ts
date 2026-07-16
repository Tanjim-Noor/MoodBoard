import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  correctionSchema,
  currentSnapshotSchema,
  editionSchema,
  newsSourceSchema,
  storySchema,
  topicSchema,
} from "../src/content/schema.js";
import {
  referenceEditionSchema,
  referenceImageSchema,
  referenceStorySchema,
  referenceTopicSchema,
} from "../src/content/reference-schema.js";
import { universityNewsIndexItemSchema } from "../src/content/university-news-schema.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJson = async (relativePath: string) =>
  JSON.parse(await readFile(path.join(root, relativePath), "utf8")) as unknown;

const current = currentSnapshotSchema.parse(await readJson("content/current.json"));
const base = `content/snapshots/${current.snapshotId}`;
const stories = storySchema.array().parse(await readJson(`${base}/stories.json`));
const topics = topicSchema.array().parse(await readJson(`${base}/topics.json`));
const editions = editionSchema.array().parse(await readJson(`${base}/editions.json`));
const sources = newsSourceSchema.array().parse(await readJson(`${base}/sources.json`));
const corrections = correctionSchema.array().parse(await readJson(`${base}/corrections.json`));

const unique = (values: string[], label: string) => {
  if (new Set(values).size !== values.length) {
    throw new Error(`${label} contains duplicate IDs`);
  }
};

unique(
  stories.map(({ id }) => id),
  "stories",
);
unique(
  stories.map(({ slug }) => slug),
  "story slugs",
);
unique(
  topics.map(({ id }) => id),
  "topics",
);
unique(
  sources.map(({ id }) => id),
  "sources",
);

const storyIds = new Set(stories.map(({ id }) => id));
const topicIds = new Set(topics.map(({ id }) => id));
const sourceIds = new Set(sources.map(({ id }) => id));
const assertRefs = (ids: string[], allowed: Set<string>, label: string) => {
  const missing = ids.filter((id) => !allowed.has(id));
  if (missing.length) throw new Error(`${label}: missing ${missing.join(", ")}`);
};

for (const story of stories) {
  assertRefs(story.topicIds, topicIds, `${story.id} topic references`);
  assertRefs(story.sourceIds, sourceIds, `${story.id} source references`);
  if (story.pullQuote) {
    assertRefs([story.pullQuote.sourceId], sourceIds, `${story.id} pull quote`);
  }
  if (story.keyFact) {
    assertRefs(story.keyFact.sourceIds, sourceIds, `${story.id} key fact`);
  }
  if (story.readerReady && story.body.length < 4) {
    throw new Error(`${story.id} is Reader-ready but has fewer than four body blocks`);
  }
}

for (const topic of topics) {
  assertRefs(topic.storyIds, storyIds, `${topic.id} story references`);
  assertRefs(topic.featuredStoryIds, storyIds, `${topic.id} featured stories`);
  if (topic.keyDisagreement) {
    assertRefs(topic.keyDisagreement.sourceIds, sourceIds, `${topic.id} disagreement`);
  }
  if (topic.keyContext) {
    assertRefs(topic.keyContext.sourceIds, sourceIds, `${topic.id} key context`);
  }
}

for (const edition of editions) {
  assertRefs([edition.featuredTopicId], topicIds, `${edition.id} featured topic`);
  assertRefs(edition.supportingStoryIds, storyIds, `${edition.id} stories`);
  if (edition.storyCount !== edition.supportingStoryIds.length) {
    throw new Error(`${edition.id} storyCount does not match supportingStoryIds`);
  }
}

assertRefs(
  corrections.map(({ storyId }) => storyId),
  storyIds,
  "corrections",
);

const requiredCategories = [
  "Technology & AI",
  "Work & Careers",
  "Education",
  "World",
  "Business & Money",
  "Science",
  "Climate & Environment",
  "Culture & Design",
  "Health & Wellbeing",
  "Malaysia & Southeast Asia",
];
const categories = new Set(stories.map(({ category }) => category));
assertRefs(requiredCategories, categories, "required categories");

if (stories.length < 30) throw new Error("Snapshot must contain at least 30 stories");
if (topics.length < 6) throw new Error("Snapshot must contain at least 6 topics");
if (stories.filter(({ readerReady }) => readerReady).length < 8) {
  throw new Error("Snapshot must contain at least 8 Reader-ready stories");
}
if (!editions.some(({ id }) => id === current.editionId)) {
  throw new Error(`Current edition ${current.editionId} is missing`);
}

const referenceBase = "content/reference-v2-1";
const referenceEdition = referenceEditionSchema.parse(
  await readJson(`${referenceBase}/edition.json`),
);
const referenceStories = referenceStorySchema
  .array()
  .parse(await readJson(`${referenceBase}/stories.json`));
const referenceTopics = referenceTopicSchema
  .array()
  .parse(await readJson(`${referenceBase}/topics.json`));
const referenceSources = newsSourceSchema
  .array()
  .parse(await readJson(`${referenceBase}/sources.json`));
const referenceImages = referenceImageSchema
  .array()
  .parse(await readJson(`${referenceBase}/images.json`));

unique(
  referenceStories.map(({ id }) => id),
  "reference stories",
);
unique(
  referenceStories.map(({ slug }) => slug),
  "reference story slugs",
);
unique(
  referenceSources.map(({ id }) => id),
  "reference sources",
);
unique(
  referenceImages.map(({ id }) => id),
  "reference images",
);

const referenceStoryIds = new Set(referenceStories.map(({ id }) => id));
const referenceTopicIds = new Set(referenceTopics.map(({ id }) => id));
const referenceSourceIds = new Set(referenceSources.map(({ id }) => id));
const referenceImageIds = new Set(referenceImages.map(({ id }) => id));

for (const story of referenceStories) {
  assertRefs(story.topicIds, referenceTopicIds, `${story.id} reference topics`);
  assertRefs(story.sourceIds, referenceSourceIds, `${story.id} reference sources`);
  assertRefs(
    [story.presentation.storyCardAssetId],
    referenceImageIds,
    `${story.id} story-card image`,
  );
  if (story.presentation.readerAssetId) {
    assertRefs([story.presentation.readerAssetId], referenceImageIds, `${story.id} reader image`);
  }
}

assertRefs(
  referenceEdition.primaryStoryIds,
  referenceStoryIds,
  "reference edition primary stories",
);
assertRefs(
  referenceEdition.supportingStoryIds,
  referenceStoryIds,
  "reference edition supporting stories",
);
assertRefs(
  [referenceEdition.featuredTopicId],
  referenceTopicIds,
  "reference edition featured topic",
);
assertRefs(
  (referenceEdition.interlude.type === "disagreement"
    ? referenceEdition.interlude.positions
    : referenceEdition.interlude.points
  ).map(({ sourceId }) => sourceId),
  referenceSourceIds,
  "reference interlude sources",
);

const allReferenceEditionStories = [
  ...referenceEdition.primaryStoryIds,
  ...referenceEdition.supportingStoryIds,
];
if (new Set(allReferenceEditionStories).size !== 6) {
  throw new Error("Reference edition must contain six unique mapped stories");
}
if (referenceImages.length !== 7)
  throw new Error("Reference edition must contain exactly seven image records");

for (const image of referenceImages) {
  if (/^https?:\/\//i.test(image.sourceFile))
    throw new Error(`${image.id} hotlinks its production image`);
  await access(path.join(root, image.sourceFile));
  if (image.storyId) assertRefs([image.storyId], referenceStoryIds, `${image.id} story`);
  if (image.topicId) assertRefs([image.topicId], referenceTopicIds, `${image.id} topic`);
  for (const derivative of Object.values(image.derivatives)) {
    await access(path.join(root, "public", derivative.replace(/^\//, "")));
  }
}

const topicCover = referenceImages.find(({ roles }) => roles.includes("topic-cover"));
const readerHero = referenceImages.find(({ roles }) => roles.includes("reader-hero"));
if (!topicCover || !readerHero)
  throw new Error("Reference edition requires topic-cover and reader-hero roles");
if (topicCover.id === readerHero.id)
  throw new Error("Topic cover may not be reused as the canonical reader hero");

const universityIndex = universityNewsIndexItemSchema
  .array()
  .parse(await readJson("content/university-news/index.json"));
if (universityIndex.length !== 70) {
  throw new Error(
    `University news index must contain exactly 70 records, found ${universityIndex.length}`,
  );
}

const universityBase = "content/snapshots/2026-07-16-university-v2-2/folio";
const universityEdition = referenceEditionSchema.parse(
  await readJson(`${universityBase}/edition.json`),
);
const universityEditions = referenceEditionSchema
  .array()
  .parse(await readJson(`${universityBase}/editions.json`));
const universityStories = referenceStorySchema
  .array()
  .parse(await readJson(`${universityBase}/stories.json`));
const universityTopics = referenceTopicSchema
  .array()
  .parse(await readJson(`${universityBase}/topics.json`));
const universitySources = newsSourceSchema
  .array()
  .parse(await readJson(`${universityBase}/sources.json`));
const universityImages = referenceImageSchema
  .array()
  .parse(await readJson(`${universityBase}/images.json`));
if (universityEdition.editionNumber !== 22) {
  throw new Error("The default Campus route must remain Edition 022");
}
if (
  universityEditions.length !== 12 ||
  universityStories.length !== 70 ||
  universityTopics.length !== 12 ||
  universitySources.length !== 70 ||
  universityImages.length !== 82
) {
  throw new Error(
    "Campus must contain 12 finite folios, 70 stories, 12 topics, 70 sources and 82 local image roles",
  );
}
unique(
  universityStories.map(({ id }) => id),
  "university stories",
);
unique(
  universityStories.map(({ slug }) => slug),
  "university story slugs",
);
unique(
  universityTopics.map(({ id }) => id),
  "university topics",
);
unique(
  universitySources.map(({ id }) => id),
  "university sources",
);
unique(
  universityImages.map(({ id }) => id),
  "university images",
);
const universityStoryIds = new Set(universityStories.map(({ id }) => id));
const universitySourceIds = new Set(universitySources.map(({ id }) => id));
const universityTopicIds = new Set(universityTopics.map(({ id }) => id));
const universityImageIds = new Set(universityImages.map(({ id }) => id));
const universityIndexById = new Map(universityIndex.map((item) => [item.sourceId, item]));
const universityEditionStoryIds: string[] = [];
for (const edition of universityEditions) {
  const editionStories = [...edition.primaryStoryIds, ...edition.supportingStoryIds];
  if (
    edition.primaryStoryIds.length !== 4 ||
    edition.supportingStoryIds.length !== 2 ||
    new Set(editionStories).size !== 6
  ) {
    throw new Error(`${edition.id} must contain four primary and two unique supporting stories`);
  }
  assertRefs(editionStories, universityStoryIds, `${edition.id} university stories`);
  assertRefs([edition.featuredTopicId], universityTopicIds, `${edition.id} university topic`);
  assertRefs(
    (edition.interlude.type === "disagreement"
      ? edition.interlude.positions
      : edition.interlude.points
    ).map(({ sourceId }) => sourceId),
    universitySourceIds,
    `${edition.id} university interlude sources`,
  );
  universityEditionStoryIds.push(...editionStories);
}
if (universityEditionStoryIds.length !== 72 || new Set(universityEditionStoryIds).size !== 70) {
  throw new Error(
    "Campus folios must cover all 70 stories with exactly two cross-topic placements",
  );
}

for (const topic of universityTopics) {
  assertRefs(topic.storyIds, universityStoryIds, `${topic.id} university stories`);
  assertRefs(topic.featuredStoryIds, universityStoryIds, `${topic.id} university featured stories`);
  if (!topic.heroImageId) throw new Error(`${topic.id} is missing a topic-cover image`);
  assertRefs([topic.heroImageId], universityImageIds, `${topic.id} university topic cover`);
}

for (const story of universityStories) {
  assertRefs(story.sourceIds, universitySourceIds, `${story.id} university sources`);
  assertRefs(
    [story.presentation.storyCardAssetId],
    universityImageIds,
    `${story.id} university image`,
  );
  if (!story.sourceContext) throw new Error(`${story.id} is missing university source context`);
  const indexedSource = universityIndexById.get(story.sourceContext.sourceId);
  if (!indexedSource || indexedSource.contentHash !== story.sourceContext.contentHash) {
    throw new Error(`${story.id} source hash no longer matches the 70-record university index`);
  }
}
const sourceContextIds = universityStories.map((story) => story.sourceContext!.sourceId);
if (new Set(sourceContextIds).size !== 70) {
  throw new Error("Every indexed APU source must map to one unique Campus Reader");
}
if (
  universityStories.filter((story) => story.sourceContext?.verificationStatus === "fact-checked")
    .length !== 6 ||
  universityStories.filter((story) => story.sourceContext?.verificationStatus === "needs-review")
    .length !== 64
) {
  throw new Error("Campus review ledger must retain six fact-checked and 64 review-pending briefs");
}
for (const image of universityImages) {
  if (/^https?:\/\//i.test(image.sourceFile))
    throw new Error(`${image.id} hotlinks its production image`);
  await access(path.join(root, image.sourceFile));
  for (const derivative of Object.values(image.derivatives)) {
    await access(path.join(root, "public", derivative.replace(/^\//, "")));
  }
}
if (
  universityImages.filter(({ roles }) => roles.includes("topic-cover")).length !== 12 ||
  universityImages.filter(({ roles }) => roles.includes("reader-hero")).length !== 70
) {
  throw new Error("Campus image ledger must contain 12 topic covers and 70 Reader heroes");
}
if (universityIndex.some((item) => item.media.rightsStatus !== "approved")) {
  throw new Error("All 70 Campus originals must record repository-owner approval");
}

console.log(
  `Validated ${stories.length} root stories, ${universityIndex.length} Campus Readers across ${universityEditions.length} finite folios, and the protected V2.1 reference edition.`,
);
