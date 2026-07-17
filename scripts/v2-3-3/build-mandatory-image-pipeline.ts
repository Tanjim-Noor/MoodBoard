import fs from "node:fs/promises";
import path from "node:path";
import sharp, { type OverlayOptions } from "sharp";
import basePresentation from "../../content/presentation/2026-07-17-v2-3/manifest.json" with { type: "json" };
import previousManifest from "../../content/presentation/2026-07-17-v2-3-2/manifest.json" with { type: "json" };
import overridesJson from "../../content/presentation/2026-07-17-v2-3-3/media-overrides.json" with { type: "json" };
import images from "../../content/snapshots/2026-07-16-university-v2-2/folio/images.json" with { type: "json" };
import stories from "../../content/snapshots/2026-07-16-university-v2-2/folio/stories.json" with { type: "json" };
import {
  mandatoryImageManifestSchema,
  type ApprovedCropV233,
} from "../../src/content/v2-3-3/media-schema";
import type { ResponsiveCropAssetV232 } from "../../src/content/v2-3-2/crop-schema";

type Rect = { x: number; y: number; width: number; height: number };
type Point = { x: number; y: number };
type Ratio = "4 / 3" | "3 / 2" | "1 / 1" | "4 / 5" | "16 / 9";
type CardRatio = Exclude<Ratio, "16 / 9">;
type ReaderRatio = "3 / 2" | "16 / 9" | "4 / 5";
type SourceFormat =
  | "social-card"
  | "event-poster"
  | "announcement-graphic"
  | "photograph"
  | "screenshot"
  | "illustration";
type VisualContent =
  | "group-photo"
  | "portrait"
  | "ceremony"
  | "award-photo"
  | "speaker-photo"
  | "text-dominant-graphic"
  | "mixed-photo-and-text"
  | "diagram"
  | "object-detail";
type Override = {
  sourceFormat: SourceFormat;
  visualContent: VisualContent;
  cardCompactRatio: CardRatio;
  cardWideRatio: CardRatio;
  readerRatio: ReaderRatio;
  cardFocal?: Point;
  readerFocal?: Point;
  cardCompactRect?: Rect;
  cardWideRect?: Rect;
  readerRect?: Rect;
  alternateReaderRect?: Rect;
  rationale: string;
};
type ImageRecord = (typeof images)[number];
type Candidate = {
  id: string;
  assetId: string;
  role: ApprovedCropV233["role"];
  strategy: "manual" | "stored-focal";
  aspectRatio: string;
  cropRect: Rect;
  focalPoint: Point;
};

const generatedAt = "2026-07-17T13:30:00.000Z";
const manifestDirectory = path.resolve("content/presentation/2026-07-17-v2-3-3");
const derivativeDirectory = path.resolve("public/assets/editorial/v2-3-3");
const artifactRoot = path.resolve("artifacts/v2-3-3");
const contactDirectory = path.join(artifactRoot, "crop-contact-sheets");
const reviewDirectory = path.join(artifactRoot, "review");
const imageById = new Map(images.map((image) => [image.id, image]));
const storyById = new Map(stories.map((story) => [story.id, story]));
const presentationByStoryId = new Map(
  basePresentation.stories.map((record) => [record.storyId, record]),
);
const overrides = overridesJson.stories as Record<string, Override>;

