import { z } from "zod";
import { newsSourceSchema, storySchema, topicSchema } from "./schema";

export const mosaicVariantSchema = z.enum([
  "technology",
  "work",
  "education",
  "explainer",
  "world-support",
  "opportunity-support",
  "culture-support",
]);

export const imageRoleSchema = z.enum(["topic-cover", "story-card", "reader-hero"]);

export const imageTreatmentSchema = z.object({
  cropRatio: z.string().min(3),
  focalPoint: z.object({
    x: z.number().min(0).max(100),
    y: z.number().min(0).max(100),
  }),
  mode: z.enum(["full-bleed", "cutout", "monochrome", "paper-plate"]),
  paperColor: z.string().min(1).optional(),
  caption: z.string().min(1).optional(),
  attributionId: z.string().min(1),
  decorativeLayers: z.array(z.string().min(1)).default([]),
});

const presentationFields = {
  storyCardAssetId: z.string().min(1),
  readerAssetId: z.string().min(1).optional(),
  accent: z.string().min(1).optional(),
  statusLabel: z.string().min(1).optional(),
  imageTreatment: imageTreatmentSchema,
};

export const storyPresentationSchema = z.discriminatedUnion("mosaicVariant", [
  z.object({ mosaicVariant: z.literal("technology"), ...presentationFields }),
  z.object({ mosaicVariant: z.literal("work"), ...presentationFields }),
  z.object({ mosaicVariant: z.literal("education"), ...presentationFields }),
  z.object({ mosaicVariant: z.literal("explainer"), ...presentationFields }),
  z.object({ mosaicVariant: z.literal("world-support"), ...presentationFields }),
  z.object({ mosaicVariant: z.literal("opportunity-support"), ...presentationFields }),
  z.object({ mosaicVariant: z.literal("culture-support"), ...presentationFields }),
]);

export const referenceStorySchema = storySchema.extend({
  presentation: storyPresentationSchema,
});

export const referenceTopicSchema = topicSchema;

const disagreementPositionSchema = z.object({
  statement: z.string().min(1),
  context: z.string().min(1),
  sourceId: z.string().min(1),
});

const interludeSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("disagreement"),
    label: z.string().min(1),
    positions: z.array(disagreementPositionSchema).length(2),
  }),
  z.object({
    type: z.literal("key-context"),
    label: z.string().min(1),
    points: z
      .array(
        z.object({
          statement: z.string().min(1),
          context: z.string().min(1),
          sourceId: z.string().min(1),
        }),
      )
      .min(2),
  }),
]);

export const referenceEditionSchema = z
  .object({
    id: z.string().min(1),
    editionNumber: z.number().int().positive(),
    section: z.string().min(1),
    date: z.string().date(),
    updatedAt: z.string().datetime({ offset: true }),
    featuredTopicId: z.string().min(1),
    title: z.string().min(1),
    framingHeadline: z.string().min(1),
    primaryStoryIds: z.array(z.string().min(1)).length(4),
    supportingStoryIds: z.array(z.string().min(1)).length(2),
    interlude: interludeSchema.optional(),
    disagreement: z
      .object({
        label: z.string().min(1),
        positions: z.array(disagreementPositionSchema).length(2),
      })
      .optional(),
    colophon: z.object({
      heading: z.string().min(1),
      storyCount: z.number().int().positive(),
      updateLabel: z.string().min(1),
      refreshNote: z.string().min(1),
    }),
  })
  .transform((edition) => ({
    ...edition,
    interlude:
      edition.interlude ??
      (edition.disagreement
        ? { type: "disagreement" as const, ...edition.disagreement }
        : (() => {
            throw new Error("Edition requires an interlude or legacy disagreement block.");
          })()),
  }));

const derivativesSchema = z.object({
  webp640: z.string().min(1),
  webp1280: z.string().min(1),
  avif640: z.string().min(1),
  avif1280: z.string().min(1),
});

export const referenceImageSchema = z.object({
  id: z.string().min(1),
  roles: z.array(imageRoleSchema).min(1),
  storyId: z.string().min(1).optional(),
  topicId: z.string().min(1).optional(),
  sourceFile: z.string().min(1),
  sourcePageUrl: z.string().url(),
  creator: z.string().min(1),
  sourceType: z.enum(["licensed-photo", "original-generated", "publisher-provided-media"]),
  derivativeFit: z.enum(["cover", "contain"]).optional(),
  ownership: z.string().min(1),
  license: z.string().min(1),
  licenseUrl: z.string().url(),
  attribution: z.string().min(1),
  retrievedAt: z.string().date(),
  modifications: z.array(z.string().min(1)),
  crop: z.string().min(1),
  focalPoint: z.object({
    x: z.number().min(0).max(100),
    y: z.number().min(0).max(100),
  }),
  alt: z.string().min(1),
  caption: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  derivatives: derivativesSchema,
});

export type MosaicVariant = z.infer<typeof mosaicVariantSchema>;
export type ImageRole = z.infer<typeof imageRoleSchema>;
export type ImageTreatment = z.infer<typeof imageTreatmentSchema>;
export type StoryPresentation = z.infer<typeof storyPresentationSchema>;
export type ReferenceStory = z.infer<typeof referenceStorySchema>;
export type ReferenceEdition = z.infer<typeof referenceEditionSchema>;
export type EditionPresentation = ReferenceEdition;
export type ReferenceImage = z.infer<typeof referenceImageSchema>;
export type ReferenceSource = z.infer<typeof newsSourceSchema>;
