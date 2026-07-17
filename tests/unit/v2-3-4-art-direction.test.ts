import { describe, expect, it } from "vitest";
import editionsJson from "../../content/snapshots/2026-07-16-university-v2-2/folio/editions.json";
import { referenceEditionSchema } from "../../src/content/reference-schema";
import { v234ArtDirectionManifest, getV234ArtDirection } from "../../src/content/v2-3-4/data";

const editions = referenceEditionSchema.array().parse(editionsJson);

describe("V2.3.4 art direction", () => {
  it("provides three validated treatments for all 70 stories", () => {
    expect(v234ArtDirectionManifest.stories).toHaveLength(210);
    expect(new Set(v234ArtDirectionManifest.stories.map((record) => record.storyId)).size).toBe(70);
    for (const storyId of new Set(
      v234ArtDirectionManifest.stories.map((record) => record.storyId),
    )) {
      expect(getV234ArtDirection(storyId, "restrained")).toBeDefined();
      expect(getV234ArtDirection(storyId, "balanced")).toBeDefined();
      expect(getV234ArtDirection(storyId, "expressive")).toBeDefined();
    }
  });

  it("defines all eight treatment families and keeps the human gate pending", () => {
    expect(Object.keys(v234ArtDirectionManifest.goldenStoryIds)).toHaveLength(8);
    expect(v234ArtDirectionManifest.publicationApproval).toBe("human-pending");
    expect(v234ArtDirectionManifest.selectedOption).toBe("balanced");
  });

  it("limits repeated balanced primary silhouettes per folio", () => {
    for (const edition of editions) {
      const records = edition.primaryStoryIds.map((storyId) =>
        getV234ArtDirection(storyId, "balanced")!,
      );
      const counts = new Map<string, number>();
      records.forEach((record) =>
        counts.set(record.treatment.silhouette, (counts.get(record.treatment.silhouette) ?? 0) + 1),
      );
      expect(Math.max(...counts.values())).toBeLessThanOrEqual(2);
    }
  });

  it("excludes poster fragments from the ACCA hero treatment and isolates SentinAI as a team record", () => {
    expect(
      getV234ArtDirection("apu-story-acca-accelerate", "balanced")?.treatment.embeddedTextPolicy,
    ).toBe("identity-only");
    expect(
      getV234ArtDirection("apu-story-national-ai-champions", "balanced")?.brief.subjectPriority,
    ).toBe("team");
  });
});
