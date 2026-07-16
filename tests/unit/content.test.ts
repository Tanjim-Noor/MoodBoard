import { describe, expect, it } from "vitest";
import { contentRepository, currentEdition } from "../../src/content/data";
import { currentSnapshotSchema, storySchema } from "../../src/content/schema";
import {
  formatAbsoluteDate,
  formatRelativeDate,
  formatSourceRole,
  isArchivedSnapshot,
  storyStatusLabel,
} from "../../src/lib/editorial";

describe("editorial content model", () => {
  it("parses the frozen current snapshot and its complete edition", () => {
    expect(currentSnapshotSchema.parse(contentRepository.current).snapshotId).toBe("2026-07-16");
    expect(contentRepository.stories).toHaveLength(36);
    expect(contentRepository.topics).toHaveLength(9);
    expect(currentEdition.storyCount).toBe(contentRepository.stories.length);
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
  });
});
