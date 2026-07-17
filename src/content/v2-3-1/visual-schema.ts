import { z } from "zod";

export const V231_SCHEMA_VERSION = "2.3.1" as const;

export const assetClassSchema = z.enum([
  "documentary-photo",
  "portrait",
  "ceremony-photo",
  "event-poster",
  "award-graphic",
  "screenshot",
  "diagram",
  "illustration",
  "logo-mark",
  "archive-photo",
]);

export const roleCropSchema = z.object({
  aspectRatio: z.string().min(1),
  focalPoint: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }),
  fit: z.enum(["cover", "contain"]),
  reviewStatus: z.enum(["manual", "automatic", "pending"]),
});

export const storyVisualSchema = z.object({
  schemaVersion: z.literal(V231_SCHEMA_VERSION),
  storyId: z.string().min(1),
  scanHeadline: z.string().min(1).max(96),
  assetClass: assetClassSchema,
  cardFamily: z.enum(["cover", "brief", "record", "document", "portrait"]),
  cardMediaMode: z.enum(["crop", "detail", "text-first"]),
  heroMode: z.enum(["documentary", "portrait", "editorial-pathway", "cropped-image", "text-first"]),
  originalRecordAssetId: z.string().min(1).optional(),
  cardCrop: roleCropSchema,
  readerCrop: roleCropSchema,
  embeddedTextRisk: z.enum(["low", "unknown", "high"]),
  reviewStatus: z.enum(["manual", "automatic", "pending"]),
  reviewNotes: z.array(z.string()),
});

export const topicVisualSchema = z.object({
  schemaVersion: z.literal(V231_SCHEMA_VERSION),
  topicId: z.string().min(1),
  kicker: z.string().min(1),
  shortCopy: z.string().min(1).max(180),
  coverCrop: roleCropSchema,
  reviewStatus: z.enum(["manual", "automatic", "pending"]),
});

export const visualManifestSchema = z.object({
  schemaVersion: z.literal(V231_SCHEMA_VERSION),
  generatedFrom: z.literal("2026-07-17-v2-3"),
  generatedAt: z.string().datetime({ offset: true }),
  stories: z.array(storyVisualSchema).length(70),
  topics: z.array(topicVisualSchema).length(12),
});

export type StoryVisualV231 = z.infer<typeof storyVisualSchema>;
export type TopicVisualV231 = z.infer<typeof topicVisualSchema>;
