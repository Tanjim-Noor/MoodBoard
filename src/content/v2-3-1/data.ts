import manifestJson from "../../../content/presentation/2026-07-17-v2-3-1/manifest.json";
import { visualManifestSchema } from "./visual-schema";

export const v231VisualManifest = visualManifestSchema.parse(manifestJson);
export const v231StoryVisualById = new Map(
  v231VisualManifest.stories.map((record) => [record.storyId, record]),
);
export const v231TopicVisualById = new Map(
  v231VisualManifest.topics.map((record) => [record.topicId, record]),
);
