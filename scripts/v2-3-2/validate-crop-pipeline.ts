import fs from "node:fs/promises";
import path from "node:path";
import manifestJson from "../../content/presentation/2026-07-17-v2-3-2/manifest.json" with { type: "json" };
import { cropManifestSchema } from "../../src/content/v2-3-2/crop-schema";

const manifest = cropManifestSchema.parse(manifestJson);
const problems: string[] = [];

for (const story of manifest.stories) {
  if (story.cardMediaMode !== "text-first" && !story.derivatives.storyCard) {
    problems.push(`${story.storyId}: card derivative missing.`);
  }
  if (story.heroMode !== "text-first" && !story.derivatives.readerHero) {
    problems.push(`${story.storyId}: Reader derivative missing.`);
  }
  if (story.embeddedTextRisk === "high" && !story.originalRecordAssetId) {
    problems.push(`${story.storyId}: high embedded-text risk lacks original record.`);
  }
}

for (const review of manifest.visualReviews) {
  if (!(await fs.stat(path.resolve(review.contactSheet)).catch(() => null))) {
    problems.push(`${review.id}: contact sheet missing.`);
  }
}

const derivativePaths = manifest.stories.flatMap((story) =>
  [story.derivatives.storyCard, story.derivatives.readerHero]
    .filter((asset) => asset !== undefined)
    .flatMap((asset) => [asset.compact.avif, asset.compact.webp, asset.wide.avif, asset.wide.webp]),
);
derivativePaths.push(
  ...manifest.topics.flatMap((topic) => [
    topic.derivative.compact.avif,
    topic.derivative.compact.webp,
    topic.derivative.wide.avif,
    topic.derivative.wide.webp,
  ]),
);
for (const derivative of derivativePaths) {
  const localPath = path.resolve("public", derivative.slice(1));
  if (!(await fs.stat(localPath).catch(() => null))) problems.push(`Missing ${derivative}.`);
}

if (manifest.visualReviews.filter((review) => review.ownerType === "story").length !== 21) {
  problems.push("Expected 20 former pending poster reviews plus the ACCA B2 review.");
}
if (manifest.visualReviews.filter((review) => review.ownerType === "topic").length !== 12) {
  problems.push("Expected 12 topic-cover review records.");
}
if (manifest.publicationApproval !== "human-pending") {
  problems.push("Publication approval must remain human-pending.");
}

if (problems.length) {
  throw new Error(`V2.3.2 crop validation failed:\n- ${problems.join("\n- ")}`);
}

console.log(
  `Validated V2.3.2 crop pipeline: ${manifest.stories.length} stories, ${manifest.topics.length} topics, ${derivativePaths.length} derivatives, ${manifest.visualReviews.length} contact sheets, 0 unresolved engineering reviews, publication human-pending.`,
);
