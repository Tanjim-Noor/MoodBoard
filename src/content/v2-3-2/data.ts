import manifestJson from "../../../content/presentation/2026-07-17-v2-3-2/manifest.json";
import { cropManifestSchema } from "./crop-schema";

export const v232CropManifest = cropManifestSchema.parse(manifestJson);
export const v232StoryVisualById = new Map(
  v232CropManifest.stories.map((record) => [record.storyId, record]),
);
export const v232TopicVisualById = new Map(
  v232CropManifest.topics.map((record) => [record.topicId, record]),
);
