import editionJson from "../../content/snapshots/2026-07-16-university-v2-2/folio/edition.json";
import imagesJson from "../../content/snapshots/2026-07-16-university-v2-2/folio/images.json";
import sourcesJson from "../../content/snapshots/2026-07-16-university-v2-2/folio/sources.json";
import storiesJson from "../../content/snapshots/2026-07-16-university-v2-2/folio/stories.json";
import topicsJson from "../../content/snapshots/2026-07-16-university-v2-2/folio/topics.json";
import { createFolioMaps, type FolioRepository } from "./folio-repository";
import {
  referenceEditionSchema,
  referenceImageSchema,
  referenceStorySchema,
} from "./reference-schema";
import { newsSourceSchema, topicSchema } from "./schema";

export const universityRepository: FolioRepository = {
  edition: referenceEditionSchema.parse(editionJson),
  stories: referenceStorySchema.array().parse(storiesJson),
  topics: topicSchema.array().parse(topicsJson),
  sources: newsSourceSchema.array().parse(sourcesJson),
  images: referenceImageSchema.array().parse(imagesJson),
};

export const universityMaps = createFolioMaps(universityRepository);
export const universityStoryBySlug = universityMaps.storyBySlug;
