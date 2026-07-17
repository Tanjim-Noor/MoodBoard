import { format } from "date-fns";
import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { EditorialImage } from "../components/EditorialImage";
import {
  BlueEditorialStroke,
  BookmarkButton,
  CategoryLabel,
  FolioMetadata,
  GridFragment,
  ReferenceBottomNav,
  ReferenceHeader,
  StoryNumber,
  TapeMark,
} from "../components/v2-1/EditorialPrimitives";
import { createFolioMaps, type FolioRepository } from "../content/folio-repository";
import { referenceRepository } from "../content/reference-data";
import type { ReferenceStory } from "../content/reference-schema";
import { getPreferences, updatePreferences } from "../lib/preferences";
import "../styles/reference-v2-1.css";

const secondaryCategoryLinks = [
  { label: "Tech", to: "/topics" },
  { label: "World", to: "/topics" },
  { label: "Culture", to: "/topics" },
  { label: "Business", to: "/topics" },
];

const storyPath = (routeBase: string, slug: string) =>
  routeBase ? `${routeBase}/story/${slug}` : `/story/${slug}`;

function saveMosaicPosition(routeBase: string) {
  if (routeBase === "/campus") updatePreferences({ campusMosaicScroll: window.scrollY });
  else if (routeBase) updatePreferences({ referenceMosaicScroll: window.scrollY });
  else updatePreferences({ mosaicScroll: window.scrollY });
}

function ReferenceStoryCard({
  story,
  index,
  routeBase,
  imageById,
}: {
  story: ReferenceStory;
  index: number;
  routeBase: string;
  imageById: ReturnType<typeof createFolioMaps>["imageById"];
}) {
  const asset = imageById.get(story.presentation.storyCardAssetId)!;
  const variant = story.presentation.mosaicVariant;

  return (
    <article className={`v21-story-card v21-story-card--${variant}`}>
      <div className="v21-story-card__copy">
        <div className="v21-story-card__label">
          <StoryNumber>{String(index + 1).padStart(2, "0")}</StoryNumber>
          <CategoryLabel>{story.category}</CategoryLabel>
        </div>
        <Link
          to={storyPath(routeBase, story.slug)}
          state={{ fromV21Mosaic: true }}
          onClick={() => saveMosaicPosition(routeBase)}
          className="v21-story-card__title-link"
        >
          <h2>{story.headline}</h2>
        </Link>
        <time dateTime={story.publishedAt}>{format(new Date(story.publishedAt), "d MMM")}</time>
        <BookmarkButton storyId={story.id} />
      </div>
      <EditorialImage
        asset={asset}
        className="v21-story-card__image"
        sizes="(min-width: 42rem) 24vw, 28vw"
        objectPosition={`${asset.focalPoint.x}% ${asset.focalPoint.y}%`}
        showCredit={false}
      />
    </article>
  );
}

function EditionInterlude({ repository }: { repository: FolioRepository }) {
  const { interlude } = repository.edition;
  const sourceById = createFolioMaps(repository).sourceById;
  const positions = interlude.type === "disagreement" ? interlude.positions : interlude.points;
  return (
    <section className="v21-disagreement" aria-labelledby="v21-disagreement-heading">
      <span className="v21-disagreement__paint" aria-hidden="true" />
      <div className="v21-disagreement__heading">
        <h2 id="v21-disagreement-heading">{interlude.label}</h2>
        <p>
          {interlude.type === "disagreement"
            ? "Two credible interpretations"
            : "Two practical notes"}
        </p>
      </div>
      <div className="v21-disagreement__positions">
        {positions.map((position, index) => {
          const source = sourceById.get(position.sourceId);
          return (
            <article key={position.sourceId}>
              <span className="v21-quote-mark" aria-hidden="true">
                “
              </span>
              <div>
                <h3>{position.statement}</h3>
                <p>{position.context}</p>
                {source && <span>{source.publisher}</span>}
              </div>
              {index === 0 && (
                <span className="v21-versus" aria-hidden="true">
                  VS
                </span>
              )}
            </article>
          );
        })}
      </div>
      <GridFragment className="v21-disagreement__grid" />
    </section>
  );
}

function SupportingStory({
  story,
  routeBase,
  imageById,
}: {
  story: ReferenceStory;
  routeBase: string;
  imageById: ReturnType<typeof createFolioMaps>["imageById"];
}) {
  const asset = imageById.get(story.presentation.storyCardAssetId)!;
  const isCulture = story.presentation.mosaicVariant === "culture-support";
  const isOpportunity = story.presentation.mosaicVariant === "opportunity-support";
  return (
    <article
      className={`v21-support-story v21-support-story--${isCulture ? "culture" : isOpportunity ? "opportunity" : "world"}`}
    >
      <EditorialImage
        asset={asset}
        className="v21-support-story__image"
        sizes="(min-width: 42rem) 24rem, 45vw"
        objectPosition={`${asset.focalPoint.x}% ${asset.focalPoint.y}%`}
        showCredit={false}
      />
      <div className="v21-support-story__copy">
        <CategoryLabel>{story.category}</CategoryLabel>
        <h2>
          <Link
            to={storyPath(routeBase, story.slug)}
            state={{ fromV21Mosaic: true }}
            onClick={() => saveMosaicPosition(routeBase)}
          >
            {story.headline}
          </Link>
        </h2>
        <time dateTime={story.publishedAt}>{format(new Date(story.publishedAt), "d MMM")}</time>
        <ArrowRight aria-hidden="true" size={21} strokeWidth={1.4} />
      </div>
      {story.presentation.statusLabel && (
        <span className="v21-archive-label">{story.presentation.statusLabel}</span>
      )}
    </article>
  );
}

