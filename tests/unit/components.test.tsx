import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { EditorialImage } from "../../src/components/EditorialImage";
import { contentRepository } from "../../src/content/data";
import { getPreferences, updatePreferences } from "../../src/lib/preferences";
import { MosaicPage } from "../../src/pages/MosaicPage";
import { ReferenceMosaicPage } from "../../src/pages/ReferenceMosaicPage";
import { referenceRepository } from "../../src/content/reference-data";

const resetPreferences = () =>
  updatePreferences({
    savedStoryIds: [],
    followedTopicIds: [],
    hiddenTopicIds: [],
    selectedCategory: "For you",
    textScale: "default",
    reduceMotion: false,
    mosaicScroll: 0,
  });

describe("interactive folio components", () => {
  beforeEach(() => {
    localStorage.clear();
    resetPreferences();
  });

  it("persists bookmarks and category preferences locally", () => {
    updatePreferences({ savedStoryIds: [contentRepository.stories[0].id] });
    expect(getPreferences().savedStoryIds).toEqual([contentRepository.stories[0].id]);
    expect(JSON.parse(localStorage.getItem("moodboard:preferences:v1") ?? "{}")).toMatchObject({
      savedStoryIds: [contentRepository.stories[0].id],
    });
  });

  it("selects a Mosaic category and exposes the recommendation controls", () => {
    render(
      <MemoryRouter>
        <MosaicPage />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole("button", { name: "World" }));
    expect(screen.getByRole("button", { name: "World" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("heading", { name: "World fractures" })).toBeInTheDocument();

    fireEvent.click(screen.getByText("Why this"));
    expect(screen.getByRole("button", { name: /Hide this topic/ })).toBeInTheDocument();
  });

  it("replaces a failed editorial image with an accessible local fallback", () => {
    const asset = contentRepository.assets[0];
    const { container } = render(<EditorialImage asset={asset} />);
    fireEvent.error(screen.getByRole("img", { name: asset.alt }));
    expect(container.querySelector(".editorial-image__fallback")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: asset.alt })).toHaveTextContent(
      "Illustration unavailable",
    );
  });

  it("renders four distinct reference stories and persists a reference bookmark", () => {
    render(
      <MemoryRouter initialEntries={["/reference/v2-1"]}>
        <ReferenceMosaicPage />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("region", { name: "Four primary stories" }).querySelectorAll("article"),
    ).toHaveLength(4);
    const save = screen.getAllByRole("button", { name: "Save story" })[0];
    fireEvent.click(save);
    expect(getPreferences().savedStoryIds).toContain(
      referenceRepository.edition.primaryStoryIds[0],
    );
  });
});
