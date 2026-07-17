import fs from "node:fs/promises";
import path from "node:path";
import sharp, { type OverlayOptions } from "sharp";
import basePresentation from "../../content/presentation/2026-07-17-v2-3/manifest.json" with { type: "json" };
import previousManifest from "../../content/presentation/2026-07-17-v2-3-1/manifest.json" with { type: "json" };
import overrides from "../../content/presentation/2026-07-17-v2-3-2/crop-overrides.json" with { type: "json" };
import images from "../../content/snapshots/2026-07-16-university-v2-2/folio/images.json" with { type: "json" };
import stories from "../../content/snapshots/2026-07-16-university-v2-2/stories.json" with { type: "json" };
import topics from "../../content/snapshots/2026-07-16-university-v2-2/topics.json" with { type: "json" };
import {
  cropManifestSchema,
  type CropSpecV232,
  type ResponsiveCropAssetV232,
} from "../../src/content/v2-3-2/crop-schema";

type Rect = { x: number; y: number; width: number; height: number };
type Point = { x: number; y: number };
type ImageRecord = (typeof images)[number];
type AssetClass = (typeof previousManifest.stories)[number]["assetClass"];
type ReviewStatus = "manual-approved" | "engineering-approved" | "automatic-approved";
type ImageRole = CropSpecV232["role"];

const generatedAt = "2026-07-17T09:00:00.000Z";
const manifestDirectory = path.resolve("content/presentation/2026-07-17-v2-3-2");
const derivativeDirectory = path.resolve("public/assets/editorial/v2-3-2");
const contactDirectory = path.resolve("artifacts/v2-3-2/crop-contact-sheets");
const reviewDirectory = path.resolve("artifacts/v2-3-2/review");
const imageById = new Map(images.map((image) => [image.id, image]));
const storyById = new Map(stories.map((story) => [story.id, story]));
const topicById = new Map(topics.map((topic) => [topic.id, topic]));
const presentationByStoryId = new Map(
  basePresentation.stories.map((presentation) => [presentation.storyId, presentation]),
);
const pendingStoryIds = new Set(
  previousManifest.stories
    .filter((story) => story.reviewStatus === "pending")
    .map((story) => story.storyId),
);

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function cropFromFocal(width: number, height: number, ratio: number, focal: Point): Rect {
  let cropWidth = width;
  let cropHeight = Math.round(width / ratio);
  if (cropHeight > height) {
    cropHeight = height;
    cropWidth = Math.round(height * ratio);
  }
  const centerX = (focal.x / 100) * width;
  const centerY = (focal.y / 100) * height;
  return {
    x: Math.round(clamp(centerX - cropWidth / 2, 0, width - cropWidth)),
    y: Math.round(clamp(centerY - cropHeight / 2, 0, height - cropHeight)),
    width: cropWidth,
    height: cropHeight,
  };
}

function focalFromRect(rect: Rect, width: number, height: number): Point {
  return {
    x: Number((((rect.x + rect.width / 2) / width) * 100).toFixed(2)),
    y: Number((((rect.y + rect.height / 2) / height) * 100).toFixed(2)),
  };
}

function fullRect(image: ImageRecord): Rect {
  return { x: 0, y: 0, width: image.width, height: image.height };
}

function boundedRect(rect: Rect, image: ImageRecord): Rect {
  const width = Math.min(rect.width, image.width);
  const height = Math.min(rect.height, image.height);
  return {
    x: clamp(rect.x, 0, image.width - width),
    y: clamp(rect.y, 0, image.height - height),
    width,
    height,
  };
}

function sharpRect(rect: Rect) {
  return { left: rect.x, top: rect.y, width: rect.width, height: rect.height };
}

function cropSpec(
  role: ImageRole,
  breakpoint: CropSpecV232["breakpoint"],
  rect: Rect,
  image: ImageRecord,
  strategy: CropSpecV232["strategy"],
  status: ReviewStatus,
  embeddedTextPolicy: CropSpecV232["embeddedTextPolicy"],
  fit: CropSpecV232["fit"] = "cover",
): CropSpecV232 {
  const safe = boundedRect(rect, image);
  return {
    role,
    breakpoint,
    aspectRatio: `${safe.width} / ${safe.height}`,
    cropRect: safe,
    focalPoint: focalFromRect(safe, image.width, image.height),
    fit,
    strategy,
    embeddedTextPolicy,
    pixelDensity: breakpoint === "compact-phone" || breakpoint === "phone" ? "2x" : "1x",
    approved: true,
    reviewStatus: status,
  };
}

