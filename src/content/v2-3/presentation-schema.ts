import { z } from "zod";

export const V23_SCHEMA_VERSION = "2.3.0" as const;

export const contentKindSchema = z.enum([
  "opportunity",
  "event",
  "achievement",
  "partnership",
  "research",
  "explainer",
  "profile",
  "developing-news",
  "culture",
  "career-guidance",
  "competition",
]);

export const evidenceModeSchema = z.enum([
  "announcement",
  "official-record",
  "research",
  "documentary",
  "comparison",
  "analysis",
]);

const scoreSchema = z.number().min(0).max(1);

export const editorialIntentSchema = z.object({
  contentKind: contentKindSchema,
  evidenceMode: evidenceModeSchema,
  tone: z.object({
    seriousness: scoreSchema,
    urgency: scoreSchema,
    optimism: scoreSchema,
    humanWarmth: scoreSchema,
    formality: scoreSchema,
    complexity: scoreSchema,
    uncertainty: scoreSchema,
    playfulness: scoreSchema,
  }),
  practicalNeeds: z.object({
    hasDeadline: z.boolean(),
    hasRegistration: z.boolean(),
    hasLocation: z.boolean(),
    hasEligibility: z.boolean(),
    hasNamedPeople: z.boolean(),
    hasQuantitativeEvidence: z.boolean(),
    hasTimeline: z.boolean(),
    hasPrizeOrAward: z.boolean(),
  }),
  sensitivity: z.enum(["normal", "restrained", "high"]),
  readerPurpose: z.enum(["act", "understand", "compare", "remember", "verify"]),
  confidence: scoreSchema,
  manuallyReviewed: z.boolean(),
});

export const atmosphereSchema = z.enum([
  "institutional-optimism",
  "experimental-futures",
  "documentary-serious",
  "community-energy",
  "reflective-cultural",
  "practical-direction",
  "credible-achievement",
]);

export const motifFamilySchema = z.enum([
  "grid",
  "document",
  "diagram",
  "poster",
  "notebook",
  "archive",
  "route-map",
]);

export const topicThemeSchema = z.object({
  schemaVersion: z.literal(V23_SCHEMA_VERSION),
  themeId: z.string().min(1),
  topicId: z.string().min(1),
  atmosphere: atmosphereSchema,
  canvasToken: z.string().regex(/^topicTheme\./),
  primaryAccentToken: z.string().regex(/^topicTheme\./),
  secondaryAccentToken: z.string().regex(/^topicTheme\./),
  motifFamily: motifFamilySchema,
  decorativeDensity: z.enum(["minimal", "controlled", "expressive"]),
  rhythm: z.enum(["calm", "balanced", "energetic"]),
  sensitivity: z.enum(["normal", "restrained", "high"]),
  confidence: scoreSchema,
  manuallyReviewed: z.boolean(),
});

export const layoutVariantSchema = z.enum([
  "image-led-clipping",
  "text-led-coverline",
  "documentary-note",
  "blueprint-plate",
  "deadline-board",
  "achievement-record",
  "partnership-document",
  "profile-portrait",
  "timeline-strip",
  "culture-poster",
]);

export const contextualBlockSchema = z.enum([
  "event-details",
  "deadline-radar",
  "achievement-record",
  "partnership-scope",
  "evidence-summary",
  "timeline",
  "comparison",
  "uncertainties",
  "qualification-pathway",
  "people-record",
]);

export const storyPresentationSchema = z.object({
  schemaVersion: z.literal(V23_SCHEMA_VERSION),
  storyId: z.string().min(1),
  editorialIntent: editorialIntentSchema,
  layoutVariant: layoutVariantSchema,
  imageTreatment: z.enum([
    "documentary",
    "monochrome",
    "cutout",
    "full-bleed",
    "paper-plate",
    "diagrammatic",
    "text-first",
  ]),
  contextualBlock: contextualBlockSchema,
  accentToken: z.string().min(1),
  surfaceToken: z.string().regex(/^storyPresentation\./),
  focalPoint: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }),
  storyCardAssetId: z.string().min(1).optional(),
  readerHeroAssetId: z.string().min(1).optional(),
  imageSignalId: z.string().min(1).optional(),
  confidence: scoreSchema,
  manuallyReviewed: z.boolean(),
  reviewRequired: z.boolean(),
  reviewReasons: z.array(z.string().min(1)),
});

