import { useParams } from "react-router-dom";
import {
  universityEditionLinks,
  universityHomePathForRepository,
  universityRepository,
  universityRepositoryForStorySlug,
  universityRepositoryForTopicSlug,
  universityStoryBySlug,
} from "../content/university-data";
import { NotFoundPage } from "./NotFoundPage";
import { ReferenceMosaicPage } from "./ReferenceMosaicPage";
import { ReferenceReaderPage } from "./ReferenceReaderPage";

export function CampusStoryPage() {
  const { slug = "" } = useParams();
  const repository = universityRepositoryForStorySlug(slug);
  return universityStoryBySlug.has(slug) ? (
    <ReferenceReaderPage
      routeBase="/campus"
      repository={repository ?? universityRepository}
      homePathOverride={repository ? universityHomePathForRepository(repository) : "/campus"}
    />
  ) : (
    <NotFoundPage />
  );
}

export function CampusMosaicPage() {
  const { topicSlug } = useParams();
  const repository = topicSlug ? universityRepositoryForTopicSlug(topicSlug) : universityRepository;
  if (!repository) return <NotFoundPage />;

  return (
    <ReferenceMosaicPage
      routeBase="/campus"
      repository={repository}
      homePathOverride={universityHomePathForRepository(repository)}
      editionLinks={universityEditionLinks}
      activeEditionSlug={topicSlug ?? universityEditionLinks.at(0)?.slug ?? ""}
    />
  );
}
