import { lazy, Suspense } from "react";
import { Route, Routes, useParams } from "react-router-dom";
import { NetworkStatus, PwaStatus } from "./components/PwaStatus";
import { PreferencesEffect } from "./components/PreferencesEffect";
import { referenceRepository, referenceStoryBySlug } from "./content/reference-data";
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
const CampusMosaicPage = lazy(() =>
  import("./pages/CampusPages").then(({ CampusMosaicPage }) => ({ default: CampusMosaicPage })),
);
const CampusStoryPage = lazy(() =>
  import("./pages/CampusPages").then(({ CampusStoryPage }) => ({ default: CampusStoryPage })),
);
const CampusV2MosaicPage = lazy(() =>
  import("./pages/CampusPages").then(({ CampusV2MosaicPage }) => ({
    default: CampusV2MosaicPage,
  })),
);
const CampusV2StoryPage = lazy(() =>
  import("./pages/CampusPages").then(({ CampusV2StoryPage }) => ({
    default: CampusV2StoryPage,
  })),
);
const V231MosaicReviewPage = lazy(() =>
  import("./pages/campus-v2-3/VisualReviewPages").then(({ V231MosaicReviewPage }) => ({
    default: V231MosaicReviewPage,
  })),
);
const V231ReaderReviewPage = lazy(() =>
  import("./pages/campus-v2-3/VisualReviewPages").then(({ V231ReaderReviewPage }) => ({
    default: V231ReaderReviewPage,
  })),
);
const V232MosaicReviewPage = lazy(() =>
  import("./pages/campus-v2-3/VisualReviewPages").then(({ V232MosaicReviewPage }) => ({
    default: V232MosaicReviewPage,
  })),
);
const V232ReaderReviewPage = lazy(() =>
  import("./pages/campus-v2-3/VisualReviewPages").then(({ V232ReaderReviewPage }) => ({
    default: V232ReaderReviewPage,
  })),
);
const V233MosaicReviewPage = lazy(() =>
  import("./pages/campus-v2-3/VisualReviewPages").then(({ V233MosaicReviewPage }) => ({
    default: V233MosaicReviewPage,
  })),
);
const V233ReaderReviewPage = lazy(() =>
  import("./pages/campus-v2-3/VisualReviewPages").then(({ V233ReaderReviewPage }) => ({
    default: V233ReaderReviewPage,
  })),
);
const V234FolioReviewPage = lazy(() =>
  import("./pages/campus-v2-3/VisualReviewPages").then(({ V234FolioReviewPage }) => ({
    default: V234FolioReviewPage,
  })),
);
const V234ReaderReviewPage = lazy(() =>
  import("./pages/campus-v2-3/VisualReviewPages").then(({ V234ReaderReviewPage }) => ({
    default: V234ReaderReviewPage,
  })),
);
const V234ReferenceArtboardPage = lazy(() =>
  import("./pages/campus-v2-3/VisualReviewPages").then(({ V234ReferenceArtboardPage }) => ({
    default: V234ReferenceArtboardPage,
  })),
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
          <Route path="/campus" element={<CampusMosaicPage />} />
          <Route path="/campus/:topicSlug" element={<CampusMosaicPage />} />
          <Route path="/campus/story/:slug" element={<CampusStoryPage />} />
          <Route path="/campus-v2" element={<CampusV2MosaicPage />} />
          <Route path="/campus-v2/:topicSlug" element={<CampusV2MosaicPage />} />
          <Route path="/campus-v2/story/:slug" element={<CampusV2StoryPage />} />
          <Route path="/review/v2-3-1/mosaic/:variant" element={<V231MosaicReviewPage />} />
          <Route path="/review/v2-3-1/reader/:story/:variant" element={<V231ReaderReviewPage />} />
          <Route path="/review/v2-3-2/mosaic/a-plus" element={<V232MosaicReviewPage />} />
          <Route path="/review/v2-3-2/reader/acca/b2" element={<V232ReaderReviewPage />} />
          <Route path="/review/v2-3-3/mosaic/mandatory-image" element={<V233MosaicReviewPage />} />
          <Route path="/review/v2-3-3/reader/acca/b2-human" element={<V233ReaderReviewPage />} />
          <Route path="/review/v2-3-4/folio/:option" element={<V234FolioReviewPage />} />
          <Route
            path="/review/v2-3-4/reader/:storySlug/:option"
            element={<V234ReaderReviewPage />}
          />
          <Route path="/review/v2-3-4/reference/:family" element={<V234ReferenceArtboardPage />} />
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
