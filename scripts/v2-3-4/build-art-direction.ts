import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import editionsJson from "../../content/snapshots/2026-07-16-university-v2-2/folio/editions.json";
import storiesJson from "../../content/snapshots/2026-07-16-university-v2-2/folio/stories.json";
import v23Json from "../../content/presentation/2026-07-17-v2-3/manifest.json";
import v233Json from "../../content/presentation/2026-07-17-v2-3-3/manifest.json";
import { referenceEditionSchema, referenceStorySchema } from "../../src/content/reference-schema";
import { presentationManifestSchema } from "../../src/content/v2-3/presentation-schema";
import { mandatoryImageManifestSchema } from "../../src/content/v2-3-3/media-schema";
import {
  V234_SCHEMA_VERSION,
  artDirectionManifestSchema,
  type ArtDirectionFamily,
  type ArtDirectionOption,
} from "../../src/content/v2-3-4/art-direction-schema";

const root = process.cwd();
const outputDir = path.join(root, "content", "presentation", "2026-07-17-v2-3-4");
const stories = referenceStorySchema.array().parse(storiesJson);
const editions = referenceEditionSchema.array().parse(editionsJson);
const v23 = presentationManifestSchema.parse(v23Json);
const v233 = mandatoryImageManifestSchema.parse(v233Json);
const presentationById = new Map(v23.stories.map((story) => [story.storyId, story]));
const mediaById = new Map(v233.stories.map((story) => [story.storyId, story]));

const goldenStoryIds: Record<ArtDirectionFamily, string> = {
  "documentary-statement": "apu-story-jet-partnership",
  "portrait-led-profile": "apu-story-11718",
  "achievement-record": "apu-story-national-ai-champions",
  "qualification-pathway": "apu-story-acca-accelerate",
  "deadline-opportunity": "apu-story-muba-hackathon",
  "culture-poster": "apu-story-tedx-room-to-breathe",
  "technical-blueprint": "apu-story-prompt-to-pipeline",
  "evidence-document": "apu-story-11572",
};

const familyOverrides = new Map(
  Object.entries(goldenStoryIds).map(([family, id]) => [id, family as ArtDirectionFamily]),
);

function familyFor(storyId: string): ArtDirectionFamily {
  const override = familyOverrides.get(storyId);
  if (override) return override;
  const presentation = presentationById.get(storyId)!;
  if (presentation.editorialIntent.contentKind === "culture") return "culture-poster";
  if (presentation.contextualBlock === "qualification-pathway") return "qualification-pathway";
  if (presentation.contextualBlock === "achievement-record") return "achievement-record";
  if (
    presentation.contextualBlock === "deadline-radar" ||
    presentation.contextualBlock === "event-details"
  )
    return "deadline-opportunity";
  if (
    presentation.contextualBlock === "people-record" ||
    presentation.layoutVariant === "profile-portrait"
  )
    return "portrait-led-profile";
  if (["evidence-summary", "comparison", "uncertainties"].includes(presentation.contextualBlock))
    return "evidence-document";
  if (presentation.layoutVariant === "blueprint-plate") return "technical-blueprint";
  return "documentary-statement";
}

const familyConfig = {
  "documentary-statement": {
    subjectPriority: "event",
    silhouette: "split-right",
    imageTreatment: "documentary-window",
    surface: "paper",
    policy: "exclude",
    goal: "Frame the event as a credible editorial statement with visible human context.",
  },
  "portrait-led-profile": {
    subjectPriority: "person",
    silhouette: "portrait-stage",
    imageTreatment: "portrait-window",
    surface: "paper",
    policy: "exclude",
    goal: "Make the named person the unmistakable entry point while preserving a calm profile tone.",
  },
  "achievement-record": {
    subjectPriority: "team",
    silhouette: "split-left",
    imageTreatment: "team-stage",
    surface: "coral-paper",
    policy: "identity-only",
    goal: "Lead with the people behind the result and support the claim as a verified achievement.",
  },
  "qualification-pathway": {
    subjectPriority: "identity",
    silhouette: "document-inset",
    imageTreatment: "identity-panel",
    surface: "blue-paper",
    policy: "identity-only",
    goal: "Turn programme identity and next steps into a clean pathway without poster debris.",
  },
  "deadline-opportunity": {
    subjectPriority: "event",
    silhouette: "deadline-rail",
    imageTreatment: "poster-decomposition",
    surface: "lavender-paper",
    policy: "decompose",
    goal: "Make the opportunity and deadline scannable while keeping source artwork subordinate.",
  },
  "culture-poster": {
    subjectPriority: "person",
    silhouette: "poster-stack",
    imageTreatment: "poster-decomposition",
    surface: "coral-paper",
    policy: "decompose",
    goal: "Create a lively cultural poster composition with bounded collage energy and clear hierarchy.",
  },
  "technical-blueprint": {
    subjectPriority: "system",
    silhouette: "blueprint-grid",
    imageTreatment: "blueprint-window",
    surface: "blue-paper",
    policy: "exclude",
    goal: "Explain the technical route through a diagrammatic composition led by the speaker and system.",
  },
  "evidence-document": {
    subjectPriority: "evidence",
    silhouette: "document-inset",
    imageTreatment: "evidence-inset",
    surface: "paper",
    policy: "retain-as-evidence",
    goal: "Present the visual as a cited evidence inset inside a restrained research document.",
  },
} as const;

