import { ArrowRight, Eye, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AppShell } from "../components/AppShell";
import { EditorialImage } from "../components/EditorialImage";
import { assetByTopicId, contentRepository, storyById } from "../content/data";
import { referenceImageById } from "../content/reference-data";
import { updatePreferences, usePreferences } from "../lib/preferences";
import "../styles/secondary.css";

export function TopicsPage() {
  const [query, setQuery] = useState("");
  const { followedTopicIds, hiddenTopicIds } = usePreferences();
  const topics = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return contentRepository.topics;
    return contentRepository.topics.filter((topic) =>
      [topic.title, topic.category, topic.description, topic.framingHeadline]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [query]);

  const toggleFollow = (topicId: string) => {
    updatePreferences((current) => ({
      ...current,
      followedTopicIds: current.followedTopicIds.includes(topicId)
        ? current.followedTopicIds.filter((id) => id !== topicId)
        : [...current.followedTopicIds, topicId],
    }));
  };

  const restoreTopic = (topicId: string) => {
    updatePreferences((current) => ({
      ...current,
      hiddenTopicIds: current.hiddenTopicIds.filter((id) => id !== topicId),
    }));
  };

  return (
    <AppShell>
      <main id="main-content" className="secondary-page page-section">
        <header className="secondary-hero">
          <p className="eyebrow">
            Topic index · {contentRepository.topics.length.toString().padStart(2, "0")}
          </p>
          <h1 className="display-title">Follow the questions, not the noise.</h1>
          <p>
            Each cluster gathers related stories and makes its central context or disagreement
            visible.
          </p>
        </header>

        <label className="topic-search">
          <Search aria-hidden="true" size={19} />
          <span className="sr-only">Search topics</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search this edition"
          />
        </label>

        <div className="topic-index" aria-live="polite">
          {topics.map((topic, index) => {
            const asset = topic.heroImageId?.startsWith("ref-image-")
              ? referenceImageById.get(topic.heroImageId)
              : assetByTopicId.get(topic.id);
            const leadStory = storyById.get(topic.featuredStoryIds[0] ?? "")!;
            const followed = followedTopicIds.includes(topic.id);
            const hidden = hiddenTopicIds.includes(topic.id);
            return (
              <article className="topic-index-card" key={topic.id}>
                {asset && <EditorialImage asset={asset} className="topic-index-card__image" />}
                <div className="topic-index-card__copy">
                  <p className="eyebrow">
                    Folio {(index + 1).toString().padStart(2, "0")} · {topic.category}
                  </p>
                  <h2 className="display-title">{topic.title}</h2>
                  <p>{topic.framingHeadline}</p>
                  <div className="topic-index-card__actions">
                    <Link to={`/story/${leadStory.slug}`}>
                      Read lead story <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                    <button
                      type="button"
                      aria-pressed={followed}
                      onClick={() => toggleFollow(topic.id)}
                    >
                      {followed ? "Following" : "Follow topic"}
                    </button>
                    {hidden && (
                      <button type="button" onClick={() => restoreTopic(topic.id)}>
                        <Eye aria-hidden="true" size={15} /> Show in Mosaic
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {!topics.length && (
          <p className="empty-note">No topic in this edition matches “{query}”.</p>
        )}
      </main>
    </AppShell>
  );
}
