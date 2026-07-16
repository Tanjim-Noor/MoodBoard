import { z } from "zod";

const isoDateTime = z.string().datetime({ offset: true });

export const sourceRoleSchema = z.enum([
  "official",
  "primary-document",
  "independent-reporting",
  "analysis",
  "research",
  "local-reporting",
  "expert-commentary",
]);

export const newsSourceSchema = z.object({
  id: z.string().min(1),
  publisher: z.string().min(1),
  title: z.string().min(1),
  url: z.string().url().nullable(),
  sourceRole: sourceRoleSchema,
  publishedAt: isoDateTime.optional(),
  updatedAt: isoDateTime.optional(),
  accessedAt: isoDateTime,
});

export const storyEventSchema = z.object({
  date: z.string().nullable(),
  time: z.string().nullable(),
  venue: z.string().nullable(),
  organiser: z.string().nullable(),
  speakers: z.array(z.string().min(1)),
  price: z.string().nullable(),
  eligibility: z.string().nullable(),
  deadline: z.string().nullable(),
  registrationUrl: z.string().url().nullable(),
});

export const originalLinkSchema = z.object({
  label: z.string().min(1),
  type: z.enum(["registration", "official", "social", "document", "external"]),
  url: z.string().url(),
});

export const sourceContextSchema = z.object({
  sourceId: z.number().int().positive(),
  originalTitle: z.string().min(1),
  contentHash: z.string().regex(/^[a-f0-9]{64}$/),
  verificationStatus: z.enum(["extracted", "fact-checked", "needs-review"]),
});

export const storySchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  status: z.enum(["published", "developing", "updated", "corrected"]),
  contentType: z.enum([
    "quick-update",
    "brief",
    "explainer",
    "developing-story",
    "context",
    "comparison",
    "trend-analysis",
    "conversation-topic",
    "deep-dive",
  ]),
  category: z.string().min(1),
  topicIds: z.array(z.string().min(1)).min(1),
  headline: z.string().min(10),
  standfirst: z.string().min(20),
  scanSummary: z.string().min(20),
  body: z
    .array(
      z.object({
        id: z.string().min(1),
        type: z.enum(["paragraph", "subheading"]),
        text: z.string().min(1),
      }),
    )
    .min(1),
  pullQuote: z
    .object({
      text: z.string().min(1),
      attribution: z.string().min(1),
      sourceId: z.string().min(1),
    })
    .optional(),
  keyFact: z
    .object({
      text: z.string().min(1),
      sourceIds: z.array(z.string().min(1)).min(1),
    })
    .optional(),
  whatsNext: z.array(z.string().min(1)).min(1),
  uncertainties: z.array(z.string().min(1)).min(1),
  publishedAt: isoDateTime,
  updatedAt: isoDateTime.optional(),
  readingMinutes: z.number().int().positive(),
  recommendationReasons: z.array(z.string().min(1)).min(1),
  sourceIds: z.array(z.string().min(1)).min(1),
  imageId: z.string().min(1).optional(),
  sensitiveContent: z
    .object({
      hasWarning: z.boolean(),
      warningText: z.string().min(1).optional(),
    })
    .optional(),
  correctionNote: z.string().min(1).optional(),
  readerReady: z.boolean(),
  event: storyEventSchema.optional(),
  originalLinks: z.array(originalLinkSchema).optional(),
  sourceContext: sourceContextSchema.optional(),
});

export const topicSchema = z
  .object({
    id: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string().min(1),
    framingHeadline: z.string().min(1),
    description: z.string().min(1),
    category: z.string().min(1),
    storyIds: z.array(z.string().min(1)).min(4),
    featuredStoryIds: z.array(z.string().min(1)).min(1),
    keyDisagreement: z
      .object({
        label: z.string().min(1),
        positions: z.array(z.string().min(1)).min(2),
        sourceIds: z.array(z.string().min(1)).min(2),
      })
      .optional(),
    keyContext: z
      .object({
        label: z.string().min(1),
        points: z.array(z.string().min(1)).min(2),
        sourceIds: z.array(z.string().min(1)).min(1),
      })
      .optional(),
    recommendationReason: z.string().min(1),
    heroImageId: z.string().min(1).optional(),
  })
  .refine((topic) => Boolean(topic.keyDisagreement || topic.keyContext), {
    message: "Topic requires key disagreement or key context.",
  });

export const editionSchema = z.object({
  id: z.string().min(1),
  editionNumber: z.number().int().positive(),
  section: z.string().min(1),
  date: z.string().date(),
  featuredTopicId: z.string().min(1),
  supportingStoryIds: z.array(z.string().min(1)),
  storyCount: z.number().int().positive(),
  updatedAt: isoDateTime,
  colophon: z.string().min(1),
});

export const correctionSchema = z.object({
  id: z.string().min(1),
  storyId: z.string().min(1),
  correctedAt: isoDateTime,
  note: z.string().min(1),
});

export const currentSnapshotSchema = z.object({
  snapshotId: z.string().regex(/^\d{4}-\d{2}-\d{2}(?:-[a-z0-9]+(?:-[a-z0-9]+)*)?$/),
  editionId: z.string().min(1),
});

export type Story = z.infer<typeof storySchema>;
export type NewsSource = z.infer<typeof newsSourceSchema>;
export type Topic = z.infer<typeof topicSchema>;
export type Edition = z.infer<typeof editionSchema>;
