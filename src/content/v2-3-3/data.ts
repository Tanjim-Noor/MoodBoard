import manifestJson from "../../../content/presentation/2026-07-17-v2-3-3/manifest.json";
import { mandatoryImageManifestSchema } from "./media-schema";

export const v233MediaManifest = mandatoryImageManifestSchema.parse(manifestJson);
export const v233StoryVisualById = new Map(
  v233MediaManifest.stories.map((record) => [record.storyId, record]),
);
export const v233TopicVisualById = new Map(
  v233MediaManifest.topics.map((record) => [record.topicId, record]),
);
