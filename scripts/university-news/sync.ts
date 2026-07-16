import { writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import {
  extractionReportSchema,
  normalizedUniversityNewsSchema,
  rawUniversityMediaSchema,
  universityNewsIndexItemSchema,
  type UniversityNewsIndexItem,
} from "../../src/content/university-news-schema";
import {
  ensureDirectories,
  fetchJson,
  fetchMedia,
  fetchPosts,
  MEDIA_API,
  NEWS_API,
  normalizePost,
  PRIVATE_ROOT,
  sha256,
  TRACKED_ROOT,
  writeJson,
} from "./common";

await ensureDirectories();
const approvedCampusImageIds = new Set([11759, 11750, 11729, 11712, 11755, 11741]);
const [posts, apiMedia] = await Promise.all([fetchPosts(), fetchMedia()]);
if (posts.length !== 70) {
  throw new Error(`Completeness gate failed: expected 70 posts, received ${posts.length}.`);
}

const normalized = posts
  .map(normalizePost)
  .map((item) => normalizedUniversityNewsSchema.parse(item));
const apiMediaById = new Map(apiMedia.map((item) => [item.id, item]));
const failures: Array<{
  sourceId: number | null;
  stage: "fetch" | "parse" | "safelink" | "media" | "download" | "validation";
  message: string;
  url?: string;
}> = [];

for (const item of normalized) {
  for (const link of item.links) {
    if (link.rawUrl.includes("safelinks.protection.outlook.com") && !link.canonicalUrl) {
      failures.push({
        sourceId: item.sourceId,
        stage: "safelink",
        message: "SafeLink could not be decoded to a valid HTTP(S) destination.",
        url: link.rawUrl,
      });
    }
  }
}

function duplicateValues<T>(values: T[]): T[] {
  const seen = new Set<T>();
  const duplicates = new Set<T>();
  for (const value of values) (seen.has(value) ? duplicates : seen).add(value);
  return [...duplicates];
}

async function downloadImage(item: (typeof normalized)[number]) {
  let mediaRecord = apiMediaById.get(item.featuredMediaId);
  let metadataStatus: UniversityNewsIndexItem["media"]["metadataStatus"] = mediaRecord
    ? "api-match"
    : "image-only";
  if (!mediaRecord && item.featuredMediaApiUrl) {
    try {
      mediaRecord = rawUniversityMediaSchema.parse(await fetchJson(item.featuredMediaApiUrl));
      metadataStatus = "post-fallback";
    } catch (error) {
      failures.push({
        sourceId: item.sourceId,
        stage: "media",
        message: error instanceof Error ? error.message : String(error),
        url: item.featuredMediaApiUrl,
      });
    }
  }

  try {
    const response = await fetch(item.featuredImageUrl, {
      headers: { "User-Agent": "MoodBoard-University-News/2.2" },
    });
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    const imageMetadata = await sharp(bytes).metadata();
    const extension = imageMetadata.format === "jpeg" ? "jpg" : (imageMetadata.format ?? "bin");
    const localFilename = `${item.sourceId}-${item.featuredMediaId}.${extension}`;
    await writeFile(path.join(PRIVATE_ROOT, "media", localFilename), bytes);
    return {
      localFilename,
      checksum: sha256(bytes),
      width: imageMetadata.width ?? mediaRecord?.media_details?.width ?? null,
      height: imageMetadata.height ?? mediaRecord?.media_details?.height ?? null,
      mimeType: response.headers.get("content-type") ?? mediaRecord?.mime_type ?? null,
      downloadStatus: "downloaded" as const,
      metadataStatus,
      sourceAlt: null,
      rightsStatus: approvedCampusImageIds.has(item.sourceId)
        ? ("approved" as const)
        : ("permission-required" as const),
    };
  } catch (error) {
    failures.push({
      sourceId: item.sourceId,
      stage: "download",
      message: error instanceof Error ? error.message : String(error),
      url: item.featuredImageUrl,
    });
    return {
      localFilename: null,
      checksum: null,
      width: mediaRecord?.media_details?.width ?? null,
      height: mediaRecord?.media_details?.height ?? null,
      mimeType: mediaRecord?.mime_type ?? null,
      downloadStatus: "failed" as const,
      metadataStatus,
      sourceAlt: null,
      rightsStatus: approvedCampusImageIds.has(item.sourceId)
        ? ("approved" as const)
        : ("permission-required" as const),
    };
  }
}

const mediaResults = new Map<number, Awaited<ReturnType<typeof downloadImage>>>();
const queue = [...normalized];
const workers = Array.from({ length: 6 }, async () => {
  for (;;) {
    const item = queue.shift();
    if (!item) return;
    mediaResults.set(item.sourceId, await downloadImage(item));
  }
});
await Promise.all(workers);

const index = normalized.map((item) =>
  universityNewsIndexItemSchema.parse({
    ...item,
    wordCount: item.bodyText.split(/\s+/).filter(Boolean).length,
    externalLinks: [
      ...new Set(item.links.flatMap((link) => (link.canonicalUrl ? [link.canonicalUrl] : []))),
    ],
    media: mediaResults.get(item.sourceId),
  }),
);

await Promise.all(
  posts.flatMap((post, indexPosition) => [
    writeJson(path.join(PRIVATE_ROOT, "raw", `${post.id}.json`), post),
    writeJson(path.join(PRIVATE_ROOT, "normalized", `${post.id}.json`), normalized[indexPosition]),
  ]),
);

const report = extractionReportSchema.parse({
  generatedAt: new Date().toISOString(),
  apiEndpoints: [NEWS_API, MEDIA_API],
  expectedCount: 70,
  postCount: posts.length,
  normalizedCount: normalized.length,
  downloadedImageCount: index.filter((item) => item.media.downloadStatus === "downloaded").length,
  uniqueImageCount: new Set(posts.map((post) => post.featured_image_src)).size,
  modifiedPostCount: normalized.filter((item) => item.changedAfterPublication).length,
  mediaApiCount: apiMedia.length,
  mediaApiMatchCount: index.filter((item) => item.media.metadataStatus === "api-match").length,
  mediaFallbackCount: index.filter((item) => item.media.metadataStatus !== "api-match").length,
  duplicateIds: duplicateValues(posts.map((post) => post.id)),
  duplicateTitles: duplicateValues(normalized.map((item) => item.originalTitle)),
  duplicateHashes: duplicateValues(normalized.map((item) => item.contentHash)),
  failures,
});

const reviewedEditorialAlt = new Map<number, string>([
  [
    11759,
    "Blue-and-white Prompt to Pipeline workshop poster with the date, time, Auditorium 2 location, registration QR code, and speaker Christine Tee holding a microphone.",
  ],
  [
    11750,
    "Blue ACCA Accelerate Programme poster with the 22 July date, lunchtime schedule, Auditorium 7 location, registration QR code, and a portrait of speaker Ng Pui Nyinn.",
  ],
  [
    11729,
    "Blue congratulatory graphic showing four APU student champions holding medals and awards beside National AI Competition 2026 Engineering Category B signage.",
  ],
  [
    11712,
    "Four representatives in business attire at an APU and JET Engineering Solutions memorandum signing, with the two central representatives shaking hands and holding document folders.",
  ],
  [
    11755,
    "Green MUBA Blockchain Hackathon poster listing an online event from 26 August to 6 September, a finalist pitch at APU, a prize pool up to USD 7,000, and a registration QR code.",
  ],
  [
    11741,
    "Black-and-red TEDxAsia Pacific U Room to Breathe poster with portraits of 12 speakers, event details for 1 August 2026, and a registration QR code.",
  ],
]);

const rightsReview = {
  generatedAt: report.generatedAt,
  policy:
    "Public availability permits retrieval for review. The repository owner approved the six selected public university announcement images for the Campus edition; all other source images remain private.",
  sourceAltTextFinding:
    "All supplied APSpace media alt fields inspected through the public API were blank.",
  productionDecision:
    "Use the six selected APSpace originals as local production assets for Edition 022; retain the other 64 originals in private review storage.",
  items: index.map((item) => ({
    sourceId: item.sourceId,
    title: item.originalTitle,
    imageUrl: item.featuredImageUrl,
    mediaId: item.featuredMediaId,
    checksum: item.media.checksum,
    rightsStatus: item.media.rightsStatus,
    sourceAlt: null,
    editorialAlt: reviewedEditorialAlt.get(item.sourceId) ?? null,
    proposedUse: approvedCampusImageIds.has(item.sourceId)
      ? "Approved for the local Campus edition with source attribution and responsive derivatives."
      : "Archive review only; not selected for Edition 022.",
  })),
};

await Promise.all([
  writeJson(path.join(TRACKED_ROOT, "index.json"), index),
  writeJson(path.join(TRACKED_ROOT, "extraction-report.json"), report),
  writeJson(path.join(TRACKED_ROOT, "rights-review.json"), rightsReview),
]);

const privateManifest = {
  generatedAt: report.generatedAt,
  records: normalized.length,
  media: index.map((item) => ({ sourceId: item.sourceId, ...item.media })),
};
await writeJson(path.join(PRIVATE_ROOT, "manifest.json"), privateManifest);

console.log(
  `University news sync complete: ${report.normalizedCount} records, ${report.downloadedImageCount} images, ${report.failures.length} failures.`,
);