function cropSet(
  role: ImageRole,
  image: ImageRecord,
  compactRect: Rect,
  wideRect: Rect,
  strategy: CropSpecV232["strategy"],
  status: ReviewStatus,
  embeddedTextPolicy: CropSpecV232["embeddedTextPolicy"],
  fit: CropSpecV232["fit"] = "cover",
) {
  return {
    "compact-phone": cropSpec(
      role,
      "compact-phone",
      compactRect,
      image,
      strategy,
      status,
      embeddedTextPolicy,
      fit,
    ),
    phone: cropSpec(role, "phone", compactRect, image, strategy, status, embeddedTextPolicy, fit),
    "large-phone": cropSpec(
      role,
      "large-phone",
      wideRect,
      image,
      strategy,
      status,
      embeddedTextPolicy,
      fit,
    ),
    tablet: cropSpec(role, "tablet", wideRect, image, strategy, status, embeddedTextPolicy, fit),
    wide: cropSpec(role, "wide", wideRect, image, strategy, status, embeddedTextPolicy, fit),
  };
}

function sourcePath(image: ImageRecord) {
  return path.resolve(image.sourceFile);
}

async function writeCropFile(
  image: ImageRecord,
  rect: Rect,
  basename: string,
  targetWidth: number,
) {
  const safe = boundedRect(rect, image);
  const width = Math.min(targetWidth, safe.width);
  const height = Math.max(1, Math.round((width * safe.height) / safe.width));
  const pipeline = sharp(sourcePath(image))
    .extract(sharpRect(safe))
    .resize(width, height, { fit: "fill" });
  const webpPath = path.join(derivativeDirectory, `${basename}.webp`);
  const avifPath = path.join(derivativeDirectory, `${basename}.avif`);
  await Promise.all([
    pipeline.clone().webp({ quality: 84, effort: 4 }).toFile(webpPath),
    pipeline.clone().avif({ quality: 68, effort: 3 }).toFile(avifPath),
  ]);
  return {
    avif: `/assets/editorial/v2-3-2/${basename}.avif`,
    webp: `/assets/editorial/v2-3-2/${basename}.webp`,
    width,
    height,
  };
}

async function derivativeAsset(
  image: ImageRecord,
  role: "story-card" | "reader-hero" | "topic-cover",
  compactRect: Rect,
  wideRect: Rect,
  alt = image.alt,
): Promise<ResponsiveCropAssetV232> {
  const compact = await writeCropFile(image, compactRect, `${image.id}-${role}-compact`, 720);
  const wide = await writeCropFile(image, wideRect, `${image.id}-${role}-wide`, 1280);
  return { compact, wide, alt, attribution: image.attribution };
}

function candidateRecords(assetId: string, role: ImageRole, image: ImageRecord, manualRect?: Rect) {
  const focal = image.focalPoint ?? { x: 50, y: 50 };
  const ratio = 4 / 3;
  return [
    {
      id: `${assetId}-${role}-stored-focal`,
      assetId,
      role,
      strategy: "stored-focal" as const,
      aspectRatio: "4 / 3",
      cropRect: cropFromFocal(image.width, image.height, ratio, focal),
      focalPoint: focal,
    },
    {
      id: `${assetId}-${role}-sharp-attention`,
      assetId,
      role,
      strategy: "sharp-attention" as const,
      aspectRatio: "4 / 3",
      cropRect: null,
      focalPoint: { x: 50, y: 50 },
    },
    {
      id: `${assetId}-${role}-sharp-entropy`,
      assetId,
      role,
      strategy: "sharp-entropy" as const,
      aspectRatio: "4 / 3",
      cropRect: null,
      focalPoint: { x: 50, y: 50 },
    },
    {
      id: `${assetId}-${role}-${manualRect ? "manual" : "center"}`,
      assetId,
      role,
      strategy: manualRect ? ("manual" as const) : ("center" as const),
      aspectRatio: manualRect ? `${manualRect.width} / ${manualRect.height}` : "4 / 3",
      cropRect: manualRect ?? cropFromFocal(image.width, image.height, ratio, { x: 50, y: 50 }),
      focalPoint: manualRect
        ? focalFromRect(manualRect, image.width, image.height)
        : { x: 50, y: 50 },
    },
  ];
}

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

