import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import overridesJson from "../../content/presentation/2026-07-17-v2-3/editorial-overrides.json";
import { universityMaps, universityRepository } from "../../src/content/university-data";
import {
  tokenPathToCssVariable,
  v23BlocksByStoryId,
  v23CompositionByEditionId,
  v23Manifest,
  v23PresentationByStoryId,
  v23ThemeByTopicId,
} from "../../src/content/v2-3/data";
import {
  adaptStoryBlocks,
  composeFolio,
  inferEditorialIntent,
  resolveStoryPresentation,
} from "../../src/content/v2-3/presentation-engine";
import {
  editorialOverridesSchema,
  storyPresentationSchema,
  topicThemeSchema,
} from "../../src/content/v2-3/presentation-schema";
import { StoryCardV23 } from "../../src/pages/campus-v2-3/StoryCardV23";

const story = universityMaps.storyById.get("apu-story-prompt-to-pipeline")!;
const topic = universityMaps.topicById.get(story.topicIds[0])!;
const theme = v23ThemeByTopicId.get(topic.id)!;
const presentation = v23PresentationByStoryId.get(story.id)!;
const overrides = editorialOverridesSchema.parse(overridesJson);

describe("V2.3 adaptive editorial presentation", () => {
  it("covers the complete reachable Campus corpus", () => {
    expect(v23Manifest.topicThemes).toHaveLength(12);
    expect(v23Manifest.stories).toHaveLength(70);
    expect(v23Manifest.compositions).toHaveLength(12);
    expect(Object.keys(v23Manifest.storyBlocks)).toHaveLength(70);
  });

  it("parses every topic, story, block, and composition through validated schemas", () => {
    for (const item of v23Manifest.topicThemes)
      expect(() => topicThemeSchema.parse(item)).not.toThrow();
    for (const item of v23Manifest.stories)
      expect(() => storyPresentationSchema.parse(item)).not.toThrow();
    expect(v23BlocksByStoryId.get(story.id)?.at(-1)?.type).toBe("source-record");
    expect(v23CompositionByEditionId.get(universityRepository.edition.id)?.slots).toHaveLength(6);
  });

  it("produces deterministic editorial intent and compatibility blocks", () => {
    expect(inferEditorialIntent(story)).toEqual(inferEditorialIntent(story));
    expect(adaptStoryBlocks(story)).toEqual(adaptStoryBlocks(story));
    expect(adaptStoryBlocks(story).some((block) => block.type === "event-details")).toBe(true);
    expect(adaptStoryBlocks(story).some((block) => block.type === "registration")).toBe(true);
  });

  it("lets explicit editorial overrides win over inference", () => {
    const acca = universityMaps.storyById.get("apu-story-acca-accelerate")!;
    const accaTheme = v23ThemeByTopicId.get(acca.topicIds[0])!;
    const resolved = resolveStoryPresentation(
      acca,
      accaTheme,
      undefined,
      overrides.stories[acca.id],
    );
    expect(resolved.editorialIntent.contentKind).toBe("career-guidance");
    expect(resolved.layoutVariant).toBe("blueprint-plate");
    expect(resolved.contextualBlock).toBe("qualification-pathway");
    expect(resolved.manuallyReviewed).toBe(true);
  });

  it("uses a conservative deterministic palette fallback without an image signal", () => {
    const first = resolveStoryPresentation(story, theme);
    const second = resolveStoryPresentation(story, theme);
    expect(first).toEqual(second);
    expect(first.imageSignalId).toBeUndefined();
    expect(first.accentToken).toBe(theme.primaryAccentToken);
  });

  it("restrains sensitive stories and requires editorial review", () => {
    const sensitive = {
      ...story,
      id: "sensitive-fixture",
      slug: "sensitive-fixture-story",
      headline: "Medical crisis reporting fixture remains restrained",
      sensitiveContent: { hasWarning: true, warningText: "Sensitive medical details" },
      sourceContext: undefined,
    };
    const resolved = resolveStoryPresentation(sensitive, theme);
    expect(resolved.editorialIntent.sensitivity).toBe("high");
    expect(resolved.imageTreatment).toBe("monochrome");
    expect(resolved.reviewRequired).toBe(true);
  });

  it("flags low-confidence classification and incomplete image evidence", () => {
    const lowConfidence = {
      ...story,
      id: "low-confidence-fixture",
      slug: "low-confidence-fixture",
      sourceContext: undefined,
    };
    const resolved = resolveStoryPresentation(lowConfidence, theme);
    expect(resolved.confidence).toBeLessThan(0.7);
    expect(resolved.reviewReasons).toContain("Low-confidence classification requires review.");
  });

  it("keeps whole-page compositions finite, varied, and deterministic", () => {
    const composition = composeFolio(universityRepository.edition, v23PresentationByStoryId);
    expect(composition.slots).toHaveLength(6);
    expect(composition.diagnostics).toEqual([]);
    expect(composition.slots.filter((slot) => slot.dominantSaturation)).toHaveLength(1);
    expect(composeFolio(universityRepository.edition, v23PresentationByStoryId)).toEqual(
      composition,
    );
  });

  it("rejects invalid token references and incomplete presentations", () => {
    expect(() => topicThemeSchema.parse({ ...theme, canvasToken: "raw.#ffffff" })).toThrow();
    expect(() =>
      storyPresentationSchema.parse({ ...presentation, focalPoint: { x: 140, y: 50 } }),
    ).toThrow();
  });

  it("maps token paths to generated CSS variables", () => {
    expect(tokenPathToCssVariable("topicTheme.experimentalFutures.primary")).toBe(
      "var(--topic-theme-experimental-futures-primary)",
    );
  });

  it("renders a long headline and missing-image fallback without changing interaction semantics", () => {
    const fixture = {
      ...story,
      headline:
        "A deliberately long factual headline verifies that the bounded editorial variant grows without clipping or shrinking evidence",
    };
    render(
      <MemoryRouter>
        <StoryCardV23
          story={fixture}
          presentation={{ ...presentation, storyCardAssetId: "missing-fixture-image" }}
          repository={{ ...universityRepository, images: [] }}
          number={1}
          routeBase="/campus"
          weight="primary"
          onOpen={() => undefined}
        />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: fixture.headline })).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: `No licensed story image available for ${fixture.headline}`,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Save story" })).toBeInTheDocument();
  });
});
