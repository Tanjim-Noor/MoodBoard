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
import { CampusMosaicV23 } from "./campus-v2-3/CampusMosaicV23";
import { CampusReaderV23 } from "./campus-v2-3/CampusReaderV23";
import "../styles/campus-v2-3-4.css";

const campusV2Path = (path: string) => path.replace(/^\/campus/, "/campus-v2");
const universityEditionLinksV2 = universityEditionLinks.map((link) => ({
  ...link,
  path: campusV2Path(link.path),
}));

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

export function CampusV2StoryPage() {
  const { slug = "" } = useParams();
  const repository = universityRepositoryForStorySlug(slug);
  return universityStoryBySlug.has(slug) ? (
    <CampusReaderV23
      repository={repository ?? universityRepository}
      homePath={campusV2Path(repository ? universityHomePathForRepository(repository) : "/campus")}
      presentationVersion="2.3.4"
      campusName="Campus V2"
    />
  ) : (
    <NotFoundPage />
  );
}

export function CampusV2MosaicPage() {
  const { topicSlug } = useParams();
  const repository = topicSlug ? universityRepositoryForTopicSlug(topicSlug) : universityRepository;
  if (!repository) return <NotFoundPage />;

  return (
    <CampusMosaicV23
      repository={repository}
      homePath={campusV2Path(universityHomePathForRepository(repository))}
      editionLinks={universityEditionLinksV2}
      activeEditionSlug={topicSlug ?? universityEditionLinksV2.at(0)?.slug ?? ""}
      presentationVersion="2.3.4"
      artDirectionOption="balanced"
      campusVersion="v2"
      rememberScroll={false}
      storyPath={(slug) => `/campus-v2/story/${slug}`}
    />
  );
}
