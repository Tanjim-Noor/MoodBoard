import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { EditorialImage } from "../../components/EditorialImage";
import {
  BookmarkButton,
  CategoryLabel,
  StoryNumber,
} from "../../components/v2-1/EditorialPrimitives";
import type { FolioRepository } from "../../content/folio-repository";
import type { ReferenceStory } from "../../content/reference-schema";
import type { StoryVisualV231 } from "../../content/v2-3-1/visual-schema";
import { tokenPathToCssVariable } from "../../content/v2-3/data";
import type { StoryPresentationV23 } from "../../content/v2-3/presentation-schema";

const contextLabel: Record<StoryPresentationV23["contextualBlock"], string> = {
  "event-details": "Event record",
  "deadline-radar": "Deadline radar",
  "achievement-record": "Achievement record",
  "partnership-scope": "Partnership scope",
  "evidence-summary": "Evidence summary",
  timeline: "Timeline",
  comparison: "Comparison",
  uncertainties: "Uncertainties",
  "qualification-pathway": "Qualification pathway",
  "people-record": "People record",
};

export function StoryCardV23({
  story,
  presentation,
  repository,
  number,
  routeBase,
  weight,
  onOpen,
  visual,
}: {
  story: ReferenceStory;
  presentation: StoryPresentationV23;
  repository: FolioRepository;
  number: number;
  routeBase: string;
  weight: "primary" | "supporting";
  onOpen: () => void;
  visual?: StoryVisualV231;
}) {
  const asset = repository.images.find((image) => image.id === presentation.storyCardAssetId);
  const style = {
    "--v23-card-surface": tokenPathToCssVariable(presentation.surfaceToken),
    "--v23-card-accent": tokenPathToCssVariable(presentation.accentToken),
  } as CSSProperties;
  return (
    <article
      className={`v23-story-card v23-story-card--${presentation.layoutVariant} v23-story-card--${weight} v231-card--${visual?.cardFamily ?? "cover"}`}
      data-image-treatment={presentation.imageTreatment}
      data-media-mode={visual?.cardMediaMode ?? "crop"}
      data-asset-class={visual?.assetClass ?? "documentary-photo"}
      style={style}
    >
      <div className="v23-story-card__copy">
        <div className="v23-story-card__meta">
          <StoryNumber>{String(number).padStart(2, "0")}</StoryNumber>
          <CategoryLabel>{story.category}</CategoryLabel>
        </div>
        <span className="v23-story-card__context">
          {contextLabel[presentation.contextualBlock]}
        </span>
        <h2>
          <Link
            to={`${routeBase}/story/${story.slug}`}
            state={{ fromV23Mosaic: true }}
            onClick={onOpen}
          >
            {visual?.scanHeadline ?? story.headline}
          </Link>
        </h2>
        <p>{story.scanSummary}</p>
        <div className="v23-story-card__footer">
          <span>{story.readingMinutes} min</span>
          <BookmarkButton storyId={story.id} />
        </div>
      </div>
      {asset && visual?.cardMediaMode !== "text-first" ? (
        <EditorialImage
          asset={asset}
          className="v23-story-card__image"
          sizes="(min-width: 48rem) 26rem, 48vw"
          objectPosition={`${visual?.cardCrop.focalPoint.x ?? presentation.focalPoint.x}% ${visual?.cardCrop.focalPoint.y ?? presentation.focalPoint.y}%`}
          showCredit={false}
        />
      ) : (
        <div
          className="v23-story-card__missing-image"
          role="img"
          aria-label={`No licensed story image available for ${story.headline}`}
        >
          <span>Text-first edition</span>
        </div>
      )}
      <span className="v23-story-card__motif" aria-hidden="true" />
    </article>
  );
}
