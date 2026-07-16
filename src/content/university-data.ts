import editionJson from "../../content/snapshots/2026-07-16-university-v2-2/folio/edition.json";
import editionsJson from "../../content/snapshots/2026-07-16-university-v2-2/folio/editions.json";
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

const stories = referenceStorySchema.array().parse(storiesJson);
const topics = topicSchema.array().parse(topicsJson);
const sources = newsSourceSchema.array().parse(sourcesJson);
const images = referenceImageSchema.array().parse(imagesJson);
const editions = referenceEditionSchema.array().parse(editionsJson);

const repositoryForEdition = (edition: (typeof editions)[number]): FolioRepository => ({
  edition,
  stories,
  topics,
  sources,
  images,
});

export const universityEditionLinks = editions.map((edition, index) => ({
  editionNumber: edition.editionNumber,
  slug: topics.find((topic) => topic.id === edition.featuredTopicId)!.slug,
  title: edition.title,
  path:
    index === 0
      ? "/campus"
      : `/campus/${topics.find((topic) => topic.id === edition.featuredTopicId)!.slug}`,
}));

const universityRepositoryByTopicSlug = new Map(
  editions.map((edition) => [
    topics.find((topic) => topic.id === edition.featuredTopicId)!.slug,
    repositoryForEdition(edition),
  ]),
);

const universityRepositoryByStoryId = new Map<string, FolioRepository>();
for (const edition of editions) {
  const repository = repositoryForEdition(edition);
  for (const storyId of [...edition.primaryStoryIds, ...edition.supportingStoryIds]) {
    if (!universityRepositoryByStoryId.has(storyId)) {
      universityRepositoryByStoryId.set(storyId, repository);
    }
  }
}

export const universityRepository = repositoryForEdition(referenceEditionSchema.parse(editionJson));

export const universityRepositoryForTopicSlug = (slug: string) =>
  universityRepositoryByTopicSlug.get(slug);

export const universityRepositoryForStorySlug = (slug: string) => {
  const story = stories.find((candidate) => candidate.slug === slug);
  return story ? universityRepositoryByStoryId.get(story.id) : undefined;
};

export const universityHomePathForRepository = (repository: FolioRepository) =>
  universityEditionLinks.find(
    (edition) => edition.editionNumber === repository.edition.editionNumber,
  )?.path ?? "/campus";

export const universityMaps = createFolioMaps(universityRepository);
export const universityStoryBySlug = new Map(stories.map((story) => [story.slug, story]));
