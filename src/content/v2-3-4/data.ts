import manifestJson from "../../../content/presentation/2026-07-17-v2-3-4/manifest.json";
import {
  artDirectionManifestSchema,
  type ArtDirectionFamily,
  type ArtDirectionOption,
} from "./art-direction-schema";

export const v234ArtDirectionManifest = artDirectionManifestSchema.parse(manifestJson);

export const v234ArtDirectionByStoryAndOption = new Map(
  v234ArtDirectionManifest.stories.map((record) => [
    `${record.storyId}:${record.treatment.option}`,
    record,
  ]),
);

export function getV234ArtDirection(storyId: string, option: ArtDirectionOption) {
  return v234ArtDirectionByStoryAndOption.get(`${storyId}:${option}`);
}

export const v234GoldenStoryByFamily = new Map<ArtDirectionFamily, string>(
  Object.entries(v234ArtDirectionManifest.goldenStoryIds) as [ArtDirectionFamily, string][],
);
