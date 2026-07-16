import { Route, Routes } from "react-router-dom";
import { PreferencesEffect } from "./components/PreferencesEffect";
import { NetworkStatus, PwaStatus } from "./components/PwaStatus";
import { MosaicPage } from "./pages/MosaicPage";
import { ReaderPage } from "./pages/ReaderPage";
import { AboutSourcesPage } from "./pages/AboutSourcesPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { OfflinePage } from "./pages/OfflinePage";
import { ProfilePage } from "./pages/ProfilePage";
import { SavedPage } from "./pages/SavedPage";
import { TopicsPage } from "./pages/TopicsPage";
import { ReferenceMosaicPage } from "./pages/ReferenceMosaicPage";
import { ReferenceReaderPage } from "./pages/ReferenceReaderPage";

export function App() {
  return (
    <>
      <PreferencesEffect />
      <NetworkStatus />
      <PwaStatus />
      <Routes>
        <Route path="/" element={<MosaicPage />} />
        <Route path="/story/:slug" element={<ReaderPage />} />
        <Route path="/reference/v2-1" element={<ReferenceMosaicPage />} />
        <Route path="/reference/v2-1/story/:slug" element={<ReferenceReaderPage />} />
        <Route path="/topics" element={<TopicsPage />} />
        <Route path="/saved" element={<SavedPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/about-sources" element={<AboutSourcesPage />} />
        <Route path="/offline" element={<OfflinePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