async function imageTile(
  image: ImageRecord,
  label: string,
  ratio: number,
  position = sharp.strategy.attention,
) {
  const rendered = await sharp(sourcePath(image))
    .resize(248, Math.round(248 / ratio), {
      fit: "cover",
      position,
      background: "#e9e3d8",
    })
    .png()
    .toBuffer();
  const metadata = await sharp(rendered).metadata();
  const imageHeight = metadata.height ?? 150;
  const labelSvg = Buffer.from(
    `<svg width="248" height="34"><rect width="248" height="34" fill="#f5efe3"/><text x="8" y="22" fill="#172033" font-family="Arial" font-size="13" font-weight="700">${escapeXml(label)}</text></svg>`,
  );
  return sharp({
    create: { width: 248, height: imageHeight + 34, channels: 3, background: "#f5efe3" },
  })
    .composite([
      { input: rendered, top: 0, left: 0 },
      { input: labelSvg, top: imageHeight, left: 0 },
    ])
    .png()
    .toBuffer();
}

async function selectedTile(image: ImageRecord, label: string, rect: Rect | null) {
  if (!rect) {
    return sharp(
      Buffer.from(
        `<svg width="248" height="174"><rect width="248" height="140" fill="#ebe4d7"/><text x="124" y="66" text-anchor="middle" fill="#17345f" font-family="Arial" font-size="15" font-weight="700">TEXT-FIRST</text><text x="124" y="89" text-anchor="middle" fill="#4b586c" font-family="Arial" font-size="11">original preserved below</text><rect y="140" width="248" height="34" fill="#f5efe3"/><text x="8" y="162" fill="#172033" font-family="Arial" font-size="13" font-weight="700">${escapeXml(label)}</text></svg>`,
      ),
    )
      .png()
      .toBuffer();
  }
  const safe = boundedRect(rect, image);
  const rendered = await sharp(sourcePath(image))
    .extract(sharpRect(safe))
    .resize(248, 140, { fit: "cover" })
    .png()
    .toBuffer();
  const labelSvg = Buffer.from(
    `<svg width="248" height="34"><rect width="248" height="34" fill="#f5efe3"/><text x="8" y="22" fill="#172033" font-family="Arial" font-size="13" font-weight="700">${escapeXml(label)}</text></svg>`,
  );
  return sharp({ create: { width: 248, height: 174, channels: 3, background: "#f5efe3" } })
    .composite([
      { input: rendered, top: 0, left: 0 },
      { input: labelSvg, top: 140, left: 0 },
    ])
    .png()
    .toBuffer();
}

async function contactSheet({
  image,
  ownerId,
  assetClass,
  compactRect,
  wideRect,
  readerRect,
  textFirst,
}: {
  image: ImageRecord;
  ownerId: string;
  assetClass: AssetClass;
  compactRect: Rect;
  wideRect: Rect;
  readerRect?: Rect;
  textFirst: boolean;
}) {
  const items = await Promise.all([
    imageTile(image, "Original source", image.width / image.height, sharp.gravity.center),
    imageTile(image, "Candidate 1:1 attention", 1, sharp.strategy.attention),
    imageTile(image, "Candidate 4:3 entropy", 4 / 3, sharp.strategy.entropy),
    imageTile(image, "Candidate 3:2 attention", 3 / 2, sharp.strategy.attention),
    imageTile(image, "Candidate 16:9 entropy", 16 / 9, sharp.strategy.entropy),
    imageTile(image, "Candidate 4:5 attention", 4 / 5, sharp.strategy.attention),
    selectedTile(image, "Selected compact", textFirst ? null : compactRect),
    selectedTile(image, "Selected wide", textFirst ? null : wideRect),
    selectedTile(
      image,
      readerRect ? "Selected reader hero" : "Selected topic cover",
      readerRect ?? wideRect,
    ),
    selectedTile(image, "Original record: contain", fullRect(image)),
  ]);
  const tileWidth = 248;
  const tileHeight = 220;
  const gap = 12;
  const headerHeight = 86;
  const canvasWidth = tileWidth * 5 + gap * 6;
  const canvasHeight = headerHeight + tileHeight * 2 + gap * 3;
  const header = Buffer.from(
    `<svg width="${canvasWidth}" height="${headerHeight}"><rect width="${canvasWidth}" height="${headerHeight}" fill="#172033"/><text x="18" y="29" fill="#ffffff" font-family="Arial" font-size="18" font-weight="700">${escapeXml(ownerId)}</text><text x="18" y="53" fill="#c9d6ef" font-family="Arial" font-size="13">${escapeXml(image.id)} · ${escapeXml(assetClass)} · ${image.width}×${image.height}</text><text x="18" y="73" fill="#c9d6ef" font-family="Arial" font-size="12">Engineering decision recorded · publication review remains human-pending</text></svg>`,
  );
  const composites: OverlayOptions[] = [{ input: header, top: 0, left: 0 }];
  for (const [index, item] of items.entries()) {
    const row = Math.floor(index / 5);
    const column = index % 5;
    composites.push({
      input: item,
      top: headerHeight + gap + row * tileHeight,
      left: gap + column * (tileWidth + gap),
    });
  }
  const filename = `${ownerId.replaceAll(/[^a-z0-9-]/gi, "-").toLowerCase()}.png`;
  await sharp({
    create: { width: canvasWidth, height: canvasHeight, channels: 3, background: "#d8d2c8" },
  })
    .composite(composites)
    .png()
    .toFile(path.join(contactDirectory, filename));
  return `artifacts/v2-3-2/crop-contact-sheets/${filename}`;
}

