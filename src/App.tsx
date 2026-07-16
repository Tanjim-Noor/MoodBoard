import { Route, Routes } from "react-router-dom";

function FoundationScreen() {
  return (
    <main className="foundation" id="main-content">
      <p className="foundation__folio">MoodBoard / Editorial Folio</p>
      <h1>MoodBoard V2.1</h1>
      <p>Personalised visual news for understanding and conversation.</p>
    </main>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="*" element={<FoundationScreen />} />
    </Routes>
  );
}
