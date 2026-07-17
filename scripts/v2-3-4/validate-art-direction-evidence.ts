import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("artifacts/v2-3-4");
const widths = [360, 430, 768] as const;
const heightFor = (width: number) => (width === 768 ? 1024 : width === 430 ? 932 : 800);
const families = [
  "documentary-statement",
  "portrait-led-profile",
  "achievement-record",
  "qualification-pathway",
  "deadline-opportunity",
  "culture-poster",
  "technical-blueprint",
  "evidence-document",
];
const required = [
  ...families.map((family) => `reference-artboards/${family}.png`),
  ...widths.flatMap((width) => {
    const height = heightFor(width);
    return [
      ...["restrained", "balanced", "expressive"].flatMap((option) => [
        `options/mosaic-${option}-${width}x${height}.png`,
        `options/reader-${option}-${width}x${height}.png`,
      ]),
      `selected/mosaic-top-${width}x${height}.png`,
      `selected/reader-top-${width}x${height}.png`,
      `final/mosaic-full-${width}x${height}.png`,
      `final/reader-full-${width}x${height}.png`,
      `comparisons/mosaic-v2-2-v2-3-3-v2-3-4-${width}.png`,
      `comparisons/reader-v2-2-v2-3-3-v2-3-4-${width}.png`,
    ];
  }),
  "contact-sheets/flagship-balanced-360.png",
  "contact-sheets/flagship-balanced-768.png",
  "artistic-review/composer-audit.json",
];

const problems: string[] = [];
for (const relative of required) {
  const file = path.join(root, relative);
  const stat = await fs.stat(file).catch(() => null);
  if (!stat || stat.size < (relative.endsWith(".json") ? 100 : 2_000)) {
    problems.push(`${relative}: missing or too small`);
    continue;
  }
  if (relative.endsWith(".png")) {
    const metadata = await sharp(file).metadata();
    if (!metadata.width || !metadata.height) problems.push(`${relative}: unreadable image`);
  }
}
if (problems.length)
  throw new Error(`V2.3.4 evidence validation failed:\n- ${problems.join("\n- ")}`);
console.log(`Validated ${required.length} V2.3.4 artistic evidence records.`);
