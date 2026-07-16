import editionJson from "../../content/reference-v2-1/edition.json";
import imagesJson from "../../content/reference-v2-1/images.json";
import sourcesJson from "../../content/reference-v2-1/sources.json";
import storiesJson from "../../content/reference-v2-1/stories.json";
import topicsJson from "../../content/reference-v2-1/topics.json";
import { newsSourceSchema, type Story } from "./schema";
import {
  mosaicVariantSchema,
  referenceEditionSchema,
  referenceImageSchema,
  referenceStorySchema,
  referenceTopicSchema,
  type MosaicVariant,
} from "./reference-schema";

const edition = referenceEditionSchema.parse(editionJson);
const stories = referenceStorySchema.array().parse(storiesJson);
const topics = referenceTopicSchema.array().parse(topicsJson);
const sources = newsSourceSchema.array().parse(sourcesJson);
const images = referenceImageSchema.array().parse(imagesJson);

export const referenceRepository = { edition, stories, topics, sources, images };
export const referenceStoryById = new Map(stories.map((story) => [story.id, story]));
export const referenceStoryBySlug = new Map(stories.map((story) => [story.slug, story]));
export const referenceTopicById = new Map(topics.map((topic) => [topic.id, topic]));
export const referenceSourceById = new Map(sources.map((source) => [source.id, source]));
export const referenceImageById = new Map(images.map((image) => [image.id, image]));

export type LegacyPresentationContext = {
  imageOrientation?: "portrait" | "landscape" | "square";
  evidenceType?: "documentary" | "research" | "conceptual" | "general";
};

export function fallbackMosaicVariant(
  story: Story,
  index = 0,
  context: LegacyPresentationContext = {},
): MosaicVariant {
  const category = story.category.toLowerCase();
  if (story.sensitiveContent?.hasWarning || context.evidenceType === "documentary") {
    return "world-support";
  }
  if (story.contentType === "explainer") return "explainer";
  if (category.includes("education")) return "education";
  if (
    category.includes("work") ||
    category.includes("career") ||
    context.evidenceType === "research"
  )
    return "work";
  if (category.includes("world")) return "world-support";
  if (category.includes("culture")) return "culture-support";
  if (story.headline.length > 74 && context.imageOrientation === "portrait") return "education";
  if (context.evidenceType === "conceptual") return "explainer";
  return mosaicVariantSchema.options[index % 4] ?? "technology";
}

export function adaptLegacyStoryPresentation(
  story: Story,
  index = 0,
  context: LegacyPresentationContext = {},
) {
  return {
    mosaicVariant: fallbackMosaicVariant(story, index, context),
    storyCardAssetId: story.imageId ?? "",
    readerAssetId: story.imageId,
    accent: "var(--cobalt)",
  };
}
