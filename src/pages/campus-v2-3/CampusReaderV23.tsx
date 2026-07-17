import { ArrowLeft, ArrowUpRight, Bookmark, Check, Ellipsis, Share2 } from "lucide-react";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { EditorialImage } from "../../components/EditorialImage";
import { CropAwareEditorialImage } from "../../components/CropAwareEditorialImage";
import { CategoryLabel } from "../../components/v2-1/EditorialPrimitives";
import { createFolioMaps, type FolioRepository } from "../../content/folio-repository";
import {
  tokenPathToCssVariable,
  v23BlocksByStoryId,
  v23PresentationByStoryId,
  v23ThemeByTopicId,
} from "../../content/v2-3/data";
import { v231StoryVisualById } from "../../content/v2-3-1/data";
import { v232StoryVisualById } from "../../content/v2-3-2/data";
import { v233StoryVisualById } from "../../content/v2-3-3/data";
import { getV234ArtDirection } from "../../content/v2-3-4/data";
import type { ArtDirectionOption } from "../../content/v2-3-4/art-direction-schema";
import { formatAbsoluteDate, formatRelativeDate, formatSourceRole } from "../../lib/editorial";
import { updatePreferences, usePreferences } from "../../lib/preferences";
import { StoryBlocksV23 } from "./StoryBlocksV23";
import "../../styles/reference-v2-1.css";
import "../../styles/campus-v2-3.css";

