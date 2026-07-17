import manifestJson from "../../content/presentation/2026-07-17-v2-3-4/manifest.json";
import editionsJson from "../../content/snapshots/2026-07-16-university-v2-2/folio/editions.json";
import { referenceEditionSchema } from "../../src/content/reference-schema";
import { artDirectionManifestSchema } from "../../src/content/v2-3-4/art-direction-schema";

const manifest = artDirectionManifestSchema.parse(manifestJson);
const editions = referenceEditionSchema.array().parse(editionsJson);
for (const edition of editions) {
  const storyIds = [...edition.primaryStoryIds, ...edition.supportingStoryIds];
  for (const option of ["balanced"] as const) {
    const records = storyIds.map((storyId) =>
      manifest.stories.find(
        (record) => record.storyId === storyId && record.treatment.option === option,
      ),
    );
    if (records.some((record) => !record))
      throw new Error(`${edition.id} lacks ${option} art direction.`);
    const primary = records.slice(0, 4);
    const counts = new Map<string, number>();
    primary.forEach((record) =>
      counts.set(record!.treatment.silhouette, (counts.get(record!.treatment.silhouette) ?? 0) + 1),
    );
    if (Math.max(...counts.values()) > manifest.composerRules.maximumRepeatedPrimarySilhouettes) {
      throw new Error(`${edition.id} violates primary silhouette repetition for ${option}.`);
    }
  }
}
console.log("V2.3.4 art-direction schema and Composer checks passed.");
