import { Bookmark, CloudOff, Home } from "lucide-react";
import { Link } from "react-router-dom";
import { AppShell } from "../components/AppShell";
import { currentEdition } from "../content/data";
import "../styles/secondary.css";

export function OfflinePage() {
  return (
    <AppShell>
      <main id="main-content" className="secondary-page page-section">
        <header className="secondary-hero">
          <p className="eyebrow">
            Offline mode · Edition {currentEdition.editionNumber.toString().padStart(2, "0")}
          </p>
          <h1 className="display-title">The local folio still works.</h1>
          <p>
            MoodBoard stores this finite edition and its illustrations on your device. External
            source pages need a connection.
          </p>
        </header>
        <div className="offline-options">
          <Link to="/">
            <Home aria-hidden="true" size={24} />
            <span>
              <strong>Open the Mosaic</strong>Browse the current cached edition.
            </span>
          </Link>
          <Link to="/saved">
            <Bookmark aria-hidden="true" size={24} />
            <span>
              <strong>Open Saved</strong>Return to stories clipped on this device.
            </span>
          </Link>
          <Link to="/about-sources">
            <CloudOff aria-hidden="true" size={24} />
            <span>
              <strong>About offline sources</strong>See what remains local and what needs
              connectivity.
            </span>
          </Link>
        </div>
      </main>
    </AppShell>
  );
}
