import { format } from "date-fns";
import { ChevronDown, Sparkles } from "lucide-react";
import { useEffect, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { EditorialImage } from "../../components/EditorialImage";
import { CropAwareEditorialImage } from "../../components/CropAwareEditorialImage";
import {
  CategoryLabel,
  ReferenceBottomNav,
  ReferenceHeader,
} from "../../components/v2-1/EditorialPrimitives";
import { createFolioMaps, type FolioRepository } from "../../content/folio-repository";
import {
  tokenPathToCssVariable,
  v23CompositionByEditionId,
  v23PresentationByStoryId,
  v23ThemeByTopicId,
} from "../../content/v2-3/data";
import { v231StoryVisualById, v231TopicVisualById } from "../../content/v2-3-1/data";
import { v232StoryVisualById, v232TopicVisualById } from "../../content/v2-3-2/data";
import { v233StoryVisualById, v233TopicVisualById } from "../../content/v2-3-3/data";
import type { ArtDirectionOption } from "../../content/v2-3-4/art-direction-schema";
import { getPreferences, updatePreferences } from "../../lib/preferences";
import { StoryCardV23 } from "./StoryCardV23";
import "../../styles/reference-v2-1.css";
import "../../styles/campus-v2-3.css";

type EditionLink = { editionNumber: number; slug: string; title: string; path: string };

function EditionInterludeV23({
  repository,
  presentationVersion,
}: {
  repository: FolioRepository;
  presentationVersion: "2.3.1" | "2.3.2" | "2.3.3" | "2.3.4";
}) {
  if (presentationVersion === "2.3.4") {
    const maps = createFolioMaps(repository);
    const storyIds = [
      ...repository.edition.primaryStoryIds,
      ...repository.edition.supportingStoryIds,
    ];
    return (
      <section className="v23-interlude v234-context" aria-labelledby="v23-interlude-heading">
        <header>
          <CategoryLabel>Editorial route map</CategoryLabel>
          <h2 id="v23-interlude-heading">Choose a route by what you need next.</h2>
          <p>Learn, qualify, prove, partner, compete, then gather.</p>
        </header>
        <ol>
          {storyIds.map((storyId, index) => {
            const story = maps.storyById.get(storyId);
            return story ? (
              <li key={storyId}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{story.category}</strong>
                <small>{index < 4 ? "Primary route" : "Next route"}</small>
              </li>
            ) : null;
          })}
        </ol>
      </section>
    );
  }
  if (presentationVersion === "2.3.3") {
    const maps = createFolioMaps(repository);
    const storyIds = [
      ...repository.edition.primaryStoryIds,
      ...repository.edition.supportingStoryIds,
    ];
    return (
      <section className="v23-interlude v233-context" aria-labelledby="v23-interlude-heading">
        <header>
          <CategoryLabel>Folio pathway</CategoryLabel>
          <h2 id="v23-interlude-heading">Six visual routes through this topic</h2>
        </header>
        <ol>
          {storyIds.map((storyId, index) => {
            const story = maps.storyById.get(storyId);
            return story ? (
              <li key={storyId}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{story.category}</strong>
              </li>
            ) : null;
          })}
        </ol>
      </section>
    );
  }
  if (presentationVersion === "2.3.2") {
    const maps = createFolioMaps(repository);
    const categories = [
      ...new Set(
        [...repository.edition.primaryStoryIds, ...repository.edition.supportingStoryIds]
          .map((storyId) => maps.storyById.get(storyId)?.category)
          .filter((category) => category !== undefined),
      ),
    ];
    return (
      <section className="v23-interlude v232-context" aria-labelledby="v23-interlude-heading">
        <header>
          <CategoryLabel>Folio context</CategoryLabel>
          <h2 id="v23-interlude-heading">A practical map of this topic</h2>
        </header>
        <div className="v23-interlude__positions">
          <article>
            <h3>Move from learning to opportunity.</h3>
            <p>
              This edition connects {categories.join(", ")} through workshops, credentials,
              recognition, partnership and campus participation.
            </p>
          </article>
          <article>
            <h3>Use each Reader as the next step.</h3>
            <p>
              Open the story that matches your goal, then confirm its date, eligibility and official
              action with the linked APU record.
            </p>
          </article>
        </div>
      </section>
    );
  }
  const sourceById = createFolioMaps(repository).sourceById;
  const interlude = repository.edition.interlude;
  const positions = interlude.type === "disagreement" ? interlude.positions : interlude.points;
  return (
    <section className="v23-interlude" aria-labelledby="v23-interlude-heading">
      <header>
        <CategoryLabel>Why these stories belong together</CategoryLabel>
        <h2 id="v23-interlude-heading">{repository.edition.framingHeadline}</h2>
      </header>
      <div className="v23-interlude__positions">
        {positions.map((position) => (
          <article key={position.sourceId}>
            <h3>{position.statement}</h3>
            <p>{position.context}</p>
            {sourceById.get(position.sourceId) && (
              <span>{sourceById.get(position.sourceId)?.publisher}</span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export function CampusMosaicV23({
  repository,
  homePath,
  editionLinks,
  activeEditionSlug,
  visualVariant = "selected",
  presentationVersion = "2.3.3",
  artDirectionOption = "balanced",
  storyPath,
  campusVersion = "current",
  showArtDirectionStatus = false,
  rememberScroll = true,
}: {
  repository: FolioRepository;
  homePath: string;
  editionLinks: EditionLink[];
  activeEditionSlug: string;
  visualVariant?: "selected" | "a" | "b";
  presentationVersion?: "2.3.1" | "2.3.2" | "2.3.3" | "2.3.4";
  artDirectionOption?: ArtDirectionOption;
  storyPath?: (slug: string) => string;
  campusVersion?: "current" | "v2";
  showArtDirectionStatus?: boolean;
  rememberScroll?: boolean;
}) {
  const maps = createFolioMaps(repository);
  const edition = repository.edition;
  const topic = maps.topicById.get(edition.featuredTopicId);
  const theme = v23ThemeByTopicId.get(edition.featuredTopicId);
  const composition = v23CompositionByEditionId.get(edition.id);
  const topicVisual =
    presentationVersion === "2.3.3" || presentationVersion === "2.3.4"
      ? v233TopicVisualById.get(edition.featuredTopicId)
      : presentationVersion === "2.3.2"
        ? v232TopicVisualById.get(edition.featuredTopicId)
        : v231TopicVisualById.get(edition.featuredTopicId);
  if (!topic || !theme || !composition || !topicVisual)
    throw new Error(`Incomplete V2.3.1 folio ${edition.id}.`);
  const cover = topic.heroImageId ? maps.imageById.get(topic.heroImageId) : undefined;
  const style = {
    "--v23-canvas": tokenPathToCssVariable(theme.canvasToken),
    "--v23-accent": tokenPathToCssVariable(theme.primaryAccentToken),
    "--v23-secondary": tokenPathToCssVariable(theme.secondaryAccentToken),
  } as CSSProperties;

  useEffect(() => {
    document.title = `${edition.title} · ${campusVersion === "v2" ? "Campus V2" : "Campus"} · MoodBoard`;
    if (rememberScroll) {
      const saved = getPreferences().campusMosaicScroll;
      if (saved) requestAnimationFrame(() => window.scrollTo({ top: saved }));
    }
    return () => {
      document.title = "MoodBoard";
    };
  }, [campusVersion, edition.title, rememberScroll]);

  const savePosition = () => {
    if (rememberScroll) updatePreferences({ campusMosaicScroll: window.scrollY });
  };
  return (
    <div
      className="v23-shell"
      data-atmosphere={theme.atmosphere}
      data-motif={theme.motifFamily}
      data-density={theme.decorativeDensity}
      data-rhythm={theme.rhythm}
      data-visual-variant={visualVariant}
      data-presentation-version={presentationVersion}
      data-media-policy={
        presentationVersion === "2.3.3" || presentationVersion === "2.3.4"
          ? "mandatory-image"
          : undefined
      }
      data-art-direction-option={presentationVersion === "2.3.4" ? artDirectionOption : undefined}
      style={style}
    >
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <ReferenceHeader homePath={homePath} />
      <main id="main-content" className="v23-mosaic">
        <nav className="v23-category-rail" aria-label="Edition categories">
          <Link
            to={campusVersion === "current" ? homePath : "/campus"}
            aria-current={campusVersion === "current" ? "page" : undefined}
          >
            Campus
          </Link>
          <Link
            to={campusVersion === "v2" ? homePath : "/campus-v2"}
            aria-current={campusVersion === "v2" ? "page" : undefined}
          >
            Campus V2
          </Link>
          <Link to="/">For You</Link>
          {visualVariant === "b" && <span>{topic.category}</span>}
        </nav>

        <details className="v23-edition-index">
          <summary>
            <span>Browse {editionLinks.length} Campus folios</span>
            <ChevronDown aria-hidden="true" size={18} />
          </summary>
          <nav aria-label="Campus topics" className="v23-edition-index__links">
            {editionLinks.map((link) => (
              <Link
                key={link.slug}
                to={link.path}
                aria-current={link.slug === activeEditionSlug ? "page" : undefined}
              >
                <span>{String(link.editionNumber).padStart(3, "0")}</span>
                {link.title}
              </Link>
            ))}
          </nav>
        </details>

        <section className="v23-folio-intro" aria-label="Folio identity">
          <div>
            <Sparkles aria-hidden="true" size={17} />
            <span>{topic.recommendationReason}</span>
          </div>
          <p>
            <span>Edition {String(edition.editionNumber).padStart(3, "0")}</span>
            <span>{format(new Date(`${edition.date}T12:00:00`), "d MMMM yyyy")}</span>
            <span>
              {edition.primaryStoryIds.length + edition.supportingStoryIds.length} stories
            </span>
          </p>
        </section>

        {presentationVersion === "2.3.4" && showArtDirectionStatus && (
          <aside className="v234-review-banner" aria-label="V2.3.4 review status">
            <strong>Art direction candidate</strong>
            <span>{artDirectionOption} option · human acceptance pending</span>
          </aside>
        )}

        <section className="v23-topic-opener" aria-labelledby="v23-topic-title">
          <div className="v23-topic-opener__copy">
            <CategoryLabel>{topicVisual.kicker}</CategoryLabel>
            <h1 id="v23-topic-title">
              {presentationVersion !== "2.3.1" && edition.title.includes(" & ") ? (
                <>
                  <span>{edition.title.split(" & ")[0]}</span>
                  <span>&amp; {edition.title.split(" & ")[1]}</span>
                </>
              ) : (
                edition.title
              )}
            </h1>
            <h2>{edition.framingHeadline}</h2>
            <p>{topicVisual.shortCopy}</p>
          </div>
          <div className="v23-topic-opener__visual">
            {cover && presentationVersion !== "2.3.1" && "derivative" in topicVisual ? (
              <CropAwareEditorialImage
                asset={topicVisual.derivative}
                className="v23-topic-opener__image"
                eager
              />
            ) : cover && "coverCrop" in topicVisual ? (
              <EditorialImage
                asset={cover}
                className="v23-topic-opener__image"
                eager
                sizes="(min-width: 48rem) 34rem, 52vw"
                objectPosition={`${topicVisual.coverCrop.focalPoint.x}% ${topicVisual.coverCrop.focalPoint.y}%`}
                showCredit={false}
              />
            ) : (
              <div
                className="v23-topic-opener__fallback"
                role="img"
                aria-label={`Text-first cover for ${edition.title}`}
              >
                MoodBoard Campus
              </div>
            )}
            {(presentationVersion === "2.3.1" || presentationVersion === "2.3.4") && (
              <span className="v23-topic-opener__motif" aria-hidden="true" />
            )}
          </div>
        </section>

        <section className="v23-primary-sequence" aria-label="Primary stories">
          {composition.slots.slice(0, 4).map((slot, index) => {
            const story = maps.storyById.get(slot.storyId);
            const presentation = v23PresentationByStoryId.get(slot.storyId);
            const visual =
              presentationVersion === "2.3.3" || presentationVersion === "2.3.4"
                ? v233StoryVisualById.get(slot.storyId)
                : presentationVersion === "2.3.2"
                  ? v232StoryVisualById.get(slot.storyId)
                  : v231StoryVisualById.get(slot.storyId);
            if (!story || !presentation || !visual) return null;
            return (
              <StoryCardV23
                key={slot.storyId}
                story={story}
                presentation={presentation}
                repository={repository}
                number={index + 1}
                routeBase="/campus"
                weight="primary"
                onOpen={savePosition}
                visual={visual}
                presentationVersion={presentationVersion}
                artDirectionOption={artDirectionOption}
                {...(storyPath ? { storyPath } : {})}
              />
            );
          })}
        </section>

        <EditionInterludeV23 repository={repository} presentationVersion={presentationVersion} />

        <section className="v23-supporting-sequence" aria-label="Supporting stories">
          {composition.slots.slice(4).map((slot, index) => {
            const story = maps.storyById.get(slot.storyId);
            const presentation = v23PresentationByStoryId.get(slot.storyId);
            const visual =
              presentationVersion === "2.3.3" || presentationVersion === "2.3.4"
                ? v233StoryVisualById.get(slot.storyId)
                : presentationVersion === "2.3.2"
                  ? v232StoryVisualById.get(slot.storyId)
                  : v231StoryVisualById.get(slot.storyId);
            if (!story || !presentation || !visual) return null;
            return (
              <StoryCardV23
                key={slot.storyId}
                story={story}
                presentation={presentation}
                repository={repository}
                number={index + 5}
                routeBase="/campus"
                weight="supporting"
                onOpen={savePosition}
                visual={visual}
                presentationVersion={presentationVersion}
                artDirectionOption={artDirectionOption}
                {...(storyPath ? { storyPath } : {})}
              />
            );
          })}
        </section>

        <footer className="v23-colophon">
          <CategoryLabel>Finite edition</CategoryLabel>
          <h2>{edition.colophon.heading}</h2>
          <p>
            {edition.colophon.storyCount} stories · {edition.colophon.updateLabel}
          </p>
          <p>{edition.colophon.refreshNote}</p>
          <Link to="/about-sources">About sources and corrections</Link>
        </footer>
      </main>
      <ReferenceBottomNav homePath={homePath} />
    </div>
  );
}
