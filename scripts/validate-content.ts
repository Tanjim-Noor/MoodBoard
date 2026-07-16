import { readFile } from "node:fs/promises";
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
  assertRefs(topic.keyDisagreement.sourceIds, sourceIds, `${topic.id} disagreement`);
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

console.log(
  `Validated ${stories.length} stories, ${topics.length} topics, ${sources.length} sources, ${editions.length} edition, and ${corrections.length} corrections.`,
);
