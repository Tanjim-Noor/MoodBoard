import { readFile } from "node:fs/promises";
import path from "node:path";
import { referenceEditionSchema, referenceStorySchema } from "../../src/content/reference-schema";
import { topicSchema } from "../../src/content/schema";
import {
  imageSignalSchema,
  presentationManifestSchema,
} from "../../src/content/v2-3/presentation-schema";
import { createPresentationManifest } from "./build-presentation";

const root = process.cwd();
const corpus = path.join(root, "content/snapshots/2026-07-16-university-v2-2/folio");
const presentationRoot = path.join(root, "content/presentation/2026-07-17-v2-3");
const readJson = async (file: string) => JSON.parse(await readFile(file, "utf8")) as unknown;
const [storedInput, storyInput, topicInput, editionInput, signalInput, tokenInput] =
  await Promise.all([
    readJson(path.join(presentationRoot, "manifest.json")),
    readJson(path.join(corpus, "stories.json")),
    readJson(path.join(corpus, "topics.json")),
    readJson(path.join(corpus, "editions.json")),
    readJson(path.join(presentationRoot, "image-signals.json")),
    readJson(path.join(presentationRoot, "generated/tokens.json")),
  ]);
const manifest = presentationManifestSchema.parse(storedInput);
const stories = referenceStorySchema.array().parse(storyInput);
const topics = topicSchema.array().parse(topicInput);
const editions = referenceEditionSchema.array().parse(editionInput);
const signals = imageSignalSchema.array().parse(signalInput);

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}
assert(
  manifest.stories.length === stories.length,
  `Expected ${stories.length} story presentations; found ${manifest.stories.length}.`,
);
assert(
  manifest.topicThemes.length === topics.length,
  `Expected ${topics.length} topic themes; found ${manifest.topicThemes.length}.`,
);
assert(
  manifest.compositions.length === editions.length,
  `Expected ${editions.length} compositions; found ${manifest.compositions.length}.`,
);
assert(signals.length > 0, "Image-signal manifest is empty.");
const storyIds = new Set(manifest.stories.map((story) => story.storyId));
for (const story of stories) {
  assert(storyIds.has(story.id), `Missing story presentation for ${story.id}.`);
  assert(manifest.storyBlocks[story.id]?.length, `Missing semantic Reader blocks for ${story.id}.`);
}
for (const composition of manifest.compositions) {
  assert(
    composition.diagnostics.length === 0,
    `${composition.editionId}: ${composition.diagnostics.join(" ")}`,
  );
  assert(
    new Set(composition.slots.map((slot) => slot.storyId)).size === 6,
    `${composition.editionId} repeats a story.`,
  );
  assert(
    composition.slots.filter((slot) => slot.dominantSaturation).length <= 1,
    `${composition.editionId} has multiple dominant saturated slots.`,
  );
}
const tokenExists = (tokenPath: string) => {
  let value: unknown = tokenInput;
  for (const part of tokenPath.split("."))
    value =
      value && typeof value === "object" ? (value as Record<string, unknown>)[part] : undefined;
  return typeof value === "string";
};
for (const theme of manifest.topicThemes) {
  assert(tokenExists(theme.canvasToken), `Unknown token ${theme.canvasToken}.`);
  assert(tokenExists(theme.primaryAccentToken), `Unknown token ${theme.primaryAccentToken}.`);
  assert(tokenExists(theme.secondaryAccentToken), `Unknown token ${theme.secondaryAccentToken}.`);
}
for (const presentation of manifest.stories) {
  assert(tokenExists(presentation.accentToken), `Unknown token ${presentation.accentToken}.`);
  assert(tokenExists(presentation.surfaceToken), `Unknown token ${presentation.surfaceToken}.`);
}
const regenerated = await createPresentationManifest();
assert(
  JSON.stringify(regenerated) === JSON.stringify(manifest),
  "Presentation output is not deterministic. Run npm run presentation:build.",
);
console.log(
  `Validated ${manifest.stories.length} stories, ${manifest.topicThemes.length} themes, ${manifest.compositions.length} compositions, ${signals.length} image signals, and deterministic output.`,
);
