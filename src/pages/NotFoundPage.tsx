import { Link } from "react-router-dom";
import { AppShell } from "../components/AppShell";
import "../styles/secondary.css";

export function NotFoundPage() {
  return (
    <AppShell>
      <main id="main-content" className="secondary-page page-section">
        <section className="empty-state empty-state--page">
          <p className="eyebrow">404 · Not found</p>
          <h1 className="display-title">This page slipped from the folio.</h1>
          <p>The current edition is still intact.</p>
          <Link to="/">Return to MoodBoard</Link>
        </section>
      </main>
    </AppShell>
  );
}
