import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("artifacts/v2-3-3");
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
for (const width of [360, 768]) {
  for (let index = 1; index <= 6; index += 1) required.push(`final/mosaic-card-${index}-${width}.png`);
}
required.push(
  "final/mosaic-primary-balance-768.png",
  "final/mosaic-topic-pathway-768.png",
  "final/mosaic-colophon-768.png",
  "final/reader-hero-acca-b2-human-768.png",
  "final/reader-hero-prompt-speaker-768.png",
  "final/reader-hero-muba-identity-768.png",
  "final/reader-hero-tedx-speakers-768.png",
  "final/reader-original-record-768.png",
  "final/reader-pathway-768.png",
  "comparison/mosaic-360-v2-3-2-v-v2-3-3.png",
  "comparison/mosaic-768-v2-3-2-v-v2-3-3.png",
  "comparison/reader-360-v2-3-2-v-v2-3-3.png",
  "comparison/reader-768-v2-3-2-v-v2-3-3.png",
  "states/pwa-offline-ready-360x800.png",
  "states/reader-saved-360x800.png",
  "review/restored-contact-sheet-index.png",
  "review/all-contact-sheet-index.png",
  "review/decoded-image-audit.json",
);

const problems: string[] = [];
for (const relative of required) {
  const file = path.join(root, relative);
  const stat = await fs.stat(file).catch(() => null);
  if (!stat || stat.size < (relative.endsWith(".json") ? 100 : 2_000)) {
    problems.push(`${relative}: missing or unexpectedly small.`);
    continue;
  }
  if (relative.endsWith(".png")) {
    const metadata = await sharp(file).metadata();
    if (!metadata.width || !metadata.height) problems.push(`${relative}: unreadable dimensions.`);
  }
}

const originalStats = await sharp(path.join(root, "final", "reader-original-record-768.png")).stats();
if (originalStats.entropy < 2.5) problems.push("Original-record screenshot lacks decoded image detail.");

const audit = JSON.parse(
  await fs.readFile(path.join(root, "review", "decoded-image-audit.json"), "utf8"),
) as Array<{ images: Array<{ naturalWidth: number; naturalHeight: number }> }>;
if (audit.some((page) => page.images.some((image) => image.naturalWidth === 0 || image.naturalHeight === 0))) {
  problems.push("Decoded-image audit contains a zero-sized image.");
}

const contactSheets = (await fs.readdir(path.join(root, "crop-contact-sheets"))).filter((file) => file.endsWith(".png"));
if (contactSheets.length !== 70) problems.push(`Expected 70 story contact sheets, found ${contactSheets.length}.`);

if (problems.length) throw new Error(`V2.3.3 screenshot validation failed:\n- ${problems.join("\n- ")}`);
console.log(`Validated ${required.length} V2.3.3 evidence records, 70 contact sheets, decoded images, and non-blank original record pixels.`);
