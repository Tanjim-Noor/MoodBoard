import { describe, expect, it } from "vitest";
import { contentRepository, currentEdition } from "../../src/content/data";
import { currentSnapshotSchema, storySchema } from "../../src/content/schema";
import { referenceRepository } from "../../src/content/reference-data";
import {
  universityEditionLinks,
  universityRepository,
  universityRepositoryForTopicSlug,
} from "../../src/content/university-data";
import {
  formatAbsoluteDate,
  formatRelativeDate,
  formatSourceRole,
  isArchivedSnapshot,
  storyStatusLabel,
} from "../../src/lib/editorial";

describe("editorial content model", () => {
  it("parses the immutable promoted snapshot and preserves the legacy corpus", () => {
    expect(currentSnapshotSchema.parse(contentRepository.current).snapshotId).toBe(
      "2026-07-16-v2-1",
    );
    expect(contentRepository.stories).toHaveLength(42);
    expect(contentRepository.topics).toHaveLength(10);
    expect(currentEdition.id).toBe("edition-2026-07-16-v2-1-001");
    expect(currentEdition.storyCount).toBe(6);
  });

  it("formats absolute and relative publication dates", () => {
    const date = "2026-07-15T09:00:00+08:00";
    expect(formatAbsoluteDate(date)).toBe("15 July 2026");
    expect(formatRelativeDate(date, new Date("2026-07-16T09:00:00+08:00"))).toBe("1 day ago");
  });

  it("renders human source roles and corrected story states", () => {
    expect(formatSourceRole("independent-reporting")).toBe("independent reporting");
    const corrected = storySchema.parse({
      ...contentRepository.stories[0],
      status: "corrected",
      correctionNote: "A verified correction fixture.",
    });
    expect(storyStatusLabel(corrected.status)).toBe("Corrected");
  });

  it("distinguishes current and archived dated snapshots", () => {
    const today = new Date(2026, 6, 16);
    expect(isArchivedSnapshot("2026-07-16", today)).toBe(false);
    expect(isArchivedSnapshot("2026-07-15", today)).toBe(true);
    expect(isArchivedSnapshot("2026-07-16-v2-1", today)).toBe(false);
  });

  it("parses the protected V2.1 edition with unique presentation roles", () => {
    expect(referenceRepository.edition.primaryStoryIds).toHaveLength(4);
    expect(referenceRepository.edition.supportingStoryIds).toHaveLength(2);
    expect(referenceRepository.stories).toHaveLength(6);
    expect(referenceRepository.images).toHaveLength(7);
    expect(
      referenceRepository.images.filter(({ roles }) => roles.includes("topic-cover")),
    ).toHaveLength(1);
    expect(
      referenceRepository.images.filter(({ roles }) => roles.includes("reader-hero")),
    ).toHaveLength(1);
  });

  it("parses all finite Campus folios with local publisher-provided media", () => {
    expect(universityRepository.edition.editionNumber).toBe(22);
    expect(universityEditionLinks).toHaveLength(12);
    expect(universityRepository.stories).toHaveLength(70);
    expect(universityRepository.topics).toHaveLength(12);
    expect(universityRepository.sources).toHaveLength(70);
    expect(universityRepository.images).toHaveLength(82);
    expect(
      universityRepository.images.filter(({ roles }) => roles.includes("topic-cover")),
    ).toHaveLength(12);
    expect(
      universityRepository.images.every(
        ({ sourceType, sourceFile }) =>
          sourceType === "publisher-provided-media" &&
          sourceFile.startsWith("assets/source/university-v2-2/"),
      ),
    ).toBe(true);
    expect(
      universityRepository.stories.filter(
        (story) => story.sourceContext?.verificationStatus === "fact-checked",
      ),
    ).toHaveLength(6);
    expect(
      universityRepository.stories.filter(
        (story) => story.sourceContext?.verificationStatus === "needs-review",
      ),
    ).toHaveLength(64);
    for (const edition of universityEditionLinks) {
      const repository = universityRepositoryForTopicSlug(edition.slug);
      expect(repository).toBeDefined();
      expect(repository!.edition.primaryStoryIds).toHaveLength(4);
      expect(repository!.edition.supportingStoryIds).toHaveLength(2);
    }
  });
});
