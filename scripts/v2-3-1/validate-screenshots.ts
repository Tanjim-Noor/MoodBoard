import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("artifacts/v2-3-1");
const viewports = [
  [320, 568],
  [360, 800],
  [390, 844],
  [430, 932],
  [768, 1024],
] as const;

const required: string[] = [];
for (const [width, height] of viewports) {
  for (const kind of ["mosaic", "reader"]) {
    for (const scope of ["top", "full"]) {
      required.push(path.join("final", `${kind}-${scope}-${width}x${height}.png`));
    }
  }
}
required.push(
  path.join("crop-contact-sheets", "representative-reader-heroes.png"),
  path.join("comparison", "mosaic-360-baseline-v-final.png"),
  path.join("comparison", "reader-320-baseline-v-final.png"),
);

for (const relative of required) {
  const file = path.join(root, relative);
  const stat = await fs.stat(file);
  if (stat.size < 10_000) throw new Error(`${relative} is unexpectedly small.`);
  const metadata = await sharp(file).metadata();
  if (!metadata.width || !metadata.height) throw new Error(`${relative} has no image dimensions.`);
}

console.log(`V2.3.1 screenshot evidence valid: ${required.length} required artifacts.`);
