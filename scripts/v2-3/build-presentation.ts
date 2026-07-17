import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { referenceEditionSchema, referenceStorySchema } from "../../src/content/reference-schema";
import { topicSchema } from "../../src/content/schema";
import {
  adaptStoryBlocks,
  composeFolio,
  rebalanceEditionPresentations,
  resolveStoryPresentation,
  resolveTopicTheme,
} from "../../src/content/v2-3/presentation-engine";
import {
  V23_SCHEMA_VERSION,
  editorialOverridesSchema,
  imageSignalSchema,
  presentationManifestSchema,
  type PresentationManifest,
  type StoryPresentationV23,
} from "../../src/content/v2-3/presentation-schema";

const root = process.cwd();
const corpus = path.join(root, "content/snapshots/2026-07-16-university-v2-2/folio");
const presentationRoot = path.join(root, "content/presentation/2026-07-17-v2-3");
const readJson = async (file: string) => JSON.parse(await readFile(file, "utf8")) as unknown;

export async function createPresentationManifest(): Promise<PresentationManifest> {
  const [storyInput, topicInput, editionInput, signalInput, overrideInput] = await Promise.all([
    readJson(path.join(corpus, "stories.json")),
    readJson(path.join(corpus, "topics.json")),
    readJson(path.join(corpus, "editions.json")),
    readJson(path.join(presentationRoot, "image-signals.json")),
    readJson(path.join(presentationRoot, "editorial-overrides.json")),
  ]);
  const stories = referenceStorySchema.array().parse(storyInput);
  const topics = topicSchema.array().parse(topicInput);
  const editions = referenceEditionSchema.array().parse(editionInput);
  const signals = imageSignalSchema.array().parse(signalInput);
  const overrides = editorialOverridesSchema.parse(overrideInput);
  const signalById = new Map(signals.map((signal) => [signal.imageId, signal]));
  const themeByTopicId = new Map(
    topics.map((topic) => [topic.id, resolveTopicTheme(topic, overrides.topicThemes[topic.id])]),
  );
  const presentationByStoryId = new Map<string, StoryPresentationV23>();
  const storyBlocks: Record<string, ReturnType<typeof adaptStoryBlocks>> = {};
  for (const story of stories) {
    const theme = themeByTopicId.get(story.topicIds[0]);
    if (!theme) throw new Error(`Story ${story.id} has no V2.3 topic theme.`);
    const signal = signalById.get(story.presentation.storyCardAssetId);
    const presentation = resolveStoryPresentation(
      story,
      theme,
      signal,
      overrides.stories[story.id],
    );
    presentationByStoryId.set(story.id, presentation);
    storyBlocks[story.id] = adaptStoryBlocks(story, presentation.editorialIntent);
  }
  const overriddenStoryIds = new Set(Object.keys(overrides.stories));
  for (let pass = 0; pass < 6; pass += 1) {
    for (const edition of editions)
      rebalanceEditionPresentations(edition, presentationByStoryId, overriddenStoryIds);
  }
  return presentationManifestSchema.parse({
    schemaVersion: V23_SCHEMA_VERSION,
    generatedFrom: "2026-07-16-university-v2-2",
    generatedAt: "2026-07-17T00:00:00+08:00",
    topicThemes: topics.map((topic) => themeByTopicId.get(topic.id)),
    stories: stories.map((story) => presentationByStoryId.get(story.id)),
    storyBlocks,
    compositions: editions.map((edition) => composeFolio(edition, presentationByStoryId)),
  });
}

async function writeManifest() {
  const outputPath = path.join(presentationRoot, "manifest.json");
  const manifest = await createPresentationManifest();
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  console.log(
    `Generated ${manifest.topicThemes.length} themes, ${manifest.stories.length} story presentations, and ${manifest.compositions.length} folio compositions.`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await writeManifest();
