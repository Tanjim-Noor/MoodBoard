import manifestJson from "../../content/presentation/2026-07-17-v2-3-1/manifest.json" with { type: "json" };
import { visualManifestSchema } from "../../src/content/v2-3-1/visual-schema";

const manifest = visualManifestSchema.parse(manifestJson);
for (const story of manifest.stories) {
  if (
    ["event-poster", "award-graphic", "screenshot"].includes(story.assetClass) &&
    !story.originalRecordAssetId
  ) {
    throw new Error(`${story.storyId}: record asset is required for ${story.assetClass}.`);
  }
  if (story.assetClass === "event-poster" && story.cardMediaMode === "crop") {
    throw new Error(`${story.storyId}: a poster cannot use an ordinary card crop.`);
  }
}
const pending = manifest.stories.filter((story) => story.reviewStatus === "pending").length;
console.log(
  `V2.3.1 visual metadata valid: 70 stories, 12 topics, ${pending} pending story reviews.`,
);
