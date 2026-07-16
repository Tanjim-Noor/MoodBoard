import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

type AssetManifest = {
  version: number;
  generatedAt: string;
  assets: Array<{
    id: string;
    sourceFile: string;
    derivatives: Record<string, string>;
  }>;
};

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = path.join(root, "assets/manifest.json");
const outputDir = path.join(root, "public/assets/editorial");
const manifest = JSON.parse(await readFile(manifestPath, "utf8")) as AssetManifest;

await mkdir(outputDir, { recursive: true });

for (const asset of manifest.assets) {
  const source = path.join(root, asset.sourceFile);
  const sizes = [
    { width: 640, height: 480, suffix: "640" },
    { width: 1280, height: 960, suffix: "1280" },
  ];

  for (const size of sizes) {
    const pipeline = sharp(source).resize(size.width, size.height, {
      fit: "cover",
      position: "centre",
    });
    await pipeline
      .clone()
      .webp({ quality: 84 })
      .toFile(path.join(outputDir, `${asset.id}-${size.suffix}.webp`));
    await pipeline
      .clone()
      .avif({ quality: 62 })
      .toFile(path.join(outputDir, `${asset.id}-${size.suffix}.avif`));
  }
}

await writeFile(
  path.join(outputDir, "manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
  "utf8",
);

console.log(
  `Generated ${manifest.assets.length * 4} responsive derivatives from ${manifest.assets.length} original SVG plates.`,
);
