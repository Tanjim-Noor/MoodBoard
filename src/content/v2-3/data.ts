import manifestJson from "../../../content/presentation/2026-07-17-v2-3/manifest.json";
import { presentationManifestSchema } from "./presentation-schema";

export const v23Manifest = presentationManifestSchema.parse(manifestJson);
export const v23ThemeByTopicId = new Map(
  v23Manifest.topicThemes.map((theme) => [theme.topicId, theme]),
);
export const v23PresentationByStoryId = new Map(
  v23Manifest.stories.map((presentation) => [presentation.storyId, presentation]),
);
export const v23CompositionByEditionId = new Map(
  v23Manifest.compositions.map((composition) => [composition.editionId, composition]),
);
export const v23BlocksByStoryId = new Map(Object.entries(v23Manifest.storyBlocks));

export function tokenPathToCssVariable(tokenPath: string) {
  const kebab = tokenPath
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replaceAll(".", "-")
    .toLowerCase();
  return `var(--${kebab})`;
}
