import { format } from "date-fns";
import { ArrowRight, ChevronDown, EyeOff, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { AppShell } from "../components/AppShell";
import { EditorialImage } from "../components/EditorialImage";
import {
  assetByTopicId,
  contentRepository,
  currentEdition,
  storyById,
  topicById,
} from "../content/data";
import type { Story, Topic } from "../content/schema";
import { isArchivedSnapshot } from "../lib/editorial";
import { getPreferences, updatePreferences, usePreferences } from "../lib/preferences";
import "../styles/mosaic.css";

const FOR_YOU = "For you";
const categoryOptions = [
  FOR_YOU,
  ...Array.from(new Set(contentRepository.topics.map(({ category }) => category))),
];

function storyMeta(story: Story) {
  return `${format(new Date(story.publishedAt), "d MMM")} · ${story.readingMinutes} min`;
}

function saveMosaicPosition() {
  updatePreferences({ mosaicScroll: window.scrollY });
}

function StoryModule({ story, index }: { story: Story; index: number }) {
  const topic = topicById.get(story.topicIds[0] ?? "");
  const asset = topic ? assetByTopicId.get(topic.id) : undefined;
  const variant = `story-module--${index + 1}`;

  return (
    <article className={`story-module ${variant}`}>
      <Link
        to={`/story/${story.slug}`}
        state={{ fromMosaic: true }}
        className="story-module__link"
        onClick={saveMosaicPosition}
        aria-label={`Read story ${index + 1}: ${story.headline}`}
      >
        <div className="story-module__number" aria-hidden="true">
          {(index + 1).toString().padStart(2, "0")}
        </div>
        {index === 0 && asset && (
          <EditorialImage
            asset={asset}
            className="story-module__image"
            sizes="(min-width: 64rem) 34rem, 100vw"
          />
        )}
        <div className="story-module__copy">
          <p className="eyebrow">{story.category}</p>
          <h3 className="display-title">{story.headline}</h3>
          <p className="story-module__summary">{story.scanSummary}</p>
          <p className="story-module__meta">{storyMeta(story)}</p>
          <span className="story-module__cta">
            Read story <ArrowRight aria-hidden="true" size={17} />
          </span>
        </div>
      </Link>
    </article>
  );
}

function SupportingTopic({ topic, index }: { topic: Topic; index: number }) {
  const leadStory = storyById.get(topic.featuredStoryIds[0] ?? "");
  const asset = assetByTopicId.get(topic.id);
  if (!leadStory || !asset) return null;

  return (
    <article className="supporting-topic">
      <Link
        to={`/story/${leadStory.slug}`}
        state={{ fromMosaic: true }}
        onClick={saveMosaicPosition}
        aria-label={`Open ${topic.title}: ${leadStory.headline}`}
      >
        <EditorialImage asset={asset} className="supporting-topic__image" />
        <div className="supporting-topic__copy">
          <p className="eyebrow">
            Folio {(index + 2).toString().padStart(2, "0")} · {topic.category}
          </p>
          <h3 className="display-title">{topic.title}</h3>
          <p>{topic.framingHeadline}</p>
          <span>
            Open lead story <ArrowRight aria-hidden="true" size={16} />
          </span>
        </div>
      </Link>
    </article>
  );
}

export function MosaicPage() {
  const initialTopic = topicById.get(currentEdition.featuredTopicId)!;
  const preferences = usePreferences();
  const selectedCategory = categoryOptions.includes(preferences.selectedCategory)
    ? preferences.selectedCategory
    : FOR_YOU;
  const hiddenTopicIds = preferences.hiddenTopicIds;

  const visibleTopics = useMemo(
    () => contentRepository.topics.filter(({ id }) => !hiddenTopicIds.includes(id)),
    [hiddenTopicIds],
  );
  const selectedTopic =
    (selectedCategory === FOR_YOU
      ? visibleTopics.find(({ id }) => id === initialTopic.id)
      : visibleTopics.find(({ category }) => category === selectedCategory)) ??
    visibleTopics[0] ??
    initialTopic;
  const featuredStories = selectedTopic.storyIds
    .map((id) => storyById.get(id))
    .filter((story): story is Story => Boolean(story))
    .slice(0, 4);
  const heroAsset = assetByTopicId.get(selectedTopic.id)!;
  const archived = isArchivedSnapshot(contentRepository.current.snapshotId);

  useEffect(() => {
    const savedPosition = getPreferences().mosaicScroll;
    if (!savedPosition) return;
    requestAnimationFrame(() => window.scrollTo({ top: savedPosition }));
  }, []);

  const hideCurrentTopic = () => {
    updatePreferences((current) => ({
      ...current,
      hiddenTopicIds: [...new Set([...current.hiddenTopicIds, selectedTopic.id])],
      selectedCategory: FOR_YOU,
    }));
  };

  return (
    <AppShell>
      <main id="main-content" className="mosaic">
        <section className="mosaic-intro page-section" aria-labelledby="edition-heading">
          <div className="folio-rule">
            <span>Edition {currentEdition.editionNumber.toString().padStart(2, "0")}</span>
            <span>
              {currentEdition.section}
              {archived ? " · Archived" : ""}
            </span>
            <span>{currentEdition.storyCount} stories</span>
          </div>
          <div className="mosaic-intro__headline">
            <p className="eyebrow">Curated for context, not velocity</p>
            <h1 id="edition-heading" className="display-title">
              Your finite view of what matters now.
            </h1>
            <p>
              One dated edition. Nine connected questions. Every story opens directly and keeps its
              sources visible.
            </p>
          </div>
        </section>

        <nav className="category-rail" aria-label="Edition categories">
          <div className="category-rail__inner">
            {categoryOptions.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => updatePreferences({ selectedCategory: category })}
              >
                {category}
              </button>
            ))}
          </div>
        </nav>

        <section className="recommendation page-section" aria-label="Recommendation details">
          <div>
            <p className="eyebrow">Why this is here</p>
            <p>{selectedTopic.recommendationReason}</p>
          </div>
          <details>
            <summary>
              Why this <ChevronDown aria-hidden="true" size={17} />
            </summary>
            <div className="recommendation__panel">
              <p>{selectedTopic.description}</p>
              <button type="button" onClick={hideCurrentTopic}>
                <EyeOff aria-hidden="true" size={17} /> Hide this topic
              </button>
              <Link to="/profile">
                <SlidersHorizontal aria-hidden="true" size={17} /> Adjust interests
              </Link>
            </div>
          </details>
        </section>

        <section className="featured-folio page-section" aria-labelledby="featured-topic-heading">
          <div className="featured-folio__line">
            <span>Featured topic</span>
            <span>Folio 01 / 04 stories</span>
          </div>
          <div className="topic-opener">
            <div className="topic-opener__copy">
              <p className="eyebrow">The conversation to carry today</p>
              <h2 id="featured-topic-heading" className="display-title">
                {selectedTopic.title}
              </h2>
              <p className="topic-opener__frame">{selectedTopic.framingHeadline}</p>
              <p>{selectedTopic.description}</p>
            </div>
            <EditorialImage asset={heroAsset} className="topic-opener__image" eager />
          </div>
          <div className="disagreement-strip">
            <p className="eyebrow">
              {selectedTopic.keyDisagreement?.label ?? selectedTopic.keyContext?.label}
            </p>
            <div>
              {(
                selectedTopic.keyDisagreement?.positions ??
                selectedTopic.keyContext?.points ??
                []
              ).map((position) => (
                <p key={position}>{position}</p>
              ))}
            </div>
          </div>
          <div className="story-grid" aria-label={`${selectedTopic.title} stories`}>
            {featuredStories.map((story, index) => (
              <StoryModule key={story.id} story={story} index={index} />
            ))}
          </div>
        </section>

        <section className="supporting-section page-section" aria-labelledby="more-topics-heading">
          <div className="supporting-section__heading">
            <div>
              <p className="eyebrow">Continue through the edition</p>
              <h2 id="more-topics-heading" className="display-title">
                More questions worth carrying
              </h2>
            </div>
            <Link to="/topics" className="text-link">
              Browse all topics
            </Link>
          </div>
          <div className="supporting-grid">
            {visibleTopics
              .filter(({ id }) => id !== selectedTopic.id)
              .slice(0, 6)
              .map((topic, index) => (
                <SupportingTopic key={topic.id} topic={topic} index={index} />
              ))}
          </div>
        </section>

        <footer className="mosaic-colophon page-section">
          <p className="eyebrow">Colophon</p>
          <p>{currentEdition.colophon}</p>
          <Link to="/about-sources">How MoodBoard uses sources</Link>
        </footer>
      </main>
    </AppShell>
  );
}
