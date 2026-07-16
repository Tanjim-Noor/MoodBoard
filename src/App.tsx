import { lazy, Suspense } from "react";
import { Route, Routes, useParams } from "react-router-dom";
import { NetworkStatus, PwaStatus } from "./components/PwaStatus";
import { PreferencesEffect } from "./components/PreferencesEffect";
import { referenceRepository, referenceStoryBySlug } from "./content/reference-data";
import { universityRepository, universityStoryBySlug } from "./content/university-data";
import { ReferenceMosaicPage } from "./pages/ReferenceMosaicPage";
import { ReferenceReaderPage } from "./pages/ReferenceReaderPage";

const LegacyReaderPage = lazy(() =>
  import("./pages/ReaderPage").then(({ ReaderPage }) => ({ default: ReaderPage })),
);
const AboutSourcesPage = lazy(() =>
  import("./pages/AboutSourcesPage").then(({ AboutSourcesPage }) => ({
    default: AboutSourcesPage,
  })),
);
const NotFoundPage = lazy(() =>
  import("./pages/NotFoundPage").then(({ NotFoundPage }) => ({ default: NotFoundPage })),
);
const OfflinePage = lazy(() =>
  import("./pages/OfflinePage").then(({ OfflinePage }) => ({ default: OfflinePage })),
);
const ProfilePage = lazy(() =>
  import("./pages/ProfilePage").then(({ ProfilePage }) => ({ default: ProfilePage })),
);
const SavedPage = lazy(() =>
  import("./pages/SavedPage").then(({ SavedPage }) => ({ default: SavedPage })),
);
const TopicsPage = lazy(() =>
  import("./pages/TopicsPage").then(({ TopicsPage }) => ({ default: TopicsPage })),
);

function RouteFallback() {
  return (
    <main id="main-content" className="v21-route-loading" aria-live="polite">
      Loading this folio...
    </main>
  );
}

function ProductionStoryPage() {
  const { slug = "" } = useParams();
  return referenceStoryBySlug.has(slug) ? (
    <ReferenceReaderPage routeBase="" repository={referenceRepository} />
  ) : (
    <LegacyReaderPage />
  );
}

function CampusStoryPage() {
  const { slug = "" } = useParams();
  return universityStoryBySlug.has(slug) ? (
    <ReferenceReaderPage routeBase="/campus" repository={universityRepository} />
  ) : (
    <NotFoundPage />
  );
}

export function App() {
  return (
    <>
      <PreferencesEffect />
      <NetworkStatus />
      <PwaStatus />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<ReferenceMosaicPage routeBase="" />} />
          <Route path="/story/:slug" element={<ProductionStoryPage />} />
          <Route
            path="/campus"
            element={<ReferenceMosaicPage routeBase="/campus" repository={universityRepository} />}
          />
          <Route path="/campus/story/:slug" element={<CampusStoryPage />} />
          <Route path="/reference/v2-1" element={<ReferenceMosaicPage />} />
          <Route path="/reference/v2-1/story/:slug" element={<ReferenceReaderPage />} />
          <Route path="/topics" element={<TopicsPage />} />
          <Route path="/saved" element={<SavedPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/about-sources" element={<AboutSourcesPage />} />
          <Route path="/offline" element={<OfflinePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
}