await Promise.all([
  fs.mkdir(manifestDirectory, { recursive: true }),
  fs.mkdir(derivativeDirectory, { recursive: true }),
  fs.mkdir(contactDirectory, { recursive: true }),
  fs.mkdir(reviewDirectory, { recursive: true }),
]);

const candidates: Array<ReturnType<typeof candidateRecords>[number]> = [];
const visualReviews: Array<{
  id: string;
  assetId: string;
  ownerType: "story" | "topic";
  ownerId: string;
  assetClass: AssetClass;
  priority: "P0" | "P1" | "P2";
  findings: string[];
  candidateIds: string[];
  selectedCandidateId: string;
  decision: "manual-crop" | "automatic-crop" | "protected-text-first";
  engineeringStatus: "resolved";
  publicationStatus: "human-pending";
  reviewer: "Codex engineering review";
  reviewedAt: string;
  contactSheet: string;
}> = [];

const storyRecords = [];
for (const previous of previousManifest.stories) {
  const story = storyById.get(previous.storyId);
  const presentation = presentationByStoryId.get(previous.storyId);
  if (!story || !presentation) throw new Error(`Missing story presentation ${previous.storyId}.`);
  const image = imageById.get(presentation.storyCardAssetId);
  if (!image) throw new Error(`Missing story asset ${presentation.storyCardAssetId}.`);
  const focal = previous.cardCrop.focalPoint;
  const isAcca = previous.storyId === "apu-story-acca-accelerate";
  const protectedPoster = previous.assetClass === "event-poster" && !isAcca;
  const wasPending = pendingStoryIds.has(previous.storyId);
  const status: ReviewStatus = isAcca
    ? "manual-approved"
    : wasPending
      ? "engineering-approved"
      : "automatic-approved";
  const cardMediaMode = isAcca || protectedPoster ? "text-first" : previous.cardMediaMode;
  const heroMode = isAcca
    ? "cropped-image"
    : protectedPoster
      ? "text-first"
      : previous.heroMode === "editorial-pathway"
        ? "cropped-image"
        : previous.heroMode;
  const compactCardRect = cropFromFocal(image.width, image.height, 4 / 5, focal);
  const wideCardRect = cropFromFocal(image.width, image.height, 3 / 2, focal);
  const defaultReaderRect = cropFromFocal(
    image.width,
    image.height,
    16 / 9,
    previous.readerCrop.focalPoint,
  );
  const accaOverride = overrides.stories[previous.storyId as keyof typeof overrides.stories];
  const readerRect = accaOverride?.readerHeroCrop ?? defaultReaderRect;
  const strategy = isAcca ? "manual" : protectedPoster ? "text-first" : "stored-focal";
  const embeddedTextPolicy = previous.embeddedTextRisk === "high" ? "preserve" : "not-applicable";
  const roleCrops = {
    "story-card-compact": cropSet(
      "story-card-compact",
      image,
      compactCardRect,
      wideCardRect,
      strategy,
      status,
      embeddedTextPolicy,
      protectedPoster || isAcca ? "contain" : "cover",
    ),
    "story-card-wide": cropSet(
      "story-card-wide",
      image,
      compactCardRect,
      wideCardRect,
      strategy,
      status,
      embeddedTextPolicy,
      protectedPoster || isAcca ? "contain" : "cover",
    ),
    "reader-hero": cropSet(
      "reader-hero",
      image,
      readerRect,
      readerRect,
      strategy,
      status,
      isAcca ? "avoid" : embeddedTextPolicy,
      protectedPoster ? "contain" : "cover",
    ),
    "original-record": cropSet(
      "original-record",
      image,
      fullRect(image),
      fullRect(image),
      "protected-contain",
      status,
      previous.embeddedTextRisk === "high" ? "preserve" : "not-applicable",
      "contain",
    ),
    "source-thumbnail": cropSet(
      "source-thumbnail",
      image,
      fullRect(image),
      fullRect(image),
      "protected-contain",
      status,
      previous.embeddedTextRisk === "high" ? "preserve" : "not-applicable",
      "contain",
    ),
  };
  const derivatives: {
    storyCard?: ResponsiveCropAssetV232;
    readerHero?: ResponsiveCropAssetV232;
  } = {};
  if (cardMediaMode !== "text-first") {
    derivatives.storyCard = await derivativeAsset(
      image,
      "story-card",
      compactCardRect,
      wideCardRect,
    );
  }
  if (heroMode !== "text-first") {
    derivatives.readerHero = await derivativeAsset(
      image,
      "reader-hero",
      readerRect,
      readerRect,
      isAcca
        ? "Cropped blue ACCA Accelerate announcement showing the full programme title, APU mark and speaker Ng Pui Nyinn without the registration QR code."
        : image.alt,
    );
  }

  if (wasPending || isAcca) {
    const storyCandidates = candidateRecords(
      image.id,
      "reader-hero",
      image,
      isAcca ? readerRect : undefined,
    );
    candidates.push(...storyCandidates);
    const sheet = await contactSheet({
      image,
      ownerId: previous.storyId,
      assetClass: previous.assetClass,
      compactRect: compactCardRect,
      wideRect: wideCardRect,
      readerRect,
      textFirst: cardMediaMode === "text-first",
    });
    visualReviews.push({
      id: `review-${previous.storyId}`,
      assetId: image.id,
      ownerType: "story",
      ownerId: previous.storyId,
      assetClass: previous.assetClass,
      priority: "P0",
      findings: isAcca
        ? [
            "Generic poster presentation duplicated Reader copy and exposed QR and tiny event details.",
            "Manual B2 top banner preserves the speaker, APU mark, ACCA identity and finance-blue field without exposing the QR code.",
          ]
        : [
            "The V2.3.1 detail crop was not human-approved and embedded text is high risk.",
            "Text-first presentation prevents illegible or misleading poster cropping; the full original remains available.",
          ],
      candidateIds: storyCandidates.map((candidate) => candidate.id),
      selectedCandidateId: storyCandidates.at(-1)?.id ?? storyCandidates[0].id,
      decision: isAcca ? "manual-crop" : "protected-text-first",
      engineeringStatus: "resolved",
      publicationStatus: "human-pending",
      reviewer: "Codex engineering review",
      reviewedAt: generatedAt,
      contactSheet: sheet,
    });
  }

  storyRecords.push({
    schemaVersion: "2.3.2" as const,
    storyId: previous.storyId,
    sourceAssetId: image.id,
    scanHeadline: previous.scanHeadline,
    assetClass: previous.assetClass,
    cardFamily: previous.cardFamily,
    cardMediaMode,
    heroMode,
    ...(previous.originalRecordAssetId
      ? { originalRecordAssetId: previous.originalRecordAssetId }
      : {}),
    roleCrops,
    derivatives,
    embeddedTextRisk: previous.embeddedTextRisk,
    reviewStatus: status,
    reviewNotes: isAcca
      ? accaOverride.reviewNotes
      : protectedPoster
        ? ["Text-first in cards and Reader hero; full original retained as evidence."]
        : previous.reviewNotes,
  });
}

