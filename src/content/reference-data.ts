import editionJson from "../../content/reference-v2-1/edition.json";
import imagesJson from "../../content/reference-v2-1/images.json";
import sourcesJson from "../../content/reference-v2-1/sources.json";
import storiesJson from "../../content/reference-v2-1/stories.json";
import topicsJson from "../../content/reference-v2-1/topics.json";
import { newsSourceSchema, type Story } from "./schema";
import { createFolioMaps, type FolioRepository } from "./folio-repository";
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

export const referenceRepository: FolioRepository = { edition, stories, topics, sources, images };
const referenceMaps = createFolioMaps(referenceRepository);
export const referenceStoryById = referenceMaps.storyById;
export const referenceStoryBySlug = referenceMaps.storyBySlug;
export const referenceTopicById = referenceMaps.topicById;
export const referenceSourceById = referenceMaps.sourceById;
export const referenceImageById = referenceMaps.imageById;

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
