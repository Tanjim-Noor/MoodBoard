import { format } from "date-fns";
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Check,
  Ellipsis,
  Link as LinkIcon,
  Share2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { EditorialImage } from "../components/EditorialImage";
import {
  assetByTopicId,
  contentRepository,
  currentEdition,
  sourceById,
  storyById,
  storyBySlug,
  topicById,
} from "../content/data";
import type { NewsSource, Story } from "../content/schema";
import "../styles/reader.css";

const SAVED_KEY = "moodboard:saved";

function readSavedStories() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]") as unknown;
    return Array.isArray(saved)
      ? saved.filter((value): value is string => typeof value === "string")
      : [];
  } catch {
    return [];
  }
}

function sourceRoleLabel(source: NewsSource) {
  return source.sourceRole.replaceAll("-", " ");
}

function ReaderNotFound() {
  return (
    <main className="reader-not-found" id="main-content">
      <p className="eyebrow">Story not found</p>
      <h1 className="display-title">This clipping is not in the current folio.</h1>
      <Link to="/">Return to the edition</Link>
    </main>
  );
}

type ReaderHeaderProps = {
  story: Story;
  saved: boolean;
  shareStatus: string;
  onBack: () => void;
  onSave: () => void;
  onShare: () => void;
};

function ReaderHeader({ story, saved, shareStatus, onBack, onSave, onShare }: ReaderHeaderProps) {
  return (
    <header className="reader-header">
      <div className="reader-header__inner">
        <button className="icon-button" type="button" onClick={onBack} aria-label="Back to Mosaic">
          <ArrowLeft aria-hidden="true" size={20} />
        </button>
        <Link to="/" className="reader-wordmark">
          MoodBoard
        </Link>
        <div className="reader-header__actions">
          <button
            className="icon-button"
            type="button"
            onClick={onSave}
            aria-label={saved ? "Remove story from saved" : "Save story"}
            aria-pressed={saved}
          >
            {saved ? (
              <Check aria-hidden="true" size={19} />
            ) : (
              <Bookmark aria-hidden="true" size={19} />
            )}
          </button>
          <button className="icon-button" type="button" onClick={onShare} aria-label="Share story">
            <Share2 aria-hidden="true" size={19} />
          </button>
          <details className="reader-header__more">
            <summary className="icon-button" aria-label="More story options">
              <Ellipsis aria-hidden="true" size={20} />
            </summary>
            <nav aria-label="Story options">
              <a href="#corrections">View correction history</a>
              <Link to="/about-sources">View source methodology</Link>
            </nav>
          </details>
        </div>
      </div>
      <div className="reader-progress" aria-hidden="true">
        <span />
      </div>
      <p className="sr-only" aria-live="polite">
        {shareStatus}
      </p>
      <span className="sr-only">Reading {story.headline}</span>
    </header>
  );
}

