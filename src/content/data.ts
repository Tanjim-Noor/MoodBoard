import { z } from "zod";
import assetManifestJson from "../../assets/manifest.json";
import currentJson from "../../content/current.json";
import correctionsJson from "../../content/snapshots/2026-07-16-university-v2-2/corrections.json";
import editionsJson from "../../content/snapshots/2026-07-16-university-v2-2/editions.json";
import sourcesJson from "../../content/snapshots/2026-07-16-university-v2-2/sources.json";
import storiesJson from "../../content/snapshots/2026-07-16-university-v2-2/stories.json";
import topicsJson from "../../content/snapshots/2026-07-16-university-v2-2/topics.json";
import {
  correctionSchema,
  currentSnapshotSchema,
  editionSchema,
  newsSourceSchema,
  storySchema,
  topicSchema,
} from "./schema";

const assetManifestSchema = z.object({
  version: z.number().int().positive(),
  generatedAt: z.string().datetime({ offset: true }),
  assets: z.array(
    z.object({
      id: z.string(),
      topicId: z.string(),
      storyId: z.string(),
      sourceFile: z.string(),
      sourceType: z.literal("original-code-native"),
      creator: z.string(),
      ownership: z.string(),
      license: z.string(),
      attribution: z.string(),
      alt: z.string(),
      derivatives: z.object({
        webp640: z.string(),
        webp1280: z.string(),
        avif640: z.string(),
        avif1280: z.string(),
      }),
    }),
  ),
});

export const contentRepository = {
  current: currentSnapshotSchema.parse(currentJson),
  stories: storySchema.array().parse(storiesJson),
  topics: topicSchema.array().parse(topicsJson),
  sources: newsSourceSchema.array().parse(sourcesJson),
  editions: editionSchema.array().parse(editionsJson),
  corrections: correctionSchema.array().parse(correctionsJson),
  assets: assetManifestSchema.parse(assetManifestJson).assets,
};

export const storyById = new Map(contentRepository.stories.map((story) => [story.id, story]));
export const storyBySlug = new Map(contentRepository.stories.map((story) => [story.slug, story]));
export const topicById = new Map(contentRepository.topics.map((topic) => [topic.id, topic]));
export const sourceById = new Map(contentRepository.sources.map((source) => [source.id, source]));
export const assetByStoryId = new Map(
  contentRepository.assets.map((asset) => [asset.storyId, asset]),
);
export const assetByTopicId = new Map(
  contentRepository.assets.map((asset) => [asset.topicId, asset]),
);
export const currentEdition = contentRepository.editions.find(
  ({ id }) => id === contentRepository.current.editionId,
)!;
export type EditorialAsset = (typeof contentRepository.assets)[number];
