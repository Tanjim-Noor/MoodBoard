import fs from "node:fs/promises";
import path from "node:path";
import baseManifest from "../../content/presentation/2026-07-17-v2-3/manifest.json" with { type: "json" };
import overrides from "../../content/presentation/2026-07-17-v2-3-1/editorial-overrides.json" with { type: "json" };
import stories from "../../content/snapshots/2026-07-16-university-v2-2/stories.json" with { type: "json" };
import topics from "../../content/snapshots/2026-07-16-university-v2-2/topics.json" with { type: "json" };
import { visualManifestSchema } from "../../src/content/v2-3-1/visual-schema";

const outputDirectory = path.resolve("content/presentation/2026-07-17-v2-3-1");
const storyById = new Map(stories.map((story) => [story.id, story]));
const topicById = new Map(topics.map((topic) => [topic.id, topic]));

function short(text: string, limit: number) {
  if (text.length <= limit) return text;
  return `${text.slice(0, limit - 1).replace(/\s+\S*$/, "")}…`;
}

const posterVariants = new Set(["culture-poster", "deadline-board", "blueprint-plate"]);
const visualStories = baseManifest.stories.map((presentation) => {
  const story = storyById.get(presentation.storyId);
  if (!story) throw new Error(`Missing story ${presentation.storyId}.`);
  const custom = overrides.stories[presentation.storyId as keyof typeof overrides.stories];
  const poster = posterVariants.has(presentation.layoutVariant);
  const assetClass = custom?.assetClass ?? (poster ? "event-poster" : "documentary-photo");
  const reviewStatus = custom ? "manual" : poster ? "pending" : "automatic";
  const originalRecordAssetId =
    assetClass === "event-poster" || assetClass === "award-graphic" || assetClass === "screenshot"
      ? (presentation.readerHeroAssetId ?? presentation.storyCardAssetId)
      : undefined;
  return {
    schemaVersion: "2.3.1" as const,
    storyId: presentation.storyId,
    scanHeadline: custom?.scanHeadline ?? short(story.headline, 92),
    assetClass,
    cardFamily: custom?.cardFamily ?? (poster ? "document" : "cover"),
    cardMediaMode: custom?.cardMediaMode ?? (poster ? "detail" : "crop"),
    heroMode: custom?.heroMode ?? (poster ? "editorial-pathway" : "documentary"),
    ...(originalRecordAssetId ? { originalRecordAssetId } : {}),
    cardCrop: {
      aspectRatio: "4 / 3",
      focalPoint: presentation.focalPoint,
      fit: "cover" as const,
      reviewStatus,
    },
    readerCrop: {
      aspectRatio: "16 / 9",
      focalPoint: presentation.focalPoint,
      fit: assetClass === "portrait" ? ("contain" as const) : ("cover" as const),
      reviewStatus,
    },
    embeddedTextRisk: custom?.embeddedTextRisk ?? (poster ? "high" : "unknown"),
    reviewStatus,
    reviewNotes:
      poster && !custom ? ["Confirm detail crop preserves essential poster meaning."] : [],
  };
});

const visualTopics = baseManifest.topicThemes.map((theme) => {
  const topic = topicById.get(theme.topicId);
  if (!topic) throw new Error(`Missing topic ${theme.topicId}.`);
  const custom = overrides.topics[theme.topicId as keyof typeof overrides.topics];
  return {
    schemaVersion: "2.3.1" as const,
    topicId: theme.topicId,
    kicker: topic.category,
    shortCopy: custom?.shortCopy ?? short(topic.description, 176),
    coverCrop: {
      aspectRatio: "4 / 3",
      focalPoint: custom?.coverFocalPoint ?? { x: 50, y: 42 },
      fit: "cover" as const,
      reviewStatus: custom ? ("manual" as const) : ("pending" as const),
    },
    reviewStatus: custom ? ("manual" as const) : ("pending" as const),
  };
});

const manifest = visualManifestSchema.parse({
  schemaVersion: "2.3.1",
  generatedFrom: "2026-07-17-v2-3",
  generatedAt: "2026-07-17T00:00:00.000Z",
  stories: visualStories,
  topics: visualTopics,
});

await fs.mkdir(outputDirectory, { recursive: true });
await fs.writeFile(
  path.join(outputDirectory, "manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);
console.log(
  `Built V2.3.1 visual manifest: ${manifest.stories.length} stories, ${manifest.topics.length} topics.`,
);