export function ReferenceMosaicPage({
  routeBase = "/reference/v2-1",
  repository = referenceRepository,
  homePathOverride,
  editionLinks = [],
  activeEditionSlug,
}: {
  routeBase?: string;
  repository?: FolioRepository;
  homePathOverride?: string;
  editionLinks?: Array<{ editionNumber: number; slug: string; title: string; path: string }>;
  activeEditionSlug?: string;
}) {
  const edition = repository.edition;
  const maps = createFolioMaps(repository);
  const topic = maps.topicById.get(edition.featuredTopicId)!;
  const primaryStories = edition.primaryStoryIds.map((id) => maps.storyById.get(id)!);
  const supportingStories = edition.supportingStoryIds.map((id) => maps.storyById.get(id)!);
  const cover = maps.imageById.get(topic.heroImageId!)!;
  const homePath = homePathOverride ?? (routeBase || "/");
  const categoryLinks = [
    { label: edition.section, to: homePath },
    ...(routeBase === "/campus" ? [{ label: "For You", to: "/" }] : []),
    ...(routeBase === ""
      ? [
          { label: "Campus", to: "/campus" },
          { label: "Campus V2", to: "/campus-v2" },
        ]
      : []),
    ...secondaryCategoryLinks,
  ];
  const isCampus = routeBase === "/campus";
  const isProduction = routeBase === "" || isCampus;

  useEffect(() => {
    document.title = isCampus
      ? "Campus · MoodBoard"
      : isProduction
        ? "MoodBoard Editorial Folio"
        : "MoodBoard V2.1 Reference Edition";
    const preferences = getPreferences();
    const saved = isCampus
      ? preferences.campusMosaicScroll
      : isProduction
        ? preferences.mosaicScroll
        : preferences.referenceMosaicScroll;
    if (saved) requestAnimationFrame(() => window.scrollTo({ top: saved }));
    return () => {
      document.title = "MoodBoard";
    };
  }, [isCampus, isProduction, edition.title]);

  return (
    <div className="v21-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <ReferenceHeader homePath={homePath} />
      <main id="main-content" className="v21-mosaic">
        <nav className="v21-category-rail" aria-label="Edition categories">
          {categoryLinks.map(({ label, to }, index) => (
            <Link key={label} to={to} aria-current={index === 0 ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>

        {isCampus && editionLinks.length > 0 && (
          <nav className="v21-campus-topic-nav" aria-label="Campus topics">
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
        )}

        <section className="v21-recommendation" aria-label="Recommendation reason">
          <Sparkles aria-hidden="true" size={18} />
          <p>
            <strong>{topic.recommendationReason}</strong>
          </p>
        </section>

        <FolioMetadata className="v21-edition-line">
          <span>{edition.section}</span>
          <span>/</span>
          <span>Edition {String(edition.editionNumber).padStart(3, "0")}</span>
          <span>/</span>
          <span>{edition.primaryStoryIds.length} stories</span>
          <time dateTime={edition.date}>
            {format(new Date(`${edition.date}T12:00:00`), "MMMM d, yyyy")}
          </time>
        </FolioMetadata>

        <section className="v21-topic-cover" aria-labelledby="v21-topic-title">
          <div className="v21-topic-cover__copy">
            <CategoryLabel>Featured topic</CategoryLabel>
            <h1 id="v21-topic-title">{edition.title}</h1>
            <BlueEditorialStroke />
            <h2>{edition.framingHeadline}</h2>
            <p>{topic.description}</p>
          </div>
          <div className="v21-topic-cover__portrait">
            <GridFragment />
            <span className="v21-topic-cover__paper" aria-hidden="true" />
            <EditorialImage
              asset={cover}
              className="v21-topic-cover__image"
              eager
              sizes="(min-width: 42rem) 30rem, 55vw"
              objectPosition={`${cover.focalPoint.x}% ${cover.focalPoint.y}%`}
              showCredit={false}
            />
            <TapeMark />
            <span className="v21-dot-field" aria-hidden="true" />
          </div>
        </section>

        <section className="v21-primary-grid" aria-label="Four primary stories">
          {primaryStories.map((story, index) => (
            <ReferenceStoryCard
              key={story.id}
              story={story}
              index={index}
              routeBase={routeBase}
              imageById={maps.imageById}
            />
          ))}
        </section>

        <EditionInterlude repository={repository} />

        <section className="v21-support-grid" aria-label="Supporting stories">
          {supportingStories.map((story) => (
            <SupportingStory
              key={story.id}
              story={story}
              routeBase={routeBase}
              imageById={maps.imageById}
            />
          ))}
        </section>

        <footer className="v21-colophon">
          <span className="v21-colophon__burst" aria-hidden="true" />
          <div>
            <h2>{edition.colophon.heading}</h2>
            <p>
              {edition.colophon.storyCount} stories <span>•</span> {edition.colophon.updateLabel}
            </p>
          </div>
          <p>{edition.colophon.refreshNote}</p>
          <Link to="/about-sources">About sources</Link>
          <TapeMark />
          <GridFragment />
        </footer>
      </main>
      <ReferenceBottomNav homePath={homePath} />
    </div>
  );
}