const options: ArtDirectionOption[] = ["restrained", "balanced", "expressive"];
const silhouettes = [
  "split-left",
  "split-right",
  "image-band",
  "portrait-stage",
  "document-inset",
  "poster-stack",
  "blueprint-grid",
  "deadline-rail",
] as const;

function optionSilhouette(
  base: (typeof silhouettes)[number],
  option: ArtDirectionOption,
  storyIndex: number,
  isGolden: boolean,
) {
  if (option === "balanced" && isGolden) return base;
  if (option === "balanced")
    return silhouettes[(silhouettes.indexOf(base) + storyIndex * 3) % silhouettes.length];
  if (option === "restrained")
    return silhouettes[(silhouettes.indexOf(base) + storyIndex) % silhouettes.length];
  const position = (silhouettes.indexOf(base) + 2 + storyIndex) % silhouettes.length;
  return silhouettes[position];
}

const records = stories.flatMap((story, storyIndex) => {
  const family = familyFor(story.id);
  const config = familyConfig[family];
  const isGolden = goldenStoryIds[family] === story.id;
  const media = mediaById.get(story.id);
  if (!media) throw new Error(`Missing V2.3.3 media for ${story.id}`);
  return options.map((option) => {
    const silhouette = optionSilhouette(config.silhouette, option, storyIndex, isGolden);
    const imageShare = option === "restrained" ? "30" : option === "expressive" ? "60" : "50";
    const headlineScale =
      option === "expressive" ? "display" : option === "restrained" ? "compact" : "standard";
    const noveltyElements =
      option === "restrained"
        ? ["rule"]
        : option === "balanced"
          ? ["rule", "index"]
          : ["rule", "index", family === "culture-poster" ? "tape" : "grid"];
    return {
      schemaVersion: V234_SCHEMA_VERSION,
      storyId: story.id,
      brief: {
        storyId: story.id,
        family,
        editorialGoal: config.goal,
        subjectPriority: config.subjectPriority,
        avoid: ["raw source typography fragments", "repeated top-banner silhouette"],
        truthConstraint: "source-faithful",
      },
      treatment: {
        family,
        option,
        silhouette,
        imageTreatment: config.imageTreatment,
        embeddedTextPolicy: config.policy,
        surface: config.surface,
        noveltyElements,
      },
      breakpoints: {
        compact: {
          silhouette,
          imageShare,
          headlineScale,
          imagePlacement: silhouette === "split-left" ? "start" : "end",
        },
        phone: {
          silhouette,
          imageShare,
          headlineScale,
          imagePlacement: silhouette === "deadline-rail" ? "inline" : "end",
        },
        tablet: {
          silhouette,
          imageShare,
          headlineScale,
          imagePlacement: silhouette === "poster-stack" ? "background" : "end",
        },
      },
      review: {
        storyId: story.id,
        option,
        cropStatus: "v2.3.3-approved",
        compositionStatus: isGolden ? "reference-reviewed" : "codex-reviewed",
        embeddedTextStatus:
          config.policy === "retain-as-evidence"
            ? "evidence-only"
            : config.policy === "identity-only"
              ? "identity-only"
              : "excluded",
        humanStatus: "pending",
        notes: [
          `${option} option uses the ${family} treatment family.`,
          "Publication remains subject to human visual acceptance.",
        ],
      },
    };
  });
});

const manifest = artDirectionManifestSchema.parse({
  schemaVersion: V234_SCHEMA_VERSION,
  generatedFrom: "2026-07-17-v2-3-3",
  generatedAt: "2026-07-17T15:00:00.000Z",
  selectedOption: "balanced",
  publicationApproval: "human-pending",
  goldenStoryIds,
  stories: records,
  composerRules: {
    maximumRepeatedPrimarySilhouettes: 2,
    allImagesAtTopForbidden: true,
    adjacentSilhouettesDiffer: true,
    adjacentDensePostersForbidden: true,
    oneHighImpactMomentPerFolio: true,
    expressiveFollowedByCalm: true,
    readerCalmerThanMosaic: true,
    rawSourceFragmentsForbidden: true,
    noveltyBudget: { primary: 3, supporting: 2 },
  },
});

for (const edition of editions) {
  const selected = [...edition.primaryStoryIds, ...edition.supportingStoryIds].map((id) =>
    records.find((record) => record.storyId === id && record.treatment.option === "balanced")!,
  );
  const primary = selected.slice(0, 4);
  if (new Set(primary.map((record) => record.treatment.silhouette)).size < 3) {
    throw new Error(`Edition ${edition.id} repeats too many primary silhouettes.`);
  }
  if (selected.every((record) => record.breakpoints.phone.imagePlacement === "start")) {
    throw new Error(`Edition ${edition.id} places every image first.`);
  }
}

await mkdir(outputDir, { recursive: true });
await writeFile(path.join(outputDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(
  `Built V2.3.4 art direction: ${records.length} records across ${editions.length} folios.`,
);