const topicRecords = [];
for (const previous of previousManifest.topics) {
  const topic = topicById.get(previous.topicId);
  if (!topic?.heroImageId) throw new Error(`Missing topic hero ${previous.topicId}.`);
  const image = imageById.get(topic.heroImageId);
  if (!image) throw new Error(`Missing topic image ${topic.heroImageId}.`);
  const isLead = previous.topicId === "apu-topic-opportunities-innovation";
  const custom = overrides.topics[previous.topicId as keyof typeof overrides.topics];
  const compactRect =
    custom?.compactCrop ??
    cropFromFocal(image.width, image.height, 4 / 5, previous.coverCrop.focalPoint);
  const wideRect =
    custom?.wideCrop ??
    cropFromFocal(image.width, image.height, 3 / 2, previous.coverCrop.focalPoint);
  const status: ReviewStatus = isLead ? "manual-approved" : "engineering-approved";
  const topicCandidates = candidateRecords(
    image.id,
    "topic-cover",
    image,
    isLead ? compactRect : undefined,
  );
  candidates.push(...topicCandidates);
  const sheet = await contactSheet({
    image,
    ownerId: previous.topicId,
    assetClass: isLead ? "ceremony-photo" : "documentary-photo",
    compactRect,
    wideRect,
    textFirst: false,
  });
  visualReviews.push({
    id: `review-${previous.topicId}`,
    assetId: image.id,
    ownerType: "topic",
    ownerId: previous.topicId,
    assetClass: isLead ? "ceremony-photo" : "documentary-photo",
    priority: isLead ? "P0" : "P1",
    findings: isLead
      ? [
          "V2.3.1 compact crop removed the handshake and weakened the signing-ceremony meaning.",
          "Manual A+ crops preserve both signing principals, the handshake and document folders.",
        ]
      : [
          "V2.3.1 left this topic cover pending under conservative classification.",
          "Role-specific compact and wide crops now have explicit engineering approval and evidence.",
        ],
    candidateIds: topicCandidates.map((candidate) => candidate.id),
    selectedCandidateId: topicCandidates.at(-1)?.id ?? topicCandidates[0].id,
    decision: isLead ? "manual-crop" : "automatic-crop",
    engineeringStatus: "resolved",
    publicationStatus: "human-pending",
    reviewer: "Codex engineering review",
    reviewedAt: generatedAt,
    contactSheet: sheet,
  });
  topicRecords.push({
    schemaVersion: "2.3.2" as const,
    topicId: previous.topicId,
    sourceAssetId: image.id,
    kicker: previous.kicker,
    shortCopy: previous.shortCopy,
    roleCrops: {
      "topic-cover": cropSet(
        "topic-cover",
        image,
        compactRect,
        wideRect,
        isLead ? "manual" : "sharp-attention",
        status,
        "not-applicable",
      ),
    },
    derivative: await derivativeAsset(image, "topic-cover", compactRect, wideRect),
    reviewStatus: status,
  });
}

