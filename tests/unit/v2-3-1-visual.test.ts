import { describe, expect, it } from "vitest";
import { v231VisualManifest } from "../../src/content/v2-3-1/data";

describe("V2.3.1 visual presentation metadata", () => {
  it("covers the full immutable Campus corpus", () => {
    expect(v231VisualManifest.stories).toHaveLength(70);
    expect(v231VisualManifest.topics).toHaveLength(12);
    expect(new Set(v231VisualManifest.stories.map((story) => story.storyId)).size).toBe(70);
  });

  it("keeps poster-like records out of ordinary crop mode", () => {
    const records = v231VisualManifest.stories.filter((story) =>
      ["event-poster", "award-graphic", "screenshot"].includes(story.assetClass),
    );
    expect(records.length).toBeGreaterThan(0);
    for (const story of records) {
      expect(story.originalRecordAssetId).toBeTruthy();
      if (story.assetClass === "event-poster") expect(story.cardMediaMode).not.toBe("crop");
    }
  });

  it("records manual decisions for the six lead folio stories", () => {
    const leadIds = [
      "apu-story-prompt-to-pipeline",
      "apu-story-acca-accelerate",
      "apu-story-national-ai-champions",
      "apu-story-jet-partnership",
      "apu-story-muba-hackathon",
      "apu-story-tedx-room-to-breathe",
    ];
    for (const id of leadIds) {
      expect(v231VisualManifest.stories.find((story) => story.storyId === id)?.reviewStatus).toBe(
        "manual",
      );
    }
  });
});
