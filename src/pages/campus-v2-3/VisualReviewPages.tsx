import { Navigate, useParams } from "react-router-dom";
import {
  universityEditionLinks,
  universityHomePathForRepository,
  universityRepository,
  universityRepositoryForStorySlug,
} from "../../content/university-data";
import { CampusMosaicV23 } from "./CampusMosaicV23";
import { CampusReaderV23 } from "./CampusReaderV23";

function variant(value: string | undefined): "a" | "b" {
  return value === "b" ? "b" : "a";
}

export function V231MosaicReviewPage() {
  const { variant: option } = useParams();
  return (
    <CampusMosaicV23
      repository={universityRepository}
      homePath="/campus"
      editionLinks={universityEditionLinks}
      activeEditionSlug={universityEditionLinks.at(0)?.slug ?? ""}
      visualVariant={variant(option)}
      presentationVersion="2.3.1"
    />
  );
}

export function V231ReaderReviewPage() {
  const { variant: option, story = "acca" } = useParams();
  const storySlug =
    story === "acca" ? "acca-accelerate-programme-2026-briefing" : decodeURIComponent(story);
  const repository = universityRepositoryForStorySlug(storySlug);
  if (!repository) return <Navigate to="/review/v2-3-1/reader/acca/a" replace />;
  return (
    <CampusReaderV23
      repository={repository}
      homePath={universityHomePathForRepository(repository)}
      storySlug={storySlug}
      visualVariant={variant(option)}
      presentationVersion="2.3.1"
    />
  );
}

export function V232MosaicReviewPage() {
  return (
    <CampusMosaicV23
      repository={universityRepository}
      homePath="/campus"
      editionLinks={universityEditionLinks}
      activeEditionSlug={universityEditionLinks.at(0)?.slug ?? ""}
      presentationVersion="2.3.2"
    />
  );
}

export function V232ReaderReviewPage() {
  const storySlug = "acca-accelerate-programme-2026-briefing";
  const repository = universityRepositoryForStorySlug(storySlug);
  if (!repository) return <Navigate to="/campus" replace />;
  return (
    <CampusReaderV23
      repository={repository}
      homePath={universityHomePathForRepository(repository)}
      storySlug={storySlug}
      presentationVersion="2.3.2"
    />
  );
}

export function V233MosaicReviewPage() {
  return (
    <CampusMosaicV23
      repository={universityRepository}
      homePath="/campus"
      editionLinks={universityEditionLinks}
      activeEditionSlug={universityEditionLinks.at(0)?.slug ?? ""}
      presentationVersion="2.3.3"
    />
  );
}

export function V233ReaderReviewPage() {
  const storySlug = "acca-accelerate-programme-2026-briefing";
  const repository = universityRepositoryForStorySlug(storySlug);
  if (!repository) return <Navigate to="/campus" replace />;
  return (
    <CampusReaderV23
      repository={repository}
      homePath={universityHomePathForRepository(repository)}
      storySlug={storySlug}
      presentationVersion="2.3.3"
    />
  );
}