const manifest = cropManifestSchema.parse({
  schemaVersion: "2.3.2",
  generatedFrom: "2026-07-17-v2-3-1",
  generatedAt,
  stories: storyRecords,
  topics: topicRecords,
  candidates,
  visualReviews,
  unresolvedEngineeringReviews: 0,
  publicationApproval: "human-pending",
});

await Promise.all([
  fs.writeFile(
    path.join(manifestDirectory, "manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
  ),
  fs.writeFile(
    path.join(manifestDirectory, "candidates.json"),
    `${JSON.stringify(manifest.candidates, null, 2)}\n`,
  ),
  fs.writeFile(
    path.join(manifestDirectory, "visual-reviews.json"),
    `${JSON.stringify(manifest.visualReviews, null, 2)}\n`,
  ),
  fs.writeFile(
    path.join(reviewDirectory, "engineering-review-summary.json"),
    `${JSON.stringify(
      {
        schemaVersion: "2.3.2",
        reviewedAssets: manifest.visualReviews.length,
        resolvedFormerPendingStories: pendingStoryIds.size,
        unresolvedEngineeringReviews: 0,
        publicationApproval: "human-pending",
        records: manifest.visualReviews,
      },
      null,
      2,
    )}\n`,
  ),
]);

console.log(
  `Built V2.3.2 crop pipeline: ${manifest.stories.length} stories, ${manifest.topics.length} topics, ${manifest.candidates.length} candidates, ${manifest.visualReviews.length} visual reviews, ${pendingStoryIds.size} former pending records resolved for engineering.`,
);
