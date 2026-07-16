import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceSnapshotId = "2026-07-16";
const targetSnapshotId = "2026-07-16-v2-1";
const sourceDir = path.join(root, "content", "snapshots", sourceSnapshotId);
const referenceDir = path.join(root, "content", "reference-v2-1");
const targetDir = path.join(root, "content", "snapshots", targetSnapshotId);

const readJson = async <T>(filePath: string) => JSON.parse(await readFile(filePath, "utf8")) as T;
const writeJson = async (fileName: string, value: unknown) =>
  writeFile(path.join(targetDir, fileName), `${JSON.stringify(value, null, 2)}\n`, "utf8");

try {
  await access(targetDir);
  throw new Error(
    `${targetSnapshotId} already exists and immutable snapshots cannot be regenerated`,
  );
} catch (error) {
  if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
}

const [legacyStories, legacyTopics, legacySources, legacyEditions, legacyCorrections] =
  await Promise.all([
    readJson<Array<Record<string, unknown>>>(path.join(sourceDir, "stories.json")),
    readJson<Array<Record<string, unknown>>>(path.join(sourceDir, "topics.json")),
    readJson<Array<Record<string, unknown>>>(path.join(sourceDir, "sources.json")),
    readJson<Array<Record<string, unknown>>>(path.join(sourceDir, "editions.json")),
    readJson<Array<Record<string, unknown>>>(path.join(sourceDir, "corrections.json")),
  ]);
const [referenceStoriesRaw, referenceTopics, referenceSources, referenceEdition] =
  await Promise.all([
    readJson<Array<Record<string, unknown>>>(path.join(referenceDir, "stories.json")),
    readJson<Array<Record<string, unknown>>>(path.join(referenceDir, "topics.json")),
    readJson<Array<Record<string, unknown>>>(path.join(referenceDir, "sources.json")),
    readJson<Record<string, unknown>>(path.join(referenceDir, "edition.json")),
  ]);

const referenceStories = referenceStoriesRaw.map((story) =>
  Object.fromEntries(Object.entries(story).filter(([key]) => key !== "presentation")),
);
const uniqueById = (values: Array<Record<string, unknown>>, label: string) => {
  const seen = new Set<string>();
  return values.filter((value) => {
    const id = String(value.id ?? "");
    if (!id) throw new Error(`${label} contains an entry without an id`);
    if (seen.has(id)) throw new Error(`${label} contains duplicate id ${id}`);
    seen.add(id);
    return true;
  });
};

const primaryStoryIds = referenceEdition.primaryStoryIds as string[];
const supportingStoryIds = referenceEdition.supportingStoryIds as string[];
const promotedEdition = {
  id: "edition-2026-07-16-v2-1-001",
  editionNumber: referenceEdition.editionNumber,
  section: referenceEdition.section,
  date: referenceEdition.date,
  featuredTopicId: referenceEdition.featuredTopicId,
  supportingStoryIds: [...primaryStoryIds, ...supportingStoryIds],
  storyCount: primaryStoryIds.length + supportingStoryIds.length,
  updatedAt: referenceEdition.updatedAt,
  colophon:
    "End of today’s edition. This finite folio refreshes only when verified context changes.",
};

await mkdir(targetDir, { recursive: false });
await Promise.all([
  writeJson("stories.json", uniqueById([...legacyStories, ...referenceStories], "stories")),
  writeJson("topics.json", uniqueById([...legacyTopics, ...referenceTopics], "topics")),
  writeJson("sources.json", uniqueById([...legacySources, ...referenceSources], "sources")),
  writeJson("editions.json", uniqueById([...legacyEditions, promotedEdition], "editions")),
  writeJson("corrections.json", legacyCorrections),
  writeJson("snapshot-manifest.json", {
    snapshotId: targetSnapshotId,
    baseSnapshotId: sourceSnapshotId,
    referencePackage: "content/reference-v2-1",
    productionEditionId: promotedEdition.id,
    createdAt: "2026-07-16T19:30:00+08:00",
    immutable: true,
  }),
  writeFile(
    path.join(targetDir, "research-log.md"),
    `# Research and promotion log\n\n- Base corpus: \`content/snapshots/${sourceSnapshotId}\` (preserved byte-for-byte).\n- Promoted package: \`content/reference-v2-1/\`.\n- Production edition: \`${promotedEdition.id}\`.\n- The six V2.1 stories retain original MoodBoard synthesis and the verified source records documented in \`content/reference-v2-1/research-notes.md\`.\n- Image provenance remains canonical in \`content/reference-v2-1/images.json\` and \`Docs/V2_1_IMAGE_SOURCING_LOG.md\`.\n- This snapshot is immutable after generation.\n`,
    "utf8",
  ),
]);

console.log(
  `Created immutable snapshot ${targetSnapshotId}: ${legacyStories.length + referenceStories.length} stories, ${legacyTopics.length + referenceTopics.length} topics, and ${legacySources.length + referenceSources.length} sources.`,
);
