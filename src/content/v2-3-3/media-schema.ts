import { z } from "zod";
import { assetClassSchema } from "../v2-3-1/visual-schema";
import {
  cropBreakpointSchema,
  cropCandidateSchema,
  cropRectSchema,
  imageRoleSchema,
  responsiveCropAssetSchema,
} from "../v2-3-2/crop-schema";

export const V233_SCHEMA_VERSION = "2.3.3" as const;

export const sourceFormatSchema = z.enum([
  "social-card",
  "event-poster",
  "announcement-graphic",
  "photograph",
  "screenshot",
  "illustration",
]);

export const visualContentSchema = z.enum([
  "group-photo",
  "portrait",
  "ceremony",
  "award-photo",
  "speaker-photo",
  "text-dominant-graphic",
  "mixed-photo-and-text",
  "diagram",
  "object-detail",
]);

export const cropFindingSchema = z.enum([
  "face-cut",
  "head-cut",
  "hand-cut",
  "document-cut",
  "subject-too-small",
  "wrong-subject-emphasised",
  "context-loss",
  "unreadable-embedded-text",
  "duplicate-headline-inside-image",
  "qr-code-too-small",
  "poster-too-small",
  "letterboxing",
  "blank-band",
  "upscaled",
  "role-mismatch",
  "image-as-footer",
  "poor-card-balance",
  "poor-row-balance",
  "weak-topic-crop",
  "weak-reader-hero",
  "broken-empty-media",
  "approved",
]);

export const approvedCropSchema = z.object({
  id: z.string().min(1),
  role: imageRoleSchema,
  breakpoint: cropBreakpointSchema,
  aspectRatio: z.enum(["4 / 3", "3 / 2", "1 / 1", "4 / 5", "16 / 9", "custom"]),
  cropRect: cropRectSchema,
  focalPoint: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }),
  fit: z.literal("cover"),
  strategy: z.enum(["manual", "stored-focal", "sharp-attention", "sharp-entropy", "center"]),
  embeddedTextPolicy: z.enum(["avoid", "preserve-identity", "not-applicable"]),
  pixelDensity: z.enum(["1x", "2x"]),
  approved: z.literal(true),
  reviewStatus: z.enum(["card-crop-approved", "reader-crop-approved", "codex-reviewed"]),
});

const cropSetSchema = z.object({
  "compact-phone": approvedCropSchema,
  phone: approvedCropSchema,
  "large-phone": approvedCropSchema,
  tablet: approvedCropSchema,
  wide: approvedCropSchema,
});

const roleCropMapSchema = z.partialRecord(imageRoleSchema, cropSetSchema);

export const mandatoryStoryMediaSchema = z.object({
  schemaVersion: z.literal(V233_SCHEMA_VERSION),
  storyId: z.string().min(1),
  sourceAssetId: z.string().min(1),
  scanHeadline: z.string().min(1).max(96),
  topicIds: z.array(z.string().min(1)).min(1),
  assetClass: assetClassSchema,
  sourceFormat: sourceFormatSchema,
  visualContent: visualContentSchema,
  cardFamily: z.enum(["cover", "brief", "record", "document", "portrait"]),
  cardMediaMode: z.literal("image"),
  heroMode: z.literal("image"),
  mosaicCardImageRequired: z.literal(true),
  readerHeroImageRequired: z.literal(true),
  approvedCardAssetId: z.string().min(1),
  approvedCardCropId: z.string().min(1),
  approvedReaderHeroAssetId: z.string().min(1),
  approvedReaderHeroCropId: z.string().min(1),
  approvedCardRatio: z.enum(["4 / 3", "3 / 2", "1 / 1", "4 / 5"]),
  approvedReaderHeroRatio: z.enum(["3 / 2", "16 / 9", "4 / 5", "custom"]),
  originalRecordAssetId: z.string().min(1).optional(),
  roleCrops: roleCropMapSchema,
  derivatives: z.object({
    storyCard: responsiveCropAssetSchema,
    readerHero: responsiveCropAssetSchema,
  }),
  embeddedTextRisk: z.enum(["low", "unknown", "high"]),
  reviewStatus: z.enum(["card-crop-approved", "reader-crop-approved", "codex-reviewed"]),
  reviewNotes: z.array(z.string()).min(1),
});

export const mandatoryTopicMediaSchema = z.object({
  schemaVersion: z.literal(V233_SCHEMA_VERSION),
  topicId: z.string().min(1),
  sourceAssetId: z.string().min(1),
  kicker: z.string().min(1),
  shortCopy: z.string().min(1).max(180),
  roleCrops: roleCropMapSchema,
  derivative: responsiveCropAssetSchema,
  reviewStatus: z.literal("codex-reviewed"),
});

export const mandatoryReviewSchema = z.object({
  id: z.string().min(1),
  ownerId: z.string().min(1),
  assetId: z.string().min(1),
  sourceFormat: sourceFormatSchema,
  visualContent: visualContentSchema,
  previousMode: z.enum(["image", "crop", "text-first", "detail"]),
  candidateIds: z.array(z.string()).min(4),
  selectedCardCandidateId: z.string().min(1),
  selectedReaderCandidateId: z.string().min(1),
  findings: z.array(cropFindingSchema).min(1),
  decision: z.literal("mandatory-image-approved"),
  candidateStatus: z.literal("candidate-generated"),
  codexStatus: z.literal("codex-reviewed"),
  cardStatus: z.literal("card-crop-approved"),
  readerStatus: z.literal("reader-crop-approved"),
  publicationStatus: z.literal("human-pending"),
  rationale: z.string().min(1),
  contactSheet: z.string().startsWith("artifacts/v2-3-3/crop-contact-sheets/"),
});

export const mandatoryImageManifestSchema = z.object({
  schemaVersion: z.literal(V233_SCHEMA_VERSION),
  generatedFrom: z.literal("2026-07-17-v2-3-2"),
  generatedAt: z.string().datetime({ offset: true }),
  stories: z.array(mandatoryStoryMediaSchema).length(70),
  topics: z.array(mandatoryTopicMediaSchema).length(12),
  candidates: z.array(cropCandidateSchema),
  visualReviews: z.array(mandatoryReviewSchema).length(70),
  composerRules: z.object({
    everyStoryCardHasImage: z.literal(true),
    everyReaderHasHero: z.literal(true),
    firstTwoPrimaryHaveImages: z.literal(true),
    supportingStoriesHaveImages: z.literal(true),
    topicAndCardCropsDistinct: z.literal(true),
    missingApprovedMediaFailsValidation: z.literal(true),
  }),
  blockedStories: z.array(z.string()).length(0),
  publicationApproval: z.literal("human-pending"),
});

export type ApprovedCropV233 = z.infer<typeof approvedCropSchema>;
export type MandatoryStoryMediaV233 = z.infer<typeof mandatoryStoryMediaSchema>;
export type MandatoryTopicMediaV233 = z.infer<typeof mandatoryTopicMediaSchema>;
