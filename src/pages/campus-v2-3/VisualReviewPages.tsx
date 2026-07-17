import { Navigate, useParams } from "react-router-dom";
import {
  universityEditionLinks,
  universityHomePathForRepository,
  universityRepository,
  universityRepositoryForStorySlug,
  universityStoryBySlug,
} from "../../content/university-data";
import { v23PresentationByStoryId } from "../../content/v2-3/data";
import { v233StoryVisualById } from "../../content/v2-3-3/data";
import { getV234ArtDirection, v234GoldenStoryByFamily } from "../../content/v2-3-4/data";
import {
  artDirectionFamilySchema,
  artDirectionOptionSchema,
  type ArtDirectionOption,
} from "../../content/v2-3-4/art-direction-schema";
import { CampusMosaicV23 } from "./CampusMosaicV23";
import { CampusReaderV23 } from "./CampusReaderV23";
import { StoryCardV23 } from "./StoryCardV23";
import { CategoryLabel } from "../../components/v2-1/EditorialPrimitives";
import { Link } from "react-router-dom";
import "../../styles/campus-v2-3-4.css";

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

function v234Option(value: string | undefined): ArtDirectionOption {
  const parsed = artDirectionOptionSchema.safeParse(value);
  return parsed.success ? parsed.data : "balanced";
}

export function V234FolioReviewPage() {
  const { option: optionParam } = useParams();
  const option = v234Option(optionParam);
  return (
    <CampusMosaicV23
      repository={universityRepository}
      homePath={`/review/v2-3-4/folio/${option}`}
      editionLinks={universityEditionLinks.slice(0, 1).map((edition) => ({
        ...edition,
        path: `/review/v2-3-4/folio/${option}`,
      }))}
      activeEditionSlug={universityEditionLinks.at(0)?.slug ?? ""}
      presentationVersion="2.3.4"
      artDirectionOption={option}
      showArtDirectionStatus
      storyPath={(slug) => `/review/v2-3-4/reader/${slug}/${option}`}
    />
  );
}

export function V234ReaderReviewPage() {
  const { storySlug = "acca-accelerate-programme-2026-briefing", option: optionParam } =
    useParams();
  const option = v234Option(optionParam);
  const repository = universityRepositoryForStorySlug(storySlug);
  if (!repository) return <Navigate to={`/review/v2-3-4/folio/${option}`} replace />;
  return (
    <CampusReaderV23
      repository={repository}
      homePath={`/review/v2-3-4/folio/${option}`}
      storySlug={storySlug}
      presentationVersion="2.3.4"
      artDirectionOption={option}
      showArtDirectionLabel
    />
  );
}

export function V234ReferenceArtboardPage() {
  const { family: familyParam } = useParams();
  const familyResult = artDirectionFamilySchema.safeParse(familyParam);
  if (!familyResult.success)
    return <Navigate to="/review/v2-3-4/reference/documentary-statement" replace />;
  const family = familyResult.data;
  const storyId = v234GoldenStoryByFamily.get(family)!;
  const story = [...universityStoryBySlug.values()].find((candidate) => candidate.id === storyId)!;
  const repository = universityRepositoryForStorySlug(story.slug)!;
  const presentation = v23PresentationByStoryId.get(storyId)!;
  const visual = v233StoryVisualById.get(storyId)!;
  const direction = getV234ArtDirection(storyId, "balanced")!;
  return (
    <main
      className="v234-reference v23-shell"
      id="main-content"
      data-family={family}
      data-presentation-version="2.3.4"
      data-art-direction-option="balanced"
    >
      <header>
        <CategoryLabel>V2.3.4 reference artboard</CategoryLabel>
        <h1>{family.replaceAll("-", " ")}</h1>
        <p>{direction.brief.editorialGoal}</p>
        <nav aria-label="Reference treatments">
          {[...v234GoldenStoryByFamily.keys()].map((item) => (
            <Link
              key={item}
              to={`/review/v2-3-4/reference/${item}`}
              aria-current={item === family ? "page" : undefined}
            >
              {item.replaceAll("-", " ")}
            </Link>
          ))}
        </nav>
      </header>
      <section className="v234-reference__stage" aria-label={`${family} balanced card reference`}>
        <StoryCardV23
          story={story}
          presentation={presentation}
          repository={repository}
          number={1}
          routeBase="/campus"
          weight="primary"
          onOpen={() => undefined}
          visual={visual}
          presentationVersion="2.3.4"
          artDirectionOption="balanced"
          storyPath={(slug) => `/review/v2-3-4/reader/${slug}/balanced`}
        />
        <aside>
          <span>Subject priority</span>
          <strong>{direction.brief.subjectPriority}</strong>
          <span>Silhouette</span>
          <strong>{direction.treatment.silhouette}</strong>
          <span>Text policy</span>
          <strong>{direction.treatment.embeddedTextPolicy}</strong>
          <span>Human gate</span>
          <strong>Pending</strong>
        </aside>
      </section>
      <p className="v234-reference__back">
        <Link to="/review/v2-3-4/folio/balanced">Open balanced folio</Link>
      </p>
    </main>
  );
}
