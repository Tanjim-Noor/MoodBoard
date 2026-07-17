import { z } from "zod";
import { assetClassSchema } from "../v2-3-1/visual-schema";

export const V232_SCHEMA_VERSION = "2.3.2" as const;

export const imageRoleSchema = z.enum([
  "topic-cover",
  "story-card-compact",
  "story-card-wide",
  "reader-hero",
  "reader-supporting-figure",
  "original-record",
  "source-thumbnail",
]);

export const cropBreakpointSchema = z.enum([
  "compact-phone",
  "phone",
  "large-phone",
  "tablet",
  "wide",
]);

export const cropRectSchema = z.object({
  x: z.number().int().nonnegative(),
  y: z.number().int().nonnegative(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const cropSpecSchema = z.object({
  role: imageRoleSchema,
  breakpoint: cropBreakpointSchema,
  aspectRatio: z.string().min(3),
  cropRect: cropRectSchema,
  focalPoint: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }),
  fit: z.enum(["cover", "contain"]),
  strategy: z.enum([
    "manual",
    "stored-focal",
    "sharp-attention",
    "sharp-entropy",
    "center",
    "protected-contain",
    "text-first",
  ]),
  embeddedTextPolicy: z.enum(["avoid", "preserve", "not-applicable"]),
  pixelDensity: z.enum(["1x", "2x"]),
  approved: z.boolean(),
  reviewStatus: z.enum(["manual-approved", "engineering-approved", "automatic-approved"]),
});

const cropSetSchema = z.object({
  "compact-phone": cropSpecSchema,
  phone: cropSpecSchema,
  "large-phone": cropSpecSchema,
  tablet: cropSpecSchema,
  wide: cropSpecSchema,
});

const derivativeFileSchema = z.object({
  avif: z.string().startsWith("/assets/"),
  webp: z.string().startsWith("/assets/"),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const responsiveCropAssetSchema = z.object({
  compact: derivativeFileSchema,
  wide: derivativeFileSchema,
  alt: z.string().min(1),
  attribution: z.string().min(1),
});

export const cropCandidateSchema = z.object({
  id: z.string().min(1),
  assetId: z.string().min(1),
  role: imageRoleSchema,
  strategy: z.enum(["manual", "stored-focal", "sharp-attention", "sharp-entropy", "center"]),
  aspectRatio: z.string().min(3),
  cropRect: cropRectSchema.nullable(),
  focalPoint: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }),
});

export const visualReviewRecordSchema = z.object({
  id: z.string().min(1),
  assetId: z.string().min(1),
  ownerType: z.enum(["story", "topic"]),
  ownerId: z.string().min(1),
  assetClass: assetClassSchema,
  priority: z.enum(["P0", "P1", "P2"]),
  findings: z.array(z.string()).min(1),
  candidateIds: z.array(z.string()).min(1),
  selectedCandidateId: z.string().min(1),
  decision: z.enum(["manual-crop", "automatic-crop", "protected-text-first"]),
  engineeringStatus: z.literal("resolved"),
  publicationStatus: z.literal("human-pending"),
  reviewer: z.literal("Codex engineering review"),
  reviewedAt: z.string().datetime({ offset: true }),
  contactSheet: z.string().startsWith("artifacts/v2-3-2/crop-contact-sheets/"),
});

const roleCropMapSchema = z.partialRecord(imageRoleSchema, cropSetSchema);

export const storyCropPresentationSchema = z.object({
  schemaVersion: z.literal(V232_SCHEMA_VERSION),
  storyId: z.string().min(1),
  sourceAssetId: z.string().min(1),
  scanHeadline: z.string().min(1).max(96),
  assetClass: assetClassSchema,
  cardFamily: z.enum(["cover", "brief", "record", "document", "portrait"]),
  cardMediaMode: z.enum(["crop", "detail", "text-first"]),
  heroMode: z.enum(["documentary", "portrait", "cropped-image", "text-first"]),
  originalRecordAssetId: z.string().min(1).optional(),
  roleCrops: roleCropMapSchema,
  derivatives: z.object({
    storyCard: responsiveCropAssetSchema.optional(),
    readerHero: responsiveCropAssetSchema.optional(),
  }),
  embeddedTextRisk: z.enum(["low", "unknown", "high"]),
  reviewStatus: z.enum(["manual-approved", "engineering-approved", "automatic-approved"]),
  reviewNotes: z.array(z.string()),
});

export const topicCropPresentationSchema = z.object({
  schemaVersion: z.literal(V232_SCHEMA_VERSION),
  topicId: z.string().min(1),
  sourceAssetId: z.string().min(1),
  kicker: z.string().min(1),
  shortCopy: z.string().min(1).max(180),
  roleCrops: roleCropMapSchema,
  derivative: responsiveCropAssetSchema,
  reviewStatus: z.enum(["manual-approved", "engineering-approved", "automatic-approved"]),
});

export const cropManifestSchema = z.object({
  schemaVersion: z.literal(V232_SCHEMA_VERSION),
  generatedFrom: z.literal("2026-07-17-v2-3-1"),
  generatedAt: z.string().datetime({ offset: true }),
  stories: z.array(storyCropPresentationSchema).length(70),
  topics: z.array(topicCropPresentationSchema).length(12),
  candidates: z.array(cropCandidateSchema),
  visualReviews: z.array(visualReviewRecordSchema),
  unresolvedEngineeringReviews: z.literal(0),
  publicationApproval: z.literal("human-pending"),
});

export type CropSpecV232 = z.infer<typeof cropSpecSchema>;
export type ResponsiveCropAssetV232 = z.infer<typeof responsiveCropAssetSchema>;
export type StoryCropPresentationV232 = z.infer<typeof storyCropPresentationSchema>;
export type TopicCropPresentationV232 = z.infer<typeof topicCropPresentationSchema>;