export function CampusReaderV23({
  repository,
  homePath,
  storySlug,
  visualVariant = "selected",
  presentationVersion = "2.3.3",
  artDirectionOption = "balanced",
  campusName = "Campus",
  showArtDirectionLabel = false,
}: {
  repository: FolioRepository;
  homePath: string;
  storySlug?: string;
  visualVariant?: "selected" | "a" | "b";
  presentationVersion?: "2.3.1" | "2.3.2" | "2.3.3" | "2.3.4";
  artDirectionOption?: ArtDirectionOption;
  campusName?: "Campus" | "Campus V2";
  showArtDirectionLabel?: boolean;
}) {
  const { slug: routeSlug = "" } = useParams();
  const slug = storySlug ?? routeSlug;
  const maps = useMemo(() => createFolioMaps(repository), [repository]);
  const story = maps.storyBySlug.get(slug);
  const navigate = useNavigate();
  const location = useLocation();
  const { savedStoryIds } = usePreferences();
  const [shareStatus, setShareStatus] = useState("");
  const presentation = story ? v23PresentationByStoryId.get(story.id) : undefined;
  const visual = story
    ? presentationVersion === "2.3.3" || presentationVersion === "2.3.4"
      ? v233StoryVisualById.get(story.id)
      : presentationVersion === "2.3.2"
        ? v232StoryVisualById.get(story.id)
        : v231StoryVisualById.get(story.id)
    : undefined;
  const blocks = story ? v23BlocksByStoryId.get(story.id) : undefined;
  const artDirection =
    story && presentationVersion === "2.3.4"
      ? getV234ArtDirection(story.id, artDirectionOption)
      : undefined;
  const topic = story ? maps.topicById.get(story.topicIds[0] ?? "") : undefined;
  const theme = topic ? v23ThemeByTopicId.get(topic.id) : undefined;
  const sources =
    story?.sourceIds
      .map((id) => maps.sourceById.get(id))
      .filter((source) => source !== undefined) ?? [];

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (story) document.title = `${story.headline} · MoodBoard`;
    return () => {
      document.title = "MoodBoard";
    };
  }, [story]);

  useEffect(() => {
    const updateProgress = () => {
      const root = document.documentElement;
      const available = root.scrollHeight - root.clientHeight;
      root.style.setProperty(
        "--v23-reader-progress",
        `${available > 0 ? Math.min(100, (root.scrollTop / available) * 100) : 0}%`,
      );
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  if (!story || !presentation || !visual || !blocks || !theme) {
    return (
      <main id="main-content" className="v23-reader-not-found">
        <CategoryLabel>Story not found</CategoryLabel>
        <h1>This story is not in the Campus presentation manifest.</h1>
        <Link to={homePath}>Return to Campus Mosaic</Link>
      </main>
    );
  }

  const imageId = presentation.readerHeroAssetId ?? presentation.storyCardAssetId;
  const asset = imageId ? maps.imageById.get(imageId) : undefined;
  const saved = savedStoryIds.includes(story.id);
  const fromMosaic = Boolean(
    (location.state as { fromV23Mosaic?: boolean; fromV21Mosaic?: boolean } | null)
      ?.fromV23Mosaic || (location.state as { fromV21Mosaic?: boolean } | null)?.fromV21Mosaic,
  );
  const goBack = () => (fromMosaic ? navigate(-1) : navigate(homePath));
  const toggleSaved = () =>
    updatePreferences((current) => ({
      ...current,
      savedStoryIds: current.savedStoryIds.includes(story.id)
        ? current.savedStoryIds.filter((id) => id !== story.id)
        : [...current.savedStoryIds, story.id],
    }));
  const shareStory = async () => {
    const payload = { title: story.headline, text: story.standfirst, url: window.location.href };
    const nativeShare = typeof navigator.share === "function";
    try {
      if (nativeShare) await navigator.share(payload);
      else await navigator.clipboard.writeText(window.location.href);
      setShareStatus(nativeShare ? "Story shared." : "Story link copied.");
    } catch (error) {
      if ((error as DOMException).name !== "AbortError") setShareStatus("Sharing is unavailable.");
    }
  };
  const style = {
    "--v23-canvas": tokenPathToCssVariable(theme.canvasToken),
    "--v23-accent": tokenPathToCssVariable(presentation.accentToken),
    "--v23-secondary": tokenPathToCssVariable(theme.secondaryAccentToken),
    "--v23-reader-surface": tokenPathToCssVariable(presentation.surfaceToken),
  } as CSSProperties;

  return (
    <div
      className="v23-reader-shell"
      data-atmosphere={theme.atmosphere}
      data-variant={presentation.layoutVariant}
      data-visual-variant={visualVariant}
      data-hero-mode={visual.heroMode}
      data-asset-class={visual.assetClass}
      data-presentation-version={presentationVersion}
      data-media-policy={
        presentationVersion === "2.3.3" || presentationVersion === "2.3.4"
          ? "mandatory-image"
          : undefined
      }
      data-art-direction-family={artDirection?.treatment.family}
      data-art-direction-option={artDirection?.treatment.option}
      data-source-format={"sourceFormat" in visual ? visual.sourceFormat : undefined}
      data-visual-content={"visualContent" in visual ? visual.visualContent : undefined}
      style={style}
    >
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="v23-reader-header">
        <div className="v23-reader-header__inner">
          <button type="button" onClick={goBack} aria-label="Back to Mosaic">
            <ArrowLeft aria-hidden="true" size={20} />
          </button>
          <Link
            to={homePath}
            className="v23-reader-wordmark"
            aria-label={`MoodBoard ${campusName} home`}
          >
            MoodBoard <span aria-hidden="true">◆</span>
          </Link>
          <div className="v23-reader-header__actions">
            <button
              type="button"
              onClick={toggleSaved}
              aria-label={saved ? "Remove story from saved" : "Save story"}
              aria-pressed={saved}
            >
              {saved ? (
                <Check aria-hidden="true" size={19} />
              ) : (
                <Bookmark aria-hidden="true" size={19} />
              )}
            </button>
            <button type="button" onClick={shareStory} aria-label="Share story">
              <Share2 aria-hidden="true" size={19} />
            </button>
            <details>
              <summary aria-label="Open story menu">
                <Ellipsis aria-hidden="true" size={20} />
              </summary>
              <nav aria-label="Story sections">
                <a href="#v23-sources">Sources</a>
                <a href="#v23-corrections">Corrections</a>
              </nav>
            </details>
          </div>
          <p className="sr-only" aria-live="polite">
            {shareStatus}
          </p>
        </div>
        <span className="v23-reader-progress" aria-hidden="true">
          <span />
        </span>
      </header>

      <main id="main-content" className="v23-reader">
        <article>
          <header className="v23-reader-opening">
            {artDirection && showArtDirectionLabel && (
              <p className="v234-reader-treatment">
                {artDirection.treatment.family.replaceAll("-", " ")} · calmer Reader treatment
              </p>
            )}
            <div className="v23-reader-folio">
              <span>Edition {String(repository.edition.editionNumber).padStart(3, "0")}</span>
              <span>/</span>
              <span>{repository.edition.section}</span>
              <span>/</span>
              <span>{story.readingMinutes} min</span>
            </div>
            <div className="v23-reader-kicker">
              <CategoryLabel>{story.category}</CategoryLabel>
              <span>{presentation.editorialIntent.contentKind.replaceAll("-", " ")}</span>
              <time dateTime={story.publishedAt} title={formatRelativeDate(story.publishedAt)}>
                {formatAbsoluteDate(story.publishedAt)}
              </time>
            </div>
            <h1>{visual.scanHeadline}</h1>
            <p className="v23-reader-standfirst">{story.standfirst}</p>
            <p className="v23-reader-trust v231-trust-line">
              MoodBoard synthesis · {sources.length} verified{" "}
              {sources.length === 1 ? "source" : "sources"} · Original record linked below
            </p>
          </header>

          {(presentationVersion === "2.3.1" || visual.heroMode !== "text-first") && (
            <figure
              className="v23-reader-hero"
              data-treatment={
                presentationVersion === "2.3.3"
                  ? "mandatory-image"
                  : (artDirection?.treatment.imageTreatment ?? presentation.imageTreatment)
              }
            >
              {visual.heroMode === "editorial-pathway" && visualVariant !== "b" ? (
                <div
                  className="v231-pathway-hero"
                  role="img"
                  aria-label={`Editorial pathway for ${story.headline}`}
                >
                  <span>Briefing</span>
                  <i aria-hidden="true" />
                  <span>Eligibility</span>
                  <i aria-hidden="true" />
                  <span>Action</span>
                </div>
              ) : asset &&
                presentationVersion !== "2.3.1" &&
                "derivatives" in visual &&
                visual.derivatives.readerHero ? (
                <CropAwareEditorialImage
                  asset={visual.derivatives.readerHero}
                  className="v232-reader-hero-image"
                  eager
                />
              ) : asset ? (
                <EditorialImage
                  asset={asset}
                  eager
                  sizes="(min-width: 52rem) 52rem, 100vw"
                  objectPosition={`${"readerCrop" in visual ? visual.readerCrop.focalPoint.x : 50}% ${"readerCrop" in visual ? visual.readerCrop.focalPoint.y : 50}%`}
                  showCredit={false}
                />
              ) : (
                <div
                  className="v23-reader-hero__fallback"
                  role="img"
                  aria-label={`No licensed Reader image available for ${story.headline}`}
                >
                  Text-first Reader
                </div>
              )}
              {asset && (visual.heroMode !== "editorial-pathway" || visualVariant === "b") && (
                <figcaption>
                  {presentationVersion === "2.3.3" || presentationVersion === "2.3.4"
                    ? "Approved role-specific crop from the original APU record."
                    : presentationVersion === "2.3.2" && story.id === "apu-story-acca-accelerate"
                      ? "Editorial crop from the original APU and ACCA announcement."
                      : asset.caption}{" "}
                  <span>{asset.attribution}</span>
                </figcaption>
              )}
            </figure>
          )}

          <StoryBlocksV23
            blocks={blocks}
            consolidated
            compactPathway={
              presentationVersion !== "2.3.1" && story.id === "apu-story-acca-accelerate"
            }
          />

          {asset &&
            visual.originalRecordAssetId &&
            (presentationVersion !== "2.3.1" || visual.heroMode === "editorial-pathway") && (
              <figure className="v231-original-record">
                <EditorialImage
                  asset={asset}
                  eager={presentationVersion === "2.3.3" || presentationVersion === "2.3.4"}
                  sizes="(min-width: 52rem) 32rem, 88vw"
                  showCredit={false}
                />
                <figcaption>
                  <strong>Original APU announcement</strong>
                  <span>Full source artwork retained as the evidence record.</span>
                </figcaption>
              </figure>
            )}

          <section
            className="v23-reader-sources"
            id="v23-sources"
            aria-labelledby="v23-sources-heading"
          >
            <header>
              <CategoryLabel>Source transparency</CategoryLabel>
              <h2 id="v23-sources-heading">Sources ({sources.length})</h2>
            </header>
            <div>
              {sources.map((source, index) =>
                source.url ? (
                  <a
                    key={source.id}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open source: ${source.publisher}, ${formatSourceRole(source.sourceRole)}`}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>
                      <strong>{source.publisher}</strong>
                      <b>{source.title}</b>
                      <small>
                        {formatSourceRole(source.sourceRole)}
                        {source.publishedAt ? ` · ${formatAbsoluteDate(source.publishedAt)}` : ""}
                      </small>
                    </span>
                    <ArrowUpRight aria-hidden="true" size={20} />
                  </a>
                ) : (
                  <div key={source.id} className="v23-source-row v23-source-row--unlinked">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>
                      <strong>{source.publisher}</strong>
                      <b>{source.title}</b>
                      <small>{formatSourceRole(source.sourceRole)}</small>
                    </span>
                  </div>
                ),
              )}
            </div>
          </section>

          <section className="v23-reader-corrections" id="v23-corrections">
            <details>
              <summary>Corrections and accountability</summary>
              <p>
                {story.correctionNote ??
                  `No corrections recorded for this story as of ${repository.edition.date}.`}
              </p>
              <Link to="/about-sources">Read the editorial and correction method</Link>
            </details>
          </section>
        </article>
      </main>
    </div>
  );
}
