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
import {
  referenceImageById,
  referenceRepository,
  referenceSourceById,
  referenceStoryById,
  referenceTopicById,
} from "../content/reference-data";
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
  updatePreferences(
    routeBase ? { referenceMosaicScroll: window.scrollY } : { mosaicScroll: window.scrollY },
  );
}

function ReferenceStoryCard({
  story,
  index,
  routeBase,
}: {
  story: ReferenceStory;
  index: number;
  routeBase: string;
}) {
  const asset = referenceImageById.get(story.presentation.storyCardAssetId)!;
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

function KeyDisagreementSpread() {
  const { disagreement } = referenceRepository.edition;
  return (
    <section className="v21-disagreement" aria-labelledby="v21-disagreement-heading">
      <span className="v21-disagreement__paint" aria-hidden="true" />
      <div className="v21-disagreement__heading">
        <h2 id="v21-disagreement-heading">{disagreement.label}</h2>
        <p>Two credible interpretations</p>
      </div>
      <div className="v21-disagreement__positions">
        {disagreement.positions.map((position, index) => {
          const source = referenceSourceById.get(position.sourceId);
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

function SupportingStory({ story, routeBase }: { story: ReferenceStory; routeBase: string }) {
  const asset = referenceImageById.get(story.presentation.storyCardAssetId)!;
  const isCulture = story.presentation.mosaicVariant === "culture-support";
  return (
    <article className={`v21-support-story v21-support-story--${isCulture ? "culture" : "world"}`}>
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
      {!isCulture && <span className="v21-archive-label">Archive image, 2014</span>}
    </article>
  );
}

export function ReferenceMosaicPage({ routeBase = "/reference/v2-1" }: { routeBase?: string }) {
  const edition = referenceRepository.edition;
  const topic = referenceTopicById.get(edition.featuredTopicId)!;
  const primaryStories = edition.primaryStoryIds.map((id) => referenceStoryById.get(id)!);
  const supportingStories = edition.supportingStoryIds.map((id) => referenceStoryById.get(id)!);
  const cover = referenceImageById.get(topic.heroImageId!)!;
  const homePath = routeBase || "/";
  const categoryLinks = [{ label: "For You", to: homePath }, ...secondaryCategoryLinks];
  const isProduction = routeBase === "";

  useEffect(() => {
    document.title = isProduction
      ? "MoodBoard Editorial Folio"
      : "MoodBoard V2.1 Reference Edition";
    const preferences = getPreferences();
    const saved = isProduction ? preferences.mosaicScroll : preferences.referenceMosaicScroll;
    if (saved) requestAnimationFrame(() => window.scrollTo({ top: saved }));
    return () => {
      document.title = "MoodBoard";
    };
  }, [isProduction]);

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

        <section className="v21-recommendation" aria-label="Recommendation reason">
          <Sparkles aria-hidden="true" size={18} />
          <p>
            Because you follow <strong>AI</strong>
          </p>
        </section>

        <FolioMetadata className="v21-edition-line">
          <span>For You</span>
          <span>/</span>
          <span>Edition {String(edition.editionNumber).padStart(3, "0")}</span>
          <span>/</span>
          <span>4 stories</span>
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
            <p>From new tools to new rules, here’s what’s happening.</p>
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
            <ReferenceStoryCard key={story.id} story={story} index={index} routeBase={routeBase} />
          ))}
        </section>

        <KeyDisagreementSpread />

        <section className="v21-support-grid" aria-label="Supporting stories">
          {supportingStories.map((story) => (
            <SupportingStory key={story.id} story={story} routeBase={routeBase} />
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
