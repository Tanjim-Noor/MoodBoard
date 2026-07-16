import { Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell";

type PlaceholderScreenProps = { eyebrow: string; title: string; description: string };

function PlaceholderScreen({ eyebrow, title, description }: PlaceholderScreenProps) {
  return (
    <AppShell>
      <main className="placeholder-screen page-section" id="main-content">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display-title">{title}</h1>
        <p>{description}</p>
      </main>
    </AppShell>
  );
}

export function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <PlaceholderScreen
            eyebrow="Your personal edition"
            title="A finite view of what matters now."
            description="The shared Editorial Folio system is ready for the Mosaic and Reader compositions."
          />
        }
      />
      <Route
        path="/topics"
        element={
          <PlaceholderScreen
            eyebrow="Topics"
            title="Follow the questions, not the noise."
            description="Nine curated clusters connect 36 verified story records in this prototype edition."
          />
        }
      />
      <Route
        path="/saved"
        element={
          <PlaceholderScreen
            eyebrow="Saved"
            title="Your reading stack."
            description="Bookmarked stories will live here on this device."
          />
        }
      />
      <Route
        path="/profile"
        element={
          <PlaceholderScreen
            eyebrow="Your profile"
            title="Tune the edition around you."
            description="Local preferences will control interests, reading size, and motion."
          />
        }
      />
      <Route
        path="*"
        element={
          <PlaceholderScreen
            eyebrow="Not found"
            title="This page slipped from the folio."
            description="Return to the current edition from the MoodBoard wordmark."
          />
        }
      />
    </Routes>
  );
}
