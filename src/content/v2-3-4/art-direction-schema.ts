import { z } from "zod";

export const V234_SCHEMA_VERSION = "2.3.4" as const;

export const artDirectionFamilySchema = z.enum([
  "documentary-statement",
  "portrait-led-profile",
  "achievement-record",
  "qualification-pathway",
  "deadline-opportunity",
  "culture-poster",
  "technical-blueprint",
  "evidence-document",
]);

export const artDirectionOptionSchema = z.enum(["restrained", "balanced", "expressive"]);

const silhouetteSchema = z.enum([
  "split-left",
  "split-right",
  "image-band",
  "portrait-stage",
  "document-inset",
  "poster-stack",
  "blueprint-grid",
  "deadline-rail",
]);

const breakpointCompositionSchema = z.object({
  silhouette: silhouetteSchema,
  imageShare: z.enum(["30", "40", "50", "60"]),
  headlineScale: z.enum(["compact", "standard", "display"]),
  imagePlacement: z.enum(["start", "end", "inline", "background"]),
});

export const artDirectionBriefSchema = z.object({
  storyId: z.string().min(1),
  family: artDirectionFamilySchema,
  editorialGoal: z.string().min(12),
  subjectPriority: z.enum(["person", "team", "identity", "evidence", "event", "system"]),
  avoid: z.array(z.string().min(3)).min(2),
  truthConstraint: z.literal("source-faithful"),
});

export const artDirectionTreatmentSchema = z.object({
  family: artDirectionFamilySchema,
  option: artDirectionOptionSchema,
  silhouette: silhouetteSchema,
  imageTreatment: z.enum([
    "documentary-window",
    "portrait-window",
    "team-stage",
    "identity-panel",
    "poster-decomposition",
    "blueprint-window",
    "evidence-inset",
  ]),
  embeddedTextPolicy: z.enum(["exclude", "identity-only", "decompose", "retain-as-evidence"]),
  surface: z.enum(["paper", "blue-paper", "coral-paper", "lavender-paper", "ink"]),
  noveltyElements: z
    .array(z.enum(["rule", "index", "stamp", "grid", "tape", "route", "caption"]))
    .max(3),
});

export const breakpointSetSchema = z.object({
  compact: breakpointCompositionSchema,
  phone: breakpointCompositionSchema,
  tablet: breakpointCompositionSchema,
});

export const artDirectionReviewSchema = z.object({
  storyId: z.string().min(1),
  option: artDirectionOptionSchema,
  cropStatus: z.literal("v2.3.3-approved"),
  compositionStatus: z.enum(["codex-reviewed", "reference-reviewed"]),
  embeddedTextStatus: z.enum(["excluded", "identity-only", "evidence-only"]),
  humanStatus: z.literal("pending"),
  notes: z.array(z.string().min(8)).min(1),
});

export const storyArtDirectionSchema = z.object({
  schemaVersion: z.literal(V234_SCHEMA_VERSION),
  storyId: z.string().min(1),
  brief: artDirectionBriefSchema,
  treatment: artDirectionTreatmentSchema,
  breakpoints: breakpointSetSchema,
  review: artDirectionReviewSchema,
});

export const artDirectionManifestSchema = z.object({
  schemaVersion: z.literal(V234_SCHEMA_VERSION),
  generatedFrom: z.literal("2026-07-17-v2-3-3"),
  generatedAt: z.string().datetime({ offset: true }),
  selectedOption: z.literal("balanced"),
  publicationApproval: z.literal("human-pending"),
  goldenStoryIds: z.record(artDirectionFamilySchema, z.string().min(1)),
  stories: z.array(storyArtDirectionSchema).length(210),
  composerRules: z.object({
    maximumRepeatedPrimarySilhouettes: z.literal(2),
    allImagesAtTopForbidden: z.literal(true),
    adjacentSilhouettesDiffer: z.literal(true),
    adjacentDensePostersForbidden: z.literal(true),
    oneHighImpactMomentPerFolio: z.literal(true),
    expressiveFollowedByCalm: z.literal(true),
    readerCalmerThanMosaic: z.literal(true),
    rawSourceFragmentsForbidden: z.literal(true),
    noveltyBudget: z.object({ primary: z.literal(3), supporting: z.literal(2) }),
  }),
});

export type ArtDirectionFamily = z.infer<typeof artDirectionFamilySchema>;
export type ArtDirectionOption = z.infer<typeof artDirectionOptionSchema>;
export type StoryArtDirection = z.infer<typeof storyArtDirectionSchema>;
