import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import {
  extractionReportSchema,
  normalizedUniversityNewsSchema,
  universityNewsIndexItemSchema,
} from "../../src/content/university-news-schema";
import { PRIVATE_ROOT, TRACKED_ROOT } from "./common";

const readJson = async (filename: string) =>
  JSON.parse(await readFile(filename, "utf8")) as unknown;
const [indexRaw, reportRaw, rawFiles, normalizedFiles, mediaFiles] = await Promise.all([
  readJson(path.join(TRACKED_ROOT, "index.json")),
  readJson(path.join(TRACKED_ROOT, "extraction-report.json")),
  readdir(path.join(PRIVATE_ROOT, "raw")),
  readdir(path.join(PRIVATE_ROOT, "normalized")),
  readdir(path.join(PRIVATE_ROOT, "media")),
]);

const index = universityNewsIndexItemSchema.array().parse(indexRaw);
const report = extractionReportSchema.parse(reportRaw);
const normalized = await Promise.all(
  normalizedFiles
    .filter((file) => file.endsWith(".json"))
    .map(async (file) =>
      normalizedUniversityNewsSchema.parse(
        await readJson(path.join(PRIVATE_ROOT, "normalized", file)),
      ),
    ),
);

const gates: Array<[string, boolean]> = [
  ["tracked index has exactly 70 records", index.length === 70],
  [
    "raw export has exactly 70 records",
    rawFiles.filter((file) => file.endsWith(".json")).length === 70,
  ],
  ["normalized export has exactly 70 records", normalized.length === 70],
  ["private media has exactly 70 files", mediaFiles.length === 70],
  ["all images downloaded", index.every((item) => item.media.downloadStatus === "downloaded")],
  ["all source IDs are unique", new Set(index.map((item) => item.sourceId)).size === 70],
  ["all titles are unique", new Set(index.map((item) => item.originalTitle)).size === 70],
  ["all hashes are unique", new Set(index.map((item) => item.contentHash)).size === 70],
  ["all image URLs are unique", new Set(index.map((item) => item.featuredImageUrl)).size === 70],
  ["report records expected count", report.postCount === 70 && report.normalizedCount === 70],
  ["no extraction failures", report.failures.length === 0],
  [
    "exactly six Campus images are approved",
    index.filter((item) => item.media.rightsStatus === "approved").length === 6,
  ],
  [
    "all unselected source media remain permission-required",
    index.filter((item) => item.media.rightsStatus === "permission-required").length === 64,
  ],
];

for (const [label, passed] of gates) console.log(`${passed ? "PASS" : "FAIL"} ${label}`);
if (gates.some(([, passed]) => !passed)) process.exitCode = 1;