const narrativeBlockSchema = z.object({
  type: z.literal("narrative"),
  id: z.string().min(1),
  paragraphs: z.array(z.string().min(1)).min(1),
});
const headingBlockSchema = z.object({
  type: z.literal("heading"),
  id: z.string().min(1),
  text: z.string().min(1),
});
const keyFactBlockSchema = z.object({
  type: z.literal("key-fact"),
  id: z.string().min(1),
  text: z.string().min(1),
  sourceIds: z.array(z.string().min(1)).min(1),
});
const quoteBlockSchema = z.object({
  type: z.literal("quote"),
  id: z.string().min(1),
  text: z.string().min(1),
  attribution: z.string().min(1),
  sourceId: z.string().min(1),
});
const listBlock = <T extends string>(type: T) =>
  z.object({
    type: z.literal(type),
    id: z.string().min(1),
    heading: z.string().min(1),
    items: z.array(z.string().min(1)).min(1),
  });

export const storyBlockSchema = z.discriminatedUnion("type", [
  narrativeBlockSchema,
  headingBlockSchema,
  keyFactBlockSchema,
  quoteBlockSchema,
  z.object({
    type: z.literal("event-details"),
    id: z.string().min(1),
    date: z.string().nullable(),
    time: z.string().nullable(),
    venue: z.string().nullable(),
    organiser: z.string().nullable(),
    speakers: z.array(z.string()),
    price: z.string().nullable(),
  }),
  z.object({ type: z.literal("eligibility"), id: z.string().min(1), text: z.string().min(1) }),
  z.object({
    type: z.literal("registration"),
    id: z.string().min(1),
    url: z.string().url(),
    deadline: z.string().nullable(),
  }),
  listBlock("timeline"),
  listBlock("people"),
  listBlock("achievement"),
  listBlock("partnership-scope"),
  listBlock("qualification-pathway"),
  listBlock("comparison"),
  listBlock("evidence"),
  listBlock("uncertainty"),
  listBlock("next-step"),
  z.object({
    type: z.literal("source-record"),
    id: z.string().min(1),
    sourceIds: z.array(z.string().min(1)).min(1),
  }),
]);

export const storyBlocksSchema = z.array(storyBlockSchema).min(1);

export const imageSignalSchema = z.object({
  schemaVersion: z.literal(V23_SCHEMA_VERSION),
  imageId: z.string().min(1),
  dominantCandidate: z.object({
    r: z.number().int().min(0).max(255),
    g: z.number().int().min(0).max(255),
    b: z.number().int().min(0).max(255),
  }),
  oklch: z.object({ l: scoreSchema, c: z.number().min(0).max(0.5), h: z.number().min(0).max(360) }),
  perceptualLightness: scoreSchema,
  chroma: z.number().min(0).max(0.5),
  contrastEstimate: z.number().min(0),
  temperature: z.enum(["warm", "cool", "neutral"]),
  orientation: z.enum(["portrait", "landscape", "square"]),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  focalPoint: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }),
  embeddedTextRisk: z.enum(["low", "unknown", "high"]),
  visualComplexity: z.enum(["low", "medium", "high"]),
  mediaType: z.enum(["documentary", "archive", "illustration", "screenshot", "graphic"]),
  permittedTreatments: z
    .array(
      z.enum([
        "documentary",
        "monochrome",
        "cutout",
        "full-bleed",
        "paper-plate",
        "diagrammatic",
        "text-first",
      ]),
    )
    .min(1),
  lowResolution: z.boolean(),
  sensitivityConcern: z.boolean(),
});

