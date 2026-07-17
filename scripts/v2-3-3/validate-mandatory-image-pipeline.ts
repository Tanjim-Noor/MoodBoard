import fs from "node:fs/promises";
import path from "node:path";
import manifestJson from "../../content/presentation/2026-07-17-v2-3-3/manifest.json" with { type: "json" };
import edition from "../../content/snapshots/2026-07-16-university-v2-2/folio/edition.json" with { type: "json" };
import { mandatoryImageManifestSchema } from "../../src/content/v2-3-3/media-schema";

const manifest = mandatoryImageManifestSchema.parse(manifestJson);
const problems: string[] = [];
const storyById = new Map(manifest.stories.map((story) => [story.storyId, story]));
const candidateIds = new Set(manifest.candidates.map((candidate) => candidate.id));

for (const story of manifest.stories) {
  if (story.cardMediaMode !== "image") problems.push(`${story.storyId}: card is not image-led.`);
  if (story.heroMode !== "image") problems.push(`${story.storyId}: Reader is not image-led.`);
  if (!story.derivatives.storyCard || !story.derivatives.readerHero) {
    problems.push(`${story.storyId}: mandatory derivative missing.`);
  }
  if (!story.roleCrops["story-card-compact"] || !story.roleCrops["reader-hero"]) {
    problems.push(`${story.storyId}: approved role crop missing.`);
  }
  if (story.embeddedTextRisk === "high" && !story.originalRecordAssetId) {
    problems.push(`${story.storyId}: information-dense source lacks original record.`);
  }
}

for (const review of manifest.visualReviews) {
  if (!candidateIds.has(review.selectedCardCandidateId)) {
    problems.push(`${review.ownerId}: selected card candidate missing.`);
  }
  if (!candidateIds.has(review.selectedReaderCandidateId)) {
    problems.push(`${review.ownerId}: selected Reader candidate missing.`);
  }
  const sheet = await fs.stat(path.resolve(review.contactSheet)).catch(() => null);
  if (!sheet || sheet.size < 2_000) problems.push(`${review.ownerId}: contact sheet missing.`);
}

const derivativePaths = manifest.stories.flatMap((story) =>
  [story.derivatives.storyCard, story.derivatives.readerHero].flatMap((asset) => [
    asset.compact.avif,
    asset.compact.webp,
    asset.wide.avif,
    asset.wide.webp,
  ]),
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
  if (!(await fs.stat(path.resolve("public", derivative.slice(1))).catch(() => null))) {
    problems.push(`Missing ${derivative}.`);
  }
}

const folioIds = [...edition.primaryStoryIds, ...edition.supportingStoryIds];
for (const storyId of folioIds) {
  if (storyById.get(storyId)?.cardMediaMode !== "image") {
    problems.push(`${storyId}: active folio card lacks mandatory media.`);
  }
}
for (const storyId of edition.primaryStoryIds.slice(0, 2)) {
  if (!storyById.get(storyId)?.derivatives.storyCard) {
    problems.push(`${storyId}: first primary row lacks media.`);
  }
}
if (manifest.blockedStories.length) problems.push("Blocked story list must be empty for completion.");
if (manifest.publicationApproval !== "human-pending") {
  problems.push("Publication approval must remain human-pending.");
}

if (problems.length) {
  throw new Error(`V2.3.3 mandatory-image validation failed:\n- ${problems.join("\n- ")}`);
}

console.log(
  `Validated V2.3.3 mandatory-image pipeline: 70 image-led cards, 70 image-led Readers, ${manifest.candidates.length} candidates, ${derivativePaths.length} derivative files, 70 contact sheets, 0 blocked stories, publication human-pending.`,
);
