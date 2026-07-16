import type { NewsSource, Topic } from "./schema";
import type { ReferenceEdition, ReferenceImage, ReferenceStory } from "./reference-schema";

export type FolioRepository = {
  edition: ReferenceEdition;
  stories: ReferenceStory[];
  topics: Topic[];
  sources: NewsSource[];
  images: ReferenceImage[];
};

export function createFolioMaps(repository: FolioRepository) {
  return {
    storyById: new Map(repository.stories.map((story) => [story.id, story])),
    storyBySlug: new Map(repository.stories.map((story) => [story.slug, story])),
    topicById: new Map(repository.topics.map((topic) => [topic.id, topic])),
    sourceById: new Map(repository.sources.map((source) => [source.id, source])),
    imageById: new Map(repository.images.map((image) => [image.id, image])),
  };
}
