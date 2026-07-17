import { describe, expect, it } from "vitest";
import { v232CropManifest } from "../../src/content/v2-3-2/data";

describe("V2.3.2 crop-aware presentation", () => {
  it("covers the immutable Campus corpus with explicit role crops", () => {
    expect(v232CropManifest.stories).toHaveLength(70);
    expect(v232CropManifest.topics).toHaveLength(12);
    expect(new Set(v232CropManifest.stories.map((story) => story.storyId)).size).toBe(70);
    for (const story of v232CropManifest.stories) {
      expect(story.roleCrops["original-record"]?.wide.approved).toBe(true);
      expect(story.roleCrops["source-thumbnail"]?.phone.cropRect.width).toBeGreaterThan(0);
    }
  });

  it("resolves the 20 former pending posters without destructive crops", () => {
    const protectedReviews = v232CropManifest.visualReviews.filter(
      (review) => review.decision === "protected-text-first",
    );
    expect(protectedReviews).toHaveLength(20);
    expect(v232CropManifest.unresolvedEngineeringReviews).toBe(0);
    for (const review of protectedReviews) {
      const story = v232CropManifest.stories.find((record) => record.storyId === review.ownerId);
      expect(story?.cardMediaMode).toBe("text-first");
      expect(story?.heroMode).toBe("text-first");
      expect(story?.originalRecordAssetId).toBeTruthy();
    }
  });

  it("records the human-selected A+ and B2 manual crops", () => {
    const topic = v232CropManifest.topics.find(
      (record) => record.topicId === "apu-topic-opportunities-innovation",
    );
    const acca = v232CropManifest.stories.find(
      (record) => record.storyId === "apu-story-acca-accelerate",
    );
    expect(topic?.roleCrops["topic-cover"]?.phone.strategy).toBe("manual");
    expect(acca?.heroMode).toBe("cropped-image");
    expect(acca?.roleCrops["reader-hero"]?.phone.strategy).toBe("manual");
    expect(acca?.derivatives.readerHero?.alt).not.toContain("QR code, and");
  });

  it("keeps publication approval human-owned", () => {
    expect(v232CropManifest.publicationApproval).toBe("human-pending");
    expect(
      v232CropManifest.visualReviews.every(
        (review) => review.publicationStatus === "human-pending",
      ),
    ).toBe(true);
  });
});
