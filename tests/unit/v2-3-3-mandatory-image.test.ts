import { describe, expect, it } from "vitest";
import { v233MediaManifest } from "../../src/content/v2-3-3/data";

describe("V2.3.3 mandatory-image policy", () => {
  it("requires approved card and Reader images for every story", () => {
    expect(v233MediaManifest.stories).toHaveLength(70);
    for (const story of v233MediaManifest.stories) {
      expect(story.cardMediaMode).toBe("image");
      expect(story.heroMode).toBe("image");
      expect(story.mosaicCardImageRequired).toBe(true);
      expect(story.readerHeroImageRequired).toBe(true);
      expect(story.derivatives.storyCard).toBeDefined();
      expect(story.derivatives.readerHero).toBeDefined();
      expect(story.roleCrops["story-card-compact"]?.phone.approved).toBe(true);
      expect(story.roleCrops["reader-hero"]?.phone.approved).toBe(true);
    }
  });

  it("closes the text-first production path without claiming publication approval", () => {
    expect(v233MediaManifest.blockedStories).toEqual([]);
    expect(v233MediaManifest.publicationApproval).toBe("human-pending");
    expect(v233MediaManifest.visualReviews).toHaveLength(70);
    expect(v233MediaManifest.visualReviews.every((review) => review.cardStatus === "card-crop-approved")).toBe(true);
    expect(v233MediaManifest.visualReviews.every((review) => review.readerStatus === "reader-crop-approved")).toBe(true);
  });

  it("records the mandatory Composer balance rules", () => {
    expect(v233MediaManifest.composerRules).toEqual({
      everyStoryCardHasImage: true,
      everyReaderHasHero: true,
      firstTwoPrimaryHaveImages: true,
      supportingStoriesHaveImages: true,
      topicAndCardCropsDistinct: true,
      missingApprovedMediaFailsValidation: true,
    });
  });
});
