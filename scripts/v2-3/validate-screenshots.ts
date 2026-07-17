import { access } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const viewports = [
  { width: 320, height: 568 },
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
];
let checked = 0;
for (const viewport of viewports) {
  for (const view of ["mosaic", "reader"] as const) {
    for (const mode of ["top", "full"] as const) {
      const file = path.join(
        root,
        "artifacts/v2-3/final",
        `${view}-${mode}-${viewport.width}x${viewport.height}.png`,
      );
      await access(file);
      const metadata = await sharp(file).metadata();
      if (metadata.width !== viewport.width)
        throw new Error(
          `${path.relative(root, file)} width is ${metadata.width}; expected ${viewport.width}.`,
        );
      if (mode === "top" && metadata.height !== viewport.height)
        throw new Error(
          `${path.relative(root, file)} height is ${metadata.height}; expected ${viewport.height}.`,
        );
      if (mode === "full" && (metadata.height ?? 0) <= viewport.height)
        throw new Error(`${path.relative(root, file)} is not a full-page capture.`);
      checked += 1;
    }
  }
}
console.log(`Validated ${checked} required V2.3 standard and full-page screenshots.`);
