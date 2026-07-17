import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("artifacts/v2-3-2");
const widths = [320, 360, 390, 430, 768] as const;
const viewportHeight = (width: number) =>
  width === 768 ? 1024 : width === 430 ? 932 : width === 390 ? 844 : width === 320 ? 568 : 800;
const required = widths.flatMap((width) => {
  const height = viewportHeight(width);
  return ["mosaic", "reader"].flatMap((name) =>
    ["top", "full"].flatMap((position) => [
      `baseline/${name}-${position}-${width}x${height}.png`,
      `final/${name}-${position}-${width}x${height}.png`,
    ]),
  );
});
required.push(
  "final/mosaic-topic-opener-768.png",
  "final/mosaic-primary-stories-768.png",
  "final/mosaic-colophon-768.png",
  "final/reader-b2-hero-768.png",
  "final/reader-pathway-768.png",
  "final/reader-practical-unit-768.png",
  "final/reader-original-record-768.png",
  "states/pwa-offline-ready-360x800.png",
  "states/reader-saved-360x800.png",
  "review/p0-contact-sheet-index.png",
  "review/all-contact-sheet-index.png",
);

const problems: string[] = [];
for (const relative of required) {
  const file = path.join(root, relative);
  const stat = await fs.stat(file).catch(() => null);
  if (!stat || stat.size < 2_000) {
    problems.push(`${relative}: missing or unexpectedly small.`);
    continue;
  }
  const metadata = await sharp(file).metadata();
  if (!metadata.width || !metadata.height) problems.push(`${relative}: unreadable dimensions.`);
}

const contactSheets = await fs.readdir(path.join(root, "crop-contact-sheets"));
if (contactSheets.filter((file) => file.endsWith(".png")).length !== 33) {
  problems.push("Expected 33 dedicated crop contact sheets.");
}
if (path.basename(root) !== "v2-3-2") {
  problems.push(`Evidence root must be exactly artifacts/v2-3-2, received ${root}.`);
}

if (problems.length) {
  throw new Error(`V2.3.2 screenshot validation failed:\n- ${problems.join("\n- ")}`);
}
console.log(
  `Validated ${required.length} required V2.3.2 evidence files and 33 dedicated crop contact sheets.`,
);
