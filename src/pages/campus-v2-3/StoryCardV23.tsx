import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { EditorialImage } from "../../components/EditorialImage";
import { CropAwareEditorialImage } from "../../components/CropAwareEditorialImage";
import {
  BookmarkButton,
  CategoryLabel,
  StoryNumber,
} from "../../components/v2-1/EditorialPrimitives";
import type { FolioRepository } from "../../content/folio-repository";
import type { ReferenceStory } from "../../content/reference-schema";
import type { StoryVisualV231 } from "../../content/v2-3-1/visual-schema";
import type { StoryCropPresentationV232 } from "../../content/v2-3-2/crop-schema";
import type { MandatoryStoryMediaV233 } from "../../content/v2-3-3/media-schema";
import { getV234ArtDirection } from "../../content/v2-3-4/data";
import type { ArtDirectionOption } from "../../content/v2-3-4/art-direction-schema";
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
  presentationVersion = "2.3.1",
  artDirectionOption = "balanced",
  storyPath,
}: {
  story: ReferenceStory;
  presentation: StoryPresentationV23;
  repository: FolioRepository;
  number: number;
  routeBase: string;
  weight: "primary" | "supporting";
  onOpen: () => void;
  visual?: StoryVisualV231 | StoryCropPresentationV232 | MandatoryStoryMediaV233;
  presentationVersion?: "2.3.1" | "2.3.2" | "2.3.3" | "2.3.4";
  artDirectionOption?: ArtDirectionOption;
  storyPath?: (slug: string) => string;
}) {
  const asset = repository.images.find((image) => image.id === presentation.storyCardAssetId);
  const artDirection =
    presentationVersion === "2.3.4" ? getV234ArtDirection(story.id, artDirectionOption) : undefined;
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
      data-presentation-version={presentationVersion}
      data-art-direction-family={artDirection?.treatment.family}
      data-art-direction-option={artDirection?.treatment.option}
      data-art-silhouette={artDirection?.breakpoints.phone.silhouette}
      data-image-placement={artDirection?.breakpoints.phone.imagePlacement}
      data-image-share={artDirection?.breakpoints.phone.imageShare}
      data-headline-scale={artDirection?.breakpoints.phone.headlineScale}
      style={style}
    >
      {artDirection && <span className="v234-card__rule" aria-hidden="true" />}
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
            to={storyPath ? storyPath(story.slug) : `${routeBase}/story/${story.slug}`}
            state={{ fromV23Mosaic: true }}
            onClick={onOpen}
          >
            {visual?.scanHeadline ?? story.headline}
          </Link>
        </h2>
        {presentationVersion === "2.3.1" ||
        (weight === "primary" && visual?.cardFamily === "cover") ? (
          <p>{story.scanSummary}</p>
        ) : null}
        <div className="v23-story-card__footer">
          <span>{story.readingMinutes} min</span>
          <BookmarkButton storyId={story.id} />
        </div>
      </div>
      {asset &&
      visual &&
      visual?.cardMediaMode !== "text-first" &&
      presentationVersion !== "2.3.1" &&
      "derivatives" in visual &&
      visual.derivatives.storyCard ? (
        <CropAwareEditorialImage
          asset={visual.derivatives.storyCard}
          className="v23-story-card__image"
        />
      ) : asset && visual?.cardMediaMode !== "text-first" ? (
        <EditorialImage
          asset={asset}
          className="v23-story-card__image"
          sizes="(min-width: 48rem) 26rem, 48vw"
          objectPosition={`${visual && "cardCrop" in visual ? visual.cardCrop.focalPoint.x : presentation.focalPoint.x}% ${visual && "cardCrop" in visual ? visual.cardCrop.focalPoint.y : presentation.focalPoint.y}%`}
          showCredit={false}
        />
      ) : presentationVersion === "2.3.1" ? (
        <div
          className="v23-story-card__missing-image"
          role="img"
          aria-label={`No licensed story image available for ${story.headline}`}
        >
          <span>Text-first edition</span>
        </div>
      ) : null}
      {artDirection && (
        <span className="v234-card__source-mark" aria-hidden="true">
          {artDirection.treatment.family.split("-")[0]}
        </span>
      )}
      {presentationVersion === "2.3.1" && (
        <span className="v23-story-card__motif" aria-hidden="true" />
      )}
    </article>
  );
}