export function ReaderPage() {
  const { slug = "" } = useParams();
  const story = storyBySlug.get(slug);
  const navigate = useNavigate();
  const location = useLocation();
  const [savedIds, setSavedIds] = useState<string[]>(readSavedStories);
  const [shareStatus, setShareStatus] = useState("");

  const sources = useMemo(
    () =>
      story?.sourceIds
        .map((id) => sourceById.get(id))
        .filter((source): source is NewsSource => Boolean(source)) ?? [],
    [story],
  );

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
      const progress = available > 0 ? (root.scrollTop / available) * 100 : 0;
      root.style.setProperty("--reader-progress", `${Math.min(100, progress)}%`);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  if (!story) return <ReaderNotFound />;

  const topic = topicById.get(story.topicIds[0] ?? "")!;
  const asset = assetByTopicId.get(topic.id)!;
  const corrections = contentRepository.corrections.filter(({ storyId }) => storyId === story.id);
  const relatedStory = topic.storyIds
    .filter((id) => id !== story.id)
    .map((id) => storyById.get(id))
    .find((candidate): candidate is Story => Boolean(candidate));
  const saved = savedIds.includes(story.id);
  const fromMosaic = Boolean((location.state as { fromMosaic?: boolean } | null)?.fromMosaic);

  const goBack = () => {
    if (fromMosaic) navigate(-1);
    else navigate("/");
  };

  const toggleSaved = () => {
    setSavedIds((current) => {
      const next = current.includes(story.id)
        ? current.filter((id) => id !== story.id)
        : [...current, story.id];
      localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      return next;
    });
  };

  const shareStory = async () => {
    const shareData = { title: story.headline, text: story.standfirst, url: window.location.href };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShareStatus("Story shared.");
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShareStatus("Story link copied.");
      }
    } catch (error) {
      if ((error as DOMException).name !== "AbortError") setShareStatus("Sharing is unavailable.");
    }
  };

  return (
    <div className="reader-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <ReaderHeader
        story={story}
        saved={saved}
        shareStatus={shareStatus}
        onBack={goBack}
        onSave={toggleSaved}
        onShare={shareStory}
      />

      <main id="main-content" className="reader">
        <article>
          <header className="reader-hero page-section">
            <div className="reader-folio">
              <span>Edition {currentEdition.editionNumber.toString().padStart(2, "0")}</span>
              <span>{currentEdition.section}</span>
              <span>{story.readingMinutes} min read</span>
            </div>
            <div className="reader-kicker">
              <p className="eyebrow">{story.category}</p>
              <span>{topic.title}</span>
              <time dateTime={story.publishedAt}>
                {format(new Date(story.publishedAt), "d MMMM yyyy")}
              </time>
            </div>
            {story.sensitiveContent?.hasWarning && (
              <aside className="content-warning" aria-label="Content note">
                <strong>Content note</strong> {story.sensitiveContent.warningText}
              </aside>
            )}
            <h1 className="display-title">{story.headline}</h1>
            <p className="reader-standfirst">{story.standfirst}</p>
            <div className="trust-summary">
              <div>
                <p className="eyebrow">Editorial note</p>
                <p>
                  Original MoodBoard synthesis. Facts remain linked to their retained source
                  records.
                </p>
              </div>
              <a href="#sources">
                MoodBoard synthesis based on {sources.length}{" "}
                {sources.length === 1 ? "source" : "sources"}
              </a>
            </div>
          </header>

          <div className="reader-image-wrap page-section">
            <EditorialImage
              asset={asset}
              className="reader-image"
              eager
              sizes="(min-width: 64rem) 76rem, 100vw"
            />
          </div>

          <div className="reader-body page-section">
            <div className="reader-body__main">
              {story.body.map((block, index) => (
                <div key={block.id}>
                  {block.type === "subheading" ? (
                    <h2 className="display-title">{block.text}</h2>
                  ) : (
                    <p>{block.text}</p>
                  )}
                  {index === 1 && story.keyFact && (
                    <aside className="evidence-insert">
                      <p className="eyebrow">Key fact</p>
                      <p>{story.keyFact.text}</p>
                      <a href="#sources">
                        See supporting {story.keyFact.sourceIds.length === 1 ? "source" : "sources"}
                      </a>
                    </aside>
                  )}
                </div>
              ))}
              {story.pullQuote && (
                <blockquote>
                  <p>{story.pullQuote.text}</p>
                  <cite>{story.pullQuote.attribution}</cite>
                </blockquote>
              )}
            </div>
          </div>

          <section className="reader-next page-section" aria-labelledby="next-heading">
            <div>
              <p className="eyebrow">What remains uncertain</p>
              <ul>
                {story.uncertainties.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow" id="next-heading">
                What to watch next
              </p>
              <ul>
                {story.whatsNext.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="sources-section" id="sources" aria-labelledby="sources-heading">
            <div className="page-section">
              <div className="sources-section__heading">
                <div>
                  <p className="eyebrow">Source transparency</p>
                  <h2 id="sources-heading" className="display-title">
                    Read the record yourself.
                  </h2>
                </div>
                <p>
                  {sources.length.toString().padStart(2, "0")} retained{" "}
                  {sources.length === 1 ? "source" : "sources"}
                </p>
              </div>
              <div className="source-list">
                {sources.map((source, index) => (
                  <a
                    key={source.id}
                    className="source-row"
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open source: ${source.publisher}, ${sourceRoleLabel(source)}`}
                  >
                    <span className="source-row__number">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                    <span className="source-row__copy">
                      <strong>{source.publisher}</strong>
                      <span>{source.title}</span>
                      <small>
                        {sourceRoleLabel(source)}
                        {source.publishedAt
                          ? ` · ${format(new Date(source.publishedAt), "d MMM yyyy")}`
                          : ""}
                      </small>
                    </span>
                    <ArrowUpRight aria-hidden="true" size={21} />
                  </a>
                ))}
              </div>
              <p className="source-connectivity">
                <LinkIcon aria-hidden="true" size={16} /> External sources need a connection. This
                local synthesis remains available if a source moves or fails.
              </p>
            </div>
          </section>

          <section
            className="corrections page-section"
            id="corrections"
            aria-labelledby="corrections-heading"
          >
            <p className="eyebrow">Accountability</p>
            <h2 id="corrections-heading" className="display-title">
              Correction history
            </h2>
            {corrections.length ? (
              corrections.map((correction) => (
                <p key={correction.id}>
                  <time dateTime={correction.correctedAt}>
                    {format(new Date(correction.correctedAt), "d MMM yyyy")}
                  </time>{" "}
                  — {correction.note}
                </p>
              ))
            ) : (
              <p>No corrections recorded for this story as of {currentEdition.date}.</p>
            )}
            <Link to="/about-sources">Read the editorial and correction method</Link>
          </section>

          {relatedStory && (
            <aside className="reader-related page-section" aria-labelledby="related-heading">
              <p className="eyebrow">Continue this folio</p>
              <h2 id="related-heading" className="display-title">
                {relatedStory.headline}
              </h2>
              <p>{relatedStory.scanSummary}</p>
              <Link to={`/story/${relatedStory.slug}`}>Read next story</Link>
            </aside>
          )}
        </article>
      </main>
    </div>
  );
}
