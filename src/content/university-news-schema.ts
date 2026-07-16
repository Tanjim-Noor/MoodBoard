import { z } from "zod";

const renderedSchema = z.object({ rendered: z.string() });
const wpLinkSchema = z.object({
  href: z.string().url(),
  embeddable: z.boolean().optional(),
});

export const rawUniversityPostSchema = z
  .object({
    id: z.number().int().positive(),
    date: z.string().min(1),
    modified: z.string().min(1),
    slug: z.string().min(1),
    link: z.string().url(),
    title: renderedSchema,
    content: renderedSchema.extend({ protected: z.boolean().default(false) }),
    excerpt: renderedSchema,
    featured_media: z.number().int().positive(),
    featured_image_src: z.string().url(),
    categories: z.array(z.number().int()),
    tags: z.array(z.number().int()).default([]),
    _links: z
      .object({
        self: z.array(wpLinkSchema).optional(),
        "wp:featuredmedia": z.array(wpLinkSchema).optional(),
        attachment: z.array(wpLinkSchema).optional(),
      })
      .passthrough(),
  })
  .passthrough();

export const rawUniversityMediaSchema = z
  .object({
    id: z.number().int().positive(),
    date: z.string().optional(),
    slug: z.string().optional(),
    link: z.string().url().optional(),
    media_type: z.string().optional(),
    mime_type: z.string().optional(),
    source_url: z.string().url().optional(),
    alt_text: z.string().optional(),
    caption: renderedSchema.optional(),
    media_details: z
      .object({
        width: z.number().int().positive().optional(),
        height: z.number().int().positive().optional(),
        file: z.string().optional(),
        sizes: z.record(z.string(), z.unknown()).optional(),
      })
      .passthrough()
      .optional(),
  })
  .passthrough();

export const structuredBlockSchema = z.object({
  type: z.enum(["paragraph", "heading", "list"]),
  text: z.string().min(1),
  items: z.array(z.string().min(1)).optional(),
  links: z.array(
    z.object({
      label: z.string(),
      rawUrl: z.string(),
      canonicalUrl: z.string().url().nullable(),
    }),
  ),
});

export const universityCategorySchema = z.enum([
  "events",
  "workshops",
  "technology",
  "ai",
  "research",
  "academic",
  "careers",
  "competitions",
  "achievements",
  "partnerships",
  "community",
  "culture",
  "conferences",
  "scholarships",
  "announcements",
]);

export const mediaRightsStatusSchema = z.enum([
  "permission-required",
  "approved",
  "rejected",
  "project-owned-substitute",
]);

export const normalizedUniversityNewsSchema = z.object({
  sourceId: z.number().int().positive(),
  originalTitle: z.string().min(1),
  slug: z.string().min(1),
  publishedAt: z.string().datetime({ offset: true }),
  modifiedAt: z.string().datetime({ offset: true }),
  bodyHtml: z.string().min(1),
  bodyText: z.string().min(1),
  excerpt: z.string(),
  blocks: z.array(structuredBlockSchema),
  canonicalSourceUrl: z.string().url(),
  categoryIds: z.array(z.number().int()),
  tagIds: z.array(z.number().int()),
  primaryCategory: universityCategorySchema,
  tags: z.array(universityCategorySchema),
  links: z.array(
    z.object({
      label: z.string(),
      rawUrl: z.string(),
      canonicalUrl: z.string().url().nullable(),
      safeLinkUnwrapped: z.boolean(),
    }),
  ),
  featuredMediaId: z.number().int().positive(),
  featuredImageUrl: z.string().url(),
  featuredMediaApiUrl: z.string().url().nullable(),
  changedAfterPublication: z.boolean(),
  contentHash: z.string().regex(/^[a-f0-9]{64}$/),
});

export const universityNewsIndexItemSchema = normalizedUniversityNewsSchema
  .omit({
    bodyHtml: true,
    bodyText: true,
    excerpt: true,
    blocks: true,
    links: true,
  })
  .extend({
    wordCount: z.number().int().nonnegative(),
    externalLinks: z.array(z.string().url()),
    media: z.object({
      localFilename: z.string().nullable(),
      checksum: z
        .string()
        .regex(/^[a-f0-9]{64}$/)
        .nullable(),
      width: z.number().int().positive().nullable(),
      height: z.number().int().positive().nullable(),
      mimeType: z.string().nullable(),
      downloadStatus: z.enum(["downloaded", "failed"]),
      metadataStatus: z.enum(["api-match", "post-fallback", "image-only"]),
      sourceAlt: z.null(),
      rightsStatus: mediaRightsStatusSchema,
    }),
  });

export const extractionFailureSchema = z.object({
  sourceId: z.number().int().positive().nullable(),
  stage: z.enum(["fetch", "parse", "safelink", "media", "download", "validation"]),
  message: z.string().min(1),
  url: z.string().optional(),
});

export const extractionReportSchema = z.object({
  generatedAt: z.string().datetime({ offset: true }),
  apiEndpoints: z.array(z.string().url()).length(2),
  expectedCount: z.literal(70),
  postCount: z.number().int(),
  normalizedCount: z.number().int(),
  downloadedImageCount: z.number().int(),
  uniqueImageCount: z.number().int(),
  modifiedPostCount: z.number().int(),
  mediaApiCount: z.number().int(),
  mediaApiMatchCount: z.number().int(),
  mediaFallbackCount: z.number().int(),
  duplicateIds: z.array(z.number().int()),
  duplicateTitles: z.array(z.string()),
  duplicateHashes: z.array(z.string()),
  failures: z.array(extractionFailureSchema),
});

export type RawUniversityPost = z.infer<typeof rawUniversityPostSchema>;
export type RawUniversityMedia = z.infer<typeof rawUniversityMediaSchema>;
export type NormalizedUniversityNews = z.infer<typeof normalizedUniversityNewsSchema>;
export type UniversityNewsIndexItem = z.infer<typeof universityNewsIndexItemSchema>;
