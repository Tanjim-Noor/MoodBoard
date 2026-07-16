import { ArrowLeft, ArrowUpRight, Bookmark, Check, Ellipsis, Share2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { EditorialImage } from "../components/EditorialImage";
import { BlueEditorialStroke, CategoryLabel } from "../components/v2-1/EditorialPrimitives";
import { createFolioMaps, type FolioRepository } from "../content/folio-repository";
import { referenceRepository } from "../content/reference-data";
import type { ReferenceStory } from "../content/reference-schema";
import { formatAbsoluteDate, formatRelativeDate, formatSourceRole } from "../lib/editorial";
import { updatePreferences, usePreferences } from "../lib/preferences";
import "../styles/reference-v2-1.css";

function ReferenceReaderNotFound({
  homePath,
  isProduction,
}: {
  homePath: string;
  isProduction: boolean;
}) {
  return (
    <main className="v21-reader-not-found" id="main-content">
      <CategoryLabel>Story not found</CategoryLabel>
      <h1>This clipping is not in the {isProduction ? "current" : "V2.1 reference"} edition.</h1>
      <Link to={homePath}>Return to the current edition</Link>
    </main>
  );
}

type HeaderProps = {
  story: ReferenceStory;
  saved: boolean;
  shareStatus: string;
  onBack: () => void;
  onSave: () => void;
  onShare: () => void;
  homePath: string;
  backLabel: string;
};

function ReferenceReaderHeader({
  story,
  saved,
  shareStatus,
  onBack,
  onSave,
  onShare,
  homePath,
  backLabel,
}: HeaderProps) {
  return (
    <header className="v21-reader-header">
      <div className="v21-reader-header__inner">
        <button type="button" onClick={onBack} aria-label={backLabel}>
          <ArrowLeft aria-hidden="true" size={20} />
        </button>
        <Link to={homePath} className="v21-reader-wordmark">
          MoodBoard
        </Link>
        <div className="v21-reader-header__actions">
          <button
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
          <button type="button" onClick={onShare} aria-label="Share story">
            <Share2 aria-hidden="true" size={19} />
          </button>
          <details>
            <summary aria-label="More story options">
              <Ellipsis aria-hidden="true" size={20} />
            </summary>
            <nav aria-label="Story options">
              <a href="#v21-sources">View sources</a>
              <a href="#v21-corrections">View corrections</a>
            </nav>
          </details>
        </div>
      </div>
      <div className="v21-reader-progress" aria-hidden="true">
        <span />
      </div>
      <p className="sr-only" aria-live="polite">
        {shareStatus}
      </p>
      <span className="sr-only">Reading {story.headline}</span>
    </header>
  );
}

export function ReferenceReaderPage({
  routeBase = "/reference/v2-1",
  repository = referenceRepository,
  homePathOverride,
}: {
  routeBase?: string;
  repository?: FolioRepository;
  homePathOverride?: string;
}) {
  const { slug = "" } = useParams();
  const maps = useMemo(() => createFolioMaps(repository), [repository]);
  const story = maps.storyBySlug.get(slug);
  const navigate = useNavigate();
  const location = useLocation();
  const { savedStoryIds } = usePreferences();
  const [shareStatus, setShareStatus] = useState("");

  const sources = useMemo(
    () =>
      story?.sourceIds
        .map((id) => maps.sourceById.get(id))
        .filter((source) => source !== undefined) ?? [],
    [maps.sourceById, story],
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
      root.style.setProperty("--v21-reader-progress", `${Math.min(100, progress)}%`);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const homePath = homePathOverride ?? (routeBase || "/");
  const isProduction = routeBase === "" || routeBase === "/campus";

  if (!story) return <ReferenceReaderNotFound homePath={homePath} isProduction={isProduction} />;

  const topic = maps.topicById.get(story.topicIds[0] ?? "");
  const imageId = story.presentation.readerAssetId ?? story.presentation.storyCardAssetId;
  const asset = maps.imageById.get(imageId)!;
  const saved = savedStoryIds.includes(story.id);
  const fromMosaic = Boolean(
    (location.state as { fromV21Mosaic?: boolean; fromReferenceMosaic?: boolean } | null)
      ?.fromV21Mosaic ||
    (location.state as { fromReferenceMosaic?: boolean } | null)?.fromReferenceMosaic,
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
    const sharedNatively = typeof navigator.share === "function";
    try {
      if (sharedNatively) await navigator.share(payload);
      else await navigator.clipboard.writeText(window.location.href);
      setShareStatus(sharedNatively ? "Story shared." : "Story link copied.");
    } catch (error) {
      if ((error as DOMException).name !== "AbortError") setShareStatus("Sharing is unavailable.");
    }
  };

  return (
    <div className="v21-reader-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <ReferenceReaderHeader
        story={story}
        saved={saved}
        shareStatus={shareStatus}
        onBack={goBack}
        onSave={toggleSaved}
        onShare={shareStory}
        homePath={homePath}
        backLabel={isProduction ? "Back to Mosaic" : "Back to V2.1 Mosaic"}
      />
      <main id="main-content" className="v21-reader">
        <article>
          <header className="v21-reader-opening">
            <div className="v21-reader-folio">
              <span>Edition {String(repository.edition.editionNumber).padStart(3, "0")}</span>
              <span>/</span>
              <span>{repository.edition.section}</span>
              <span>/</span>
              <span>{story.readingMinutes} min</span>
            </div>
            <div className="v21-reader-kicker">
              <CategoryLabel>{story.category}</CategoryLabel>
              {topic && <span>{topic.title}</span>}
              <time dateTime={story.publishedAt} title={formatRelativeDate(story.publishedAt)}>
                {formatAbsoluteDate(story.publishedAt)}
              </time>
            </div>
            <h1>{story.headline}</h1>
            <BlueEditorialStroke />
            <p className="v21-reader-standfirst">{story.standfirst}</p>
            <div className="v21-reader-trust">
              <p>
                <strong>MoodBoard synthesis</strong>
                <span>
                  Based on {sources.length} verified {sources.length === 1 ? "source" : "sources"}
                </span>
              </p>
              <p>
                <strong>Edited for context</strong>
                <span>Original reporting remains linked below</span>
              </p>
            </div>
          </header>

          <figure className="v21-reader-hero">
            <EditorialImage
              asset={asset}
              eager
              sizes="(min-width: 52rem) 52rem, 100vw"
              objectPosition={`${asset.focalPoint.x}% ${asset.focalPoint.y}%`}
              showCredit={false}
            />
            <figcaption>
              {asset.caption} <span>{asset.attribution}</span>
            </figcaption>
          </figure>

          <div className="v21-reader-body">
            {story.body.map((block, index) => (
              <div key={block.id}>
                {block.type === "subheading" ? <h2>{block.text}</h2> : <p>{block.text}</p>}
                {index === 1 && story.pullQuote && (
                  <blockquote>
                    <p>{story.pullQuote.text}</p>
                    <cite>{story.pullQuote.attribution}</cite>
                  </blockquote>
                )}
                {index === 2 && story.keyFact && (
                  <aside className="v21-key-fact">
                    <CategoryLabel>Key fact</CategoryLabel>
                    <p>{story.keyFact.text}</p>
                    <a href="#v21-sources">See the evidence</a>
                  </aside>
                )}
              </div>
            ))}
          </div>

          {story.event && (
            <section className="v21-reader-event" aria-labelledby="v21-event-heading">
              <CategoryLabel>Event details</CategoryLabel>
              <h2 id="v21-event-heading">Plan your next step</h2>
              <dl>
                {[
                  ["Date", story.event.date],
                  ["Time", story.event.time],
                  ["Venue", story.event.venue],
                  ["Organiser", story.event.organiser],
                  [
                    "Speakers",
                    story.event.speakers.length ? story.event.speakers.join("; ") : null,
                  ],
                  ["Price", story.event.price],
                  ["Eligibility", story.event.eligibility],
                  ["Deadline", story.event.deadline],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value ?? "Not provided in the announcement"}</dd>
                  </div>
                ))}
              </dl>
              {story.event.registrationUrl && (
                <a
                  className="v21-event-link"
                  href={story.event.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open registration <ArrowUpRight aria-hidden="true" size={18} />
                </a>
              )}
            </section>
          )}

          <section
            className="v21-reader-outlook"
            aria-label="What comes next and what remains uncertain"
          >
            <div>
              <CategoryLabel>What to watch next</CategoryLabel>
              <ul>
                {story.whatsNext.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <CategoryLabel>Key uncertainties</CategoryLabel>
              <ul>
                {story.uncertainties.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section
            className="v21-reader-sources"
            id="v21-sources"
            aria-labelledby="v21-sources-heading"
          >
            <header>
              <CategoryLabel>Source transparency</CategoryLabel>
              <h2 id="v21-sources-heading">Read the record yourself.</h2>
              <span>{String(sources.length).padStart(2, "0")}</span>
            </header>
            <div>
              {sources.map((source, index) => {
                const contents = (
                  <>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>
                      <strong>{source.publisher}</strong>
                      <b>{source.title}</b>
                      <small>
                        {formatSourceRole(source.sourceRole)}
                        {source.publishedAt ? ` · ${formatAbsoluteDate(source.publishedAt)}` : ""}
                      </small>
                    </span>
                    {source.url && <ArrowUpRight aria-hidden="true" size={20} />}
                  </>
                );
                return source.url ? (
                  <a
                    key={source.id}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open source: ${source.publisher}, ${formatSourceRole(source.sourceRole)}`}
                  >
                    {contents}
                  </a>
                ) : (
                  <div key={source.id} className="v21-source-row v21-source-row--unlinked">
                    {contents}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="v21-reader-corrections" id="v21-corrections">
            <details>
              <summary>Corrections and accountability</summary>
              <p>No corrections recorded for this story as of {repository.edition.date}.</p>
              <Link to="/about-sources">Read the editorial and correction method</Link>
            </details>
          </section>
        </article>
      </main>
    </div>
  );
}
