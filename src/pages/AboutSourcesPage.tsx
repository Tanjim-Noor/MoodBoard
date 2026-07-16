import { Link } from "react-router-dom";
import { AppShell } from "../components/AppShell";
import { contentRepository, currentEdition } from "../content/data";
import "../styles/secondary.css";

export function AboutSourcesPage() {
  const roleCounts = Array.from(
    contentRepository.sources.reduce((counts, source) => {
      counts.set(source.sourceRole, (counts.get(source.sourceRole) ?? 0) + 1);
      return counts;
    }, new Map<string, number>()),
  );

  return (
    <AppShell>
      <main id="main-content" className="secondary-page page-section">
        <header className="secondary-hero">
          <p className="eyebrow">
            Editorial method · Edition {currentEdition.editionNumber.toString().padStart(2, "0")}
          </p>
          <h1 className="display-title">Trust is a route, not a badge.</h1>
          <p>
            MoodBoard keeps its synthesis local and places the retained source record at the end of
            every story.
          </p>
        </header>

        <div className="method-grid">
          <section>
            <p className="eyebrow">01 · Snapshot</p>
            <h2 className="display-title">Finite by design</h2>
            <p>
              This prototype freezes {contentRepository.stories.length} stories across{" "}
              {contentRepository.topics.length} topics on {currentEdition.date}. It does not
              silently refresh or pretend to be a live wire service.
            </p>
          </section>
          <section>
            <p className="eyebrow">02 · Synthesis</p>
            <h2 className="display-title">Original wording</h2>
            <p>
              Story records paraphrase and connect source material. They do not copy complete
              articles. Forecasts, survey limits, developing conditions, and vendor claims remain
              labelled.
            </p>
          </section>
          <section>
            <p className="eyebrow">03 · Images</p>
            <h2 className="display-title">Illustration, clearly credited</h2>
            <p>
              Nine project-owned category plates provide visual rhythm without implying that an
              illustration is documentary evidence. Supplied inspiration screenshots are excluded
              because reuse rights were not verified.
            </p>
          </section>
          <section>
            <p className="eyebrow">04 · Corrections</p>
            <h2 className="display-title">Visible history</h2>
            <p>
              Corrections remain attached to the affected story with a dated note. A moved or failed
              external source never deletes the local synthesis.
            </p>
          </section>
        </div>

        <section className="source-role-index" aria-labelledby="source-role-heading">
          <div>
            <p className="eyebrow">
              Source library · {contentRepository.sources.length.toString().padStart(2, "0")}
            </p>
            <h2 id="source-role-heading" className="display-title">
              Roles in this edition
            </h2>
          </div>
          <dl>
            {roleCounts.map(([role, count]) => (
              <div key={role}>
                <dt>{role.replaceAll("-", " ")}</dt>
                <dd>{count.toString().padStart(2, "0")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <footer className="method-footer">
          <p>
            Research notes and access dates live in the frozen snapshot alongside the content
            schema.
          </p>
          <Link to="/">Return to the Mosaic</Link>
        </footer>
      </main>
    </AppShell>
  );
}
