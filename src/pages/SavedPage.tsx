import { ArrowRight, BookmarkX } from "lucide-react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { AppShell } from "../components/AppShell";
import { EditorialImage } from "../components/EditorialImage";
import { assetByTopicId, storyById, topicById } from "../content/data";
import { referenceImageById, referenceStoryById } from "../content/reference-data";
import { universityMaps } from "../content/university-data";
import { tokenPathToCssVariable, v23PresentationByStoryId } from "../content/v2-3/data";
import type { ReferenceStory } from "../content/reference-schema";
import type { Story } from "../content/schema";
import { updatePreferences, usePreferences } from "../lib/preferences";
import "../styles/secondary.css";

export function SavedPage() {
  const { savedStoryIds } = usePreferences();
  const stories = savedStoryIds
    .map(
      (id) => universityMaps.storyById.get(id) ?? referenceStoryById.get(id) ?? storyById.get(id),
    )
    .filter((story): story is Story | ReferenceStory => Boolean(story));

  const removeSaved = (storyId: string) => {
    updatePreferences((current) => ({
      ...current,
      savedStoryIds: current.savedStoryIds.filter((id) => id !== storyId),
    }));
  };

  return (
    <AppShell>
      <main id="main-content" className="secondary-page page-section">
        <header className="secondary-hero">
          <p className="eyebrow">
            Saved on this device · {stories.length.toString().padStart(2, "0")}
          </p>
          <h1 className="display-title">Your reading stack.</h1>
          <p>
            Stories stay here until you remove them. The local synthesis remains useful even when an
            external source is unavailable.
          </p>
        </header>

        {stories.length ? (
          <div className="saved-grid">
            {stories.map((story) => {
              const isReference = "presentation" in story;
              const campusPresentation = v23PresentationByStoryId.get(story.id);
              const topic = isReference ? undefined : topicById.get(story.topicIds[0] ?? "");
              const asset = isReference
                ? (universityMaps.imageById.get(story.presentation.storyCardAssetId) ??
                  referenceImageById.get(story.presentation.storyCardAssetId)!)
                : assetByTopicId.get(topic!.id)!;
              const storyUrl = universityMaps.storyById.has(story.id)
                ? `/campus/story/${story.slug}`
                : `/story/${story.slug}`;
              const v23Style = campusPresentation
                ? ({
                    "--saved-v23-surface": tokenPathToCssVariable(campusPresentation.surfaceToken),
                    "--saved-v23-accent": tokenPathToCssVariable(campusPresentation.accentToken),
                  } as CSSProperties)
                : undefined;
              return (
                <article
                  className={`saved-card${campusPresentation ? ` saved-card--v23 saved-card--${campusPresentation.layoutVariant}` : ""}`}
                  data-image-treatment={campusPresentation?.imageTreatment}
                  key={story.id}
                  style={v23Style}
                >
                  <EditorialImage asset={asset} className="saved-card__image" />
                  <div className="saved-card__copy">
                    <p className="eyebrow">
                      {story.category} · {story.readingMinutes} min
                    </p>
                    <h2 className="display-title">{story.headline}</h2>
                    <p>{story.scanSummary}</p>
                    <div>
                      <Link to={storyUrl}>
                        Read story <ArrowRight aria-hidden="true" size={16} />
                      </Link>
                      <button type="button" onClick={() => removeSaved(story.id)}>
                        <BookmarkX aria-hidden="true" size={16} /> Remove
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <section className="empty-state">
            <BookmarkX aria-hidden="true" size={42} strokeWidth={1.4} />
            <h2 className="display-title">Nothing clipped yet.</h2>
            <p>Open a story and use the bookmark control to build a finite reading stack.</p>
            <Link to="/">Return to the current edition</Link>
          </section>
        )}
      </main>
    </AppShell>
  );
}
