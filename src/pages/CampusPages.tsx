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
import { CampusMosaicV23 } from "./campus-v2-3/CampusMosaicV23";
import { CampusReaderV23 } from "./campus-v2-3/CampusReaderV23";

export function CampusStoryPage() {
  const { slug = "" } = useParams();
  const repository = universityRepositoryForStorySlug(slug);
  return universityStoryBySlug.has(slug) ? (
    <CampusReaderV23
      repository={repository ?? universityRepository}
      homePath={repository ? universityHomePathForRepository(repository) : "/campus"}
      presentationVersion="2.3.3"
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
    <CampusMosaicV23
      repository={repository}
      homePath={universityHomePathForRepository(repository)}
      editionLinks={universityEditionLinks}
      activeEditionSlug={topicSlug ?? universityEditionLinks.at(0)?.slug ?? ""}
      presentationVersion="2.3.3"
    />
  );
}