export const compositionSlotSchema = z.object({
  storyId: z.string().min(1),
  variant: layoutVariantSchema,
  weight: z.enum(["primary", "supporting"]),
  imageWeight: z.enum(["image-led", "balanced", "text-led"]),
  motifFamily: motifFamilySchema,
  dominantSaturation: z.boolean(),
});

export const folioCompositionSchema = z.object({
  schemaVersion: z.literal(V23_SCHEMA_VERSION),
  editionId: z.string().min(1),
  topicId: z.string().min(1),
  slots: z.array(compositionSlotSchema).length(6),
  diagnostics: z.array(z.string()),
  reviewRequired: z.boolean(),
});

export const presentationManifestSchema = z.object({
  schemaVersion: z.literal(V23_SCHEMA_VERSION),
  generatedFrom: z.literal("2026-07-16-university-v2-2"),
  generatedAt: z.string().datetime({ offset: true }),
  topicThemes: z.array(topicThemeSchema).min(1),
  stories: z.array(storyPresentationSchema).min(1),
  storyBlocks: z.record(z.string(), storyBlocksSchema),
  compositions: z.array(folioCompositionSchema).min(1),
});

const topicThemeOverrideSchema = z.object({
  atmosphere: atmosphereSchema.optional(),
  canvasToken: z
    .string()
    .regex(/^topicTheme\./)
    .optional(),
  primaryAccentToken: z
    .string()
    .regex(/^topicTheme\./)
    .optional(),
  secondaryAccentToken: z
    .string()
    .regex(/^topicTheme\./)
    .optional(),
  motifFamily: motifFamilySchema.optional(),
  decorativeDensity: z.enum(["minimal", "controlled", "expressive"]).optional(),
  rhythm: z.enum(["calm", "balanced", "energetic"]).optional(),
  sensitivity: z.enum(["normal", "restrained", "high"]).optional(),
  confidence: scoreSchema.optional(),
  manuallyReviewed: z.boolean().optional(),
});

const storyOverrideSchema = z.object({
  contentKind: contentKindSchema.optional(),
  evidenceMode: evidenceModeSchema.optional(),
  sensitivity: z.enum(["normal", "restrained", "high"]).optional(),
  layoutVariant: layoutVariantSchema.optional(),
  imageTreatment: z
    .enum([
      "documentary",
      "monochrome",
      "cutout",
      "full-bleed",
      "paper-plate",
      "diagrammatic",
      "text-first",
    ])
    .optional(),
  contextualBlock: contextualBlockSchema.optional(),
  accentToken: z.string().min(1).optional(),
  surfaceToken: z
    .string()
    .regex(/^storyPresentation\./)
    .optional(),
  focalPoint: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }).optional(),
  storyCardAssetId: z.string().min(1).optional(),
  readerHeroAssetId: z.string().min(1).optional(),
  confidence: scoreSchema.optional(),
  manuallyReviewed: z.boolean().optional(),
  reviewRequired: z.boolean().optional(),
  reviewReasons: z.array(z.string().min(1)).optional(),
});

export const editorialOverridesSchema = z.object({
  topicThemes: z.record(z.string(), topicThemeOverrideSchema),
  stories: z.record(z.string(), storyOverrideSchema),
});

export type ContentKind = z.infer<typeof contentKindSchema>;
export type EditorialIntent = z.infer<typeof editorialIntentSchema>;
export type TopicTheme = z.infer<typeof topicThemeSchema>;
export type LayoutVariant = z.infer<typeof layoutVariantSchema>;
export type StoryPresentationV23 = z.infer<typeof storyPresentationSchema>;
export type StoryBlock = z.infer<typeof storyBlockSchema>;
export type ImageSignal = z.infer<typeof imageSignalSchema>;
export type FolioComposition = z.infer<typeof folioCompositionSchema>;
export type PresentationManifest = z.infer<typeof presentationManifestSchema>;
export type EditorialOverrides = z.infer<typeof editorialOverridesSchema>;
