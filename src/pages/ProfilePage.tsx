import { AppShell } from "../components/AppShell";
import { contentRepository, topicById } from "../content/data";
import { updatePreferences, usePreferences } from "../lib/preferences";
import "../styles/secondary.css";

const categories = [
  "For you",
  ...Array.from(new Set(contentRepository.topics.map(({ category }) => category))),
];

export function ProfilePage() {
  const preferences = usePreferences();
  const followedTopics = preferences.followedTopicIds
    .map((id) => topicById.get(id))
    .filter(Boolean);

  return (
    <AppShell>
      <main id="main-content" className="secondary-page page-section">
        <header className="secondary-hero">
          <p className="eyebrow">Local profile</p>
          <h1 className="display-title">Tune the edition around you.</h1>
          <p>
            No account is required. These settings remain in this browser and never create a public
            profile.
          </p>
        </header>

        <div className="settings-stack">
          <section className="setting-block" aria-labelledby="category-setting">
            <div>
              <p className="eyebrow">Starting point</p>
              <h2 id="category-setting" className="display-title">
                Default category
              </h2>
              <p>Choose which topic opens when you return to the Mosaic.</p>
            </div>
            <label>
              <span>Selected category</span>
              <select
                value={preferences.selectedCategory}
                onChange={(event) => updatePreferences({ selectedCategory: event.target.value })}
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>
          </section>

          <fieldset className="setting-block">
            <legend>
              <span className="eyebrow">Reading comfort</span>
              <span className="display-title">Text size</span>
            </legend>
            <label className="choice-row">
              <input
                type="radio"
                name="text-size"
                value="default"
                checked={preferences.textScale === "default"}
                onChange={() => updatePreferences({ textScale: "default" })}
              />
              <span>
                <strong>Standard</strong> Balanced editorial scale
              </span>
            </label>
            <label className="choice-row">
              <input
                type="radio"
                name="text-size"
                value="large"
                checked={preferences.textScale === "large"}
                onChange={() => updatePreferences({ textScale: "large" })}
              />
              <span>
                <strong>Large</strong> More generous type throughout
              </span>
            </label>
          </fieldset>

          <fieldset className="setting-block">
            <legend>
              <span className="eyebrow">Movement</span>
              <span className="display-title">Motion preference</span>
            </legend>
            <label className="choice-row">
              <input
                type="checkbox"
                checked={preferences.reduceMotion}
                onChange={(event) => updatePreferences({ reduceMotion: event.target.checked })}
              />
              <span>
                <strong>Reduce motion</strong> Minimise transitions and animated feedback
              </span>
            </label>
          </fieldset>

          <section className="setting-block" aria-labelledby="followed-setting">
            <div>
              <p className="eyebrow">
                Followed topics · {followedTopics.length.toString().padStart(2, "0")}
              </p>
              <h2 id="followed-setting" className="display-title">
                Your topic list
              </h2>
            </div>
            {followedTopics.length ? (
              <ul>
                {followedTopics.map((topic) => topic && <li key={topic.id}>{topic.title}</li>)}
              </ul>
            ) : (
              <p>Nothing followed yet. Use the Topics screen to add a question.</p>
            )}
          </section>
        </div>
      </main>
    </AppShell>
  );
}