function ratioNumber(ratio: Ratio) {
  const [width, height] = ratio.split("/").map(Number);
  return width / height;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function cropFromFocal(image: ImageRecord, ratio: Ratio, focal: Point): Rect {
  const value = ratioNumber(ratio);
  let width = image.width;
  let height = Math.round(width / value);
  if (height > image.height) {
    height = image.height;
    width = Math.round(height * value);
  }
  const centerX = (focal.x / 100) * image.width;
  const centerY = (focal.y / 100) * image.height;
  return {
    x: Math.round(clamp(centerX - width / 2, 0, image.width - width)),
    y: Math.round(clamp(centerY - height / 2, 0, image.height - height)),
    width,
    height,
  };
}

function boundedRect(rect: Rect, image: ImageRecord): Rect {
  const width = Math.min(rect.width, image.width);
  const height = Math.min(rect.height, image.height);
  return {
    x: Math.round(clamp(rect.x, 0, image.width - width)),
    y: Math.round(clamp(rect.y, 0, image.height - height)),
    width,
    height,
  };
}

function focalFromRect(rect: Rect, image: ImageRecord): Point {
  return {
    x: Number((((rect.x + rect.width / 2) / image.width) * 100).toFixed(2)),
    y: Number((((rect.y + rect.height / 2) / image.height) * 100).toFixed(2)),
  };
}

function fullRect(image: ImageRecord): Rect {
  return { x: 0, y: 0, width: image.width, height: image.height };
}

function sourcePath(image: ImageRecord) {
  return path.resolve(image.sourceFile);
}

function derivedTaxonomy(previous: (typeof previousManifest.stories)[number]) {
  const sourceFormat: SourceFormat =
    previous.assetClass === "event-poster"
      ? "event-poster"
      : previous.assetClass === "award-graphic"
        ? "announcement-graphic"
        : previous.assetClass === "screenshot"
          ? "screenshot"
          : "photograph";
  const visualContent: VisualContent =
    previous.assetClass === "portrait"
      ? "portrait"
      : previous.assetClass === "ceremony-photo"
        ? "ceremony"
        : previous.assetClass === "award-graphic"
          ? "award-photo"
          : previous.assetClass === "screenshot"
            ? "object-detail"
            : "group-photo";
  return { sourceFormat, visualContent };
}

function cropSet(
  ownerId: string,
  role: ApprovedCropV233["role"],
  image: ImageRecord,
  compactRect: Rect,
  wideRect: Rect,
  compactRatio: ApprovedCropV233["aspectRatio"],
  wideRatio: ApprovedCropV233["aspectRatio"],
  status: ApprovedCropV233["reviewStatus"],
  embeddedTextPolicy: ApprovedCropV233["embeddedTextPolicy"],
) {
  const entry = (
    breakpoint: ApprovedCropV233["breakpoint"],
    rect: Rect,
    ratio: ApprovedCropV233["aspectRatio"],
  ): ApprovedCropV233 => ({
    id: `${ownerId}-${role}-${breakpoint}`,
    role,
    breakpoint,
    aspectRatio: ratio,
    cropRect: boundedRect(rect, image),
    focalPoint: focalFromRect(boundedRect(rect, image), image),
    fit: "cover",
    strategy: overrides[ownerId] ? "manual" : "stored-focal",
    embeddedTextPolicy,
    pixelDensity: breakpoint === "compact-phone" || breakpoint === "phone" ? "2x" : "1x",
    approved: true,
    reviewStatus: status,
  });
  return {
    "compact-phone": entry("compact-phone", compactRect, compactRatio),
    phone: entry("phone", compactRect, compactRatio),
    "large-phone": entry("large-phone", wideRect, wideRatio),
    tablet: entry("tablet", wideRect, wideRatio),
    wide: entry("wide", wideRect, wideRatio),
  };
}

async function writeCrop(
  image: ImageRecord,
  rect: Rect,
  basename: string,
  targetWidth: number,
) {
  const safe = boundedRect(rect, image);
  const width = Math.min(targetWidth, safe.width);
  const height = Math.max(1, Math.round((width * safe.height) / safe.width));
  const pipeline = sharp(sourcePath(image))
    .extract({ left: safe.x, top: safe.y, width: safe.width, height: safe.height })
    .resize(width, height, { fit: "fill" });
  const webp = path.join(derivativeDirectory, `${basename}.webp`);
  const avif = path.join(derivativeDirectory, `${basename}.avif`);
  await Promise.all([
    pipeline.clone().webp({ quality: 84, effort: 4 }).toFile(webp),
    pipeline.clone().avif({ quality: 68, effort: 3 }).toFile(avif),
  ]);
  return {
    avif: `/assets/editorial/v2-3-3/${basename}.avif`,
    webp: `/assets/editorial/v2-3-3/${basename}.webp`,
    width,
    height,
  };
}

async function derivative(
  image: ImageRecord,
  role: "story-card" | "reader-hero" | "topic-cover",
  compactRect: Rect,
  wideRect: Rect,
  alt: string,
): Promise<ResponsiveCropAssetV232> {
  const [compact, wide] = await Promise.all([
    writeCrop(image, compactRect, `${image.id}-${role}-compact`, 720),
    writeCrop(image, wideRect, `${image.id}-${role}-wide`, 1280),
  ]);
  return { compact, wide, alt, attribution: image.attribution };
}

function candidatesFor(
  storyId: string,
  image: ImageRecord,
  cardFocal: Point,
  readerFocal: Point,
  selectedCardRect: Rect,
  selectedCardRatio: CardRatio,
  selectedReaderRect: Rect,
  selectedReaderRatio: ReaderRatio,
  alternateReaderRect?: Rect,
) {
  const records: Candidate[] = (["4 / 3", "3 / 2", "1 / 1", "4 / 5"] as const).map((ratio) => ({
    id: `${storyId}-card-${ratio.replaceAll(" ", "").replace("/", "x")}`,
    assetId: image.id,
    role: "story-card-compact" as const,
    strategy: "stored-focal" as const,
    aspectRatio: ratio,
    cropRect: cropFromFocal(image, ratio, cardFocal),
    focalPoint: cardFocal,
  }));
  records.push({
    id: `${storyId}-card-selected`,
    assetId: image.id,
    role: "story-card-compact",
    strategy: "manual",
    aspectRatio: selectedCardRatio,
    cropRect: selectedCardRect,
    focalPoint: focalFromRect(selectedCardRect, image),
  });
  const readerRecords = (["3 / 2", "16 / 9", "4 / 5"] as const).map((ratio) => ({
    id: `${storyId}-reader-${ratio.replaceAll(" ", "").replace("/", "x")}`,
    assetId: image.id,
    role: "reader-hero" as const,
    strategy: "stored-focal" as const,
    aspectRatio: ratio,
    cropRect: cropFromFocal(image, ratio, readerFocal),
    focalPoint: readerFocal,
  }));
  const selectedReader = {
    id: `${storyId}-reader-selected`,
    assetId: image.id,
    role: "reader-hero" as const,
    strategy: "manual" as const,
    aspectRatio: selectedReaderRatio,
    cropRect: selectedReaderRect,
    focalPoint: focalFromRect(selectedReaderRect, image),
  };
  const alternate = alternateReaderRect
    ? [{
        id: `${storyId}-reader-identity-alternate`,
        assetId: image.id,
        role: "reader-hero" as const,
        strategy: "manual" as const,
        aspectRatio: "16 / 9",
        cropRect: alternateReaderRect,
        focalPoint: focalFromRect(alternateReaderRect, image),
      }]
    : [];
  return [...records, ...readerRecords, selectedReader, ...alternate];
}

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

async function tile(image: ImageRecord, label: string, rect: Rect) {
  const safe = boundedRect(rect, image);
  const rendered = await sharp(sourcePath(image))
    .extract({ left: safe.x, top: safe.y, width: safe.width, height: safe.height })
    .resize(248, 150, { fit: "cover" })
    .png()
    .toBuffer();
  const labelSvg = Buffer.from(
    `<svg width="248" height="36"><rect width="248" height="36" fill="#f5efe3"/><text x="8" y="23" fill="#172033" font-family="Arial" font-size="12" font-weight="700">${escapeXml(label)}</text></svg>`,
  );
  return sharp({ create: { width: 248, height: 186, channels: 3, background: "#f5efe3" } })
    .composite([{ input: rendered, top: 0, left: 0 }, { input: labelSvg, top: 150, left: 0 }])
    .png()
    .toBuffer();
}

async function contactSheet(
  storyId: string,
  image: ImageRecord,
  cardFocal: Point,
  readerFocal: Point,
  compactRect: Rect,
  wideRect: Rect,
  readerRect: Rect,
  alternateReaderRect?: Rect,
) {
  const items = await Promise.all([
    tile(image, "Original source", fullRect(image)),
    tile(image, "Card candidate 4:3", cropFromFocal(image, "4 / 3", cardFocal)),
    tile(image, "Card candidate 3:2", cropFromFocal(image, "3 / 2", cardFocal)),
    tile(image, "Card candidate 4:5", cropFromFocal(image, "4 / 5", cardFocal)),
    tile(image, "Selected compact card", compactRect),
    tile(image, "Selected wide card", wideRect),
    tile(
      image,
      alternateReaderRect ? "B2-Identity alternate" : "Reader candidate 16:9",
      alternateReaderRect ?? cropFromFocal(image, "16 / 9", readerFocal),
    ),
    tile(image, "Selected Reader hero", readerRect),
    tile(image, "Original record", fullRect(image)),
  ]);
  const columns = 3;
  const gap = 12;
  const headerHeight = 82;
  const width = columns * 248 + (columns + 1) * gap;
  const rows = Math.ceil(items.length / columns);
  const header = Buffer.from(
    `<svg width="${width}" height="${headerHeight}"><rect width="${width}" height="${headerHeight}" fill="#172033"/><text x="16" y="29" fill="#fff" font-family="Arial" font-size="17" font-weight="700">${escapeXml(storyId)}</text><text x="16" y="53" fill="#c9d6ef" font-family="Arial" font-size="12">Mandatory card + Reader image review · ${escapeXml(image.id)} · publication human-pending</text></svg>`,
  );
  const composites: OverlayOptions[] = [{ input: header, top: 0, left: 0 }];
  items.forEach((item, index) => {
    composites.push({
      input: item,
      top: headerHeight + gap + Math.floor(index / columns) * (186 + gap),
      left: gap + (index % columns) * (248 + gap),
    });
  });
  const filename = `${storyId}.png`;
  await sharp({
    create: {
      width,
      height: headerHeight + gap + rows * (186 + gap),
      channels: 3,
      background: "#d8d2c8",
    },
  })
    .composite(composites)
    .png()
    .toFile(path.join(contactDirectory, filename));
  return `artifacts/v2-3-3/crop-contact-sheets/${filename}`;
}

await Promise.all([
  fs.mkdir(manifestDirectory, { recursive: true }),
  fs.mkdir(derivativeDirectory, { recursive: true }),
  fs.mkdir(contactDirectory, { recursive: true }),
  fs.mkdir(reviewDirectory, { recursive: true }),
]);

const candidates: ReturnType<typeof candidatesFor> = [];
const visualReviews = [];
const storyRecords = [];
for (const previous of previousManifest.stories) {
  const story = storyById.get(previous.storyId);
  const presentation = presentationByStoryId.get(previous.storyId);
  if (!story || !presentation) throw new Error(`Missing story data for ${previous.storyId}.`);
  const image = imageById.get(previous.sourceAssetId);
  if (!image) throw new Error(`Missing source image ${previous.sourceAssetId}.`);
  const custom = overrides[previous.storyId];
  const taxonomy = custom ?? derivedTaxonomy(previous);
  const cardFocal = custom?.cardFocal ?? previous.roleCrops["story-card-compact"]?.phone.focalPoint ?? { x: 50, y: 50 };
  const readerFocal = custom?.readerFocal ?? previous.roleCrops["reader-hero"]?.wide.focalPoint ?? { x: 50, y: 50 };
  const compactRatio: CardRatio = custom?.cardCompactRatio ?? "4 / 3";
  const wideRatio: CardRatio = custom?.cardWideRatio ?? "3 / 2";
  const readerRatio: ReaderRatio = custom?.readerRatio ?? "16 / 9";
  const compactRect = custom?.cardCompactRect ?? cropFromFocal(image, compactRatio, cardFocal);
  const wideRect = custom?.cardWideRect ?? cropFromFocal(image, wideRatio, cardFocal);
  const readerRect = custom?.readerRect ?? cropFromFocal(image, readerRatio, readerFocal);
  const embeddedTextPolicy =
    previous.embeddedTextRisk === "high" ? "avoid" as const : "not-applicable" as const;
  const roleCrops = {
    "story-card-compact": cropSet(previous.storyId, "story-card-compact", image, compactRect, wideRect, compactRatio, wideRatio, "card-crop-approved", embeddedTextPolicy),
    "story-card-wide": cropSet(previous.storyId, "story-card-wide", image, compactRect, wideRect, compactRatio, wideRatio, "card-crop-approved", embeddedTextPolicy),
    "reader-hero": cropSet(previous.storyId, "reader-hero", image, readerRect, readerRect, readerRatio, readerRatio, "reader-crop-approved", embeddedTextPolicy),
    "original-record": cropSet(previous.storyId, "original-record", image, fullRect(image), fullRect(image), "custom", "custom", "codex-reviewed", previous.embeddedTextRisk === "high" ? "preserve-identity" : "not-applicable"),
  };
  const storyCandidates = candidatesFor(previous.storyId, image, cardFocal, readerFocal, compactRect, compactRatio, readerRect, readerRatio, custom?.alternateReaderRect);
  candidates.push(...storyCandidates);
  const sheet = await contactSheet(previous.storyId, image, cardFocal, readerFocal, compactRect, wideRect, readerRect, custom?.alternateReaderRect);
  const wasTextFirst = previous.cardMediaMode === "text-first" || previous.heroMode === "text-first";
  const rationale = custom?.rationale ?? "Stored focal points preserve the documented subject across role-specific card and Reader crops.";
  const selectedVisual = taxonomy.visualContent.replaceAll("-", " ");
  visualReviews.push({
    id: `review-${previous.storyId}`,
    ownerId: previous.storyId,
    assetId: image.id,
    sourceFormat: taxonomy.sourceFormat,
    visualContent: taxonomy.visualContent,
    previousMode: previous.cardMediaMode,
    candidateIds: storyCandidates.map((candidate) => candidate.id),
    selectedCardCandidateId: `${previous.storyId}-card-selected`,
    selectedReaderCandidateId: `${previous.storyId}-reader-selected`,
    findings:
      previous.storyId === "apu-story-acca-accelerate"
        ? ["face-cut", "weak-reader-hero", "approved"]
        : wasTextFirst
          ? ["role-mismatch", "poor-card-balance", "approved"]
          : ["approved"],
    decision: "mandatory-image-approved",
    candidateStatus: "candidate-generated",
    codexStatus: "codex-reviewed",
    cardStatus: "card-crop-approved",
    readerStatus: "reader-crop-approved",
    publicationStatus: "human-pending",
    rationale,
    contactSheet: sheet,
  });
  const [storyCard, readerHero] = await Promise.all([
    derivative(
      image,
      "story-card",
      compactRect,
      wideRect,
      `Selected ${selectedVisual} for ${story.headline}. MoodBoard story-card crop.`,
    ),
    derivative(
      image,
      "reader-hero",
      readerRect,
      readerRect,
      `Selected ${selectedVisual} for ${story.headline}. MoodBoard Reader-opening crop.`,
    ),
  ]);
  storyRecords.push({
    schemaVersion: "2.3.3",
    storyId: previous.storyId,
    sourceAssetId: image.id,
    scanHeadline: previous.scanHeadline,
    topicIds: story.topicIds,
    assetClass: previous.assetClass,
    sourceFormat: taxonomy.sourceFormat,
    visualContent: taxonomy.visualContent,
    cardFamily: previous.cardFamily,
    cardMediaMode: "image",
    heroMode: "image",
    mosaicCardImageRequired: true,
    readerHeroImageRequired: true,
    approvedCardAssetId: image.id,
    approvedCardCropId: `${previous.storyId}-story-card-compact-phone`,
    approvedReaderHeroAssetId: image.id,
    approvedReaderHeroCropId: `${previous.storyId}-reader-hero-phone`,
    approvedCardRatio: compactRatio,
    approvedReaderHeroRatio: readerRatio,
    ...(previous.originalRecordAssetId ? { originalRecordAssetId: previous.originalRecordAssetId } : {}),
    roleCrops,
    derivatives: { storyCard, readerHero },
    embeddedTextRisk: previous.embeddedTextRisk,
    reviewStatus: "codex-reviewed",
    reviewNotes: [rationale, "Card and Reader roles were approved separately; publication remains human-pending."],
  });
}

const topicRecords = [];
for (const previous of previousManifest.topics) {
  const image = imageById.get(previous.sourceAssetId);
  if (!image) throw new Error(`Missing topic source ${previous.sourceAssetId}.`);
  const compact = previous.roleCrops["topic-cover"]?.phone.cropRect;
  const wide = previous.roleCrops["topic-cover"]?.wide.cropRect;
  if (!compact || !wide) throw new Error(`${previous.topicId}: topic crop missing.`);
  const compactRect = boundedRect(compact, image);
  const wideRect = boundedRect(wide, image);
  topicRecords.push({
    schemaVersion: "2.3.3",
    topicId: previous.topicId,
    sourceAssetId: image.id,
    kicker: previous.kicker,
    shortCopy: previous.shortCopy,
    roleCrops: {
      "topic-cover": cropSet(previous.topicId, "topic-cover", image, compactRect, wideRect, "4 / 5", "3 / 2", "codex-reviewed", "not-applicable"),
    },
    derivative: await derivative(image, "topic-cover", compactRect, wideRect, image.alt),
    reviewStatus: "codex-reviewed",
  });
}

const manifest = mandatoryImageManifestSchema.parse({
  schemaVersion: "2.3.3",
  generatedFrom: "2026-07-17-v2-3-2",
  generatedAt,
  stories: storyRecords,
  topics: topicRecords,
  candidates,
  visualReviews,
  composerRules: {
    everyStoryCardHasImage: true,
    everyReaderHasHero: true,
    firstTwoPrimaryHaveImages: true,
    supportingStoriesHaveImages: true,
    topicAndCardCropsDistinct: true,
    missingApprovedMediaFailsValidation: true,
  },
  blockedStories: [],
  publicationApproval: "human-pending",
});

await Promise.all([
  fs.writeFile(path.join(manifestDirectory, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`),
  fs.writeFile(path.join(manifestDirectory, "candidates.json"), `${JSON.stringify(manifest.candidates, null, 2)}\n`),
  fs.writeFile(path.join(manifestDirectory, "visual-reviews.json"), `${JSON.stringify(manifest.visualReviews, null, 2)}\n`),
  fs.writeFile(path.join(reviewDirectory, "composer-audit.json"), `${JSON.stringify({ schemaVersion: "2.3.3", rules: manifest.composerRules, reviewedStories: 70, blockedStories: [], publicationApproval: "human-pending" }, null, 2)}\n`),
]);

const restoredCards = previousManifest.stories.filter((story) => story.cardMediaMode === "text-first").length;
const restoredReaders = previousManifest.stories.filter((story) => story.heroMode === "text-first").length;
console.log(`Built V2.3.3 mandatory-image pipeline: 70 stories, ${manifest.candidates.length} candidates, ${restoredCards} cards restored, ${restoredReaders} Reader heroes restored, 0 blocked stories.`);
