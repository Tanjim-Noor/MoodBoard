import { mkdir, readFile, readdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

type ImageAsset = {
  id: string;
  sourceFile: string;
  sourceType?: "licensed-photo" | "original-generated" | "publisher-provided-media";
  derivativeFit?: "cover" | "contain";
  derivatives: Record<string, string>;
};

type AssetManifest = {
  version: number;
  generatedAt: string;
  assets: ImageAsset[];
};

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = path.join(root, "assets/manifest.json");
const referenceManifestPath = path.join(root, "content/reference-v2-1/images.json");
const universityManifestPath = path.join(
  root,
  "content/snapshots/2026-07-16-university-v2-2/folio/images.json",
);
const outputDir = path.join(root, "public/assets/editorial");
const manifest = JSON.parse(await readFile(manifestPath, "utf8")) as AssetManifest;
const referenceAssets = JSON.parse(await readFile(referenceManifestPath, "utf8")) as ImageAsset[];
const universityAssets = JSON.parse(await readFile(universityManifestPath, "utf8")) as ImageAsset[];
const allAssets = [...manifest.assets, ...referenceAssets, ...universityAssets];

await mkdir(outputDir, { recursive: true });

for (const filename of await readdir(outputDir)) {
  if (/^(?:apu-image-|apu-topic-cover-).+\.(?:avif|webp)$/.test(filename)) {
    await unlink(path.join(outputDir, filename));
  }
}

for (const asset of allAssets) {
  const source = path.join(root, asset.sourceFile);
  const sizes = [
    { width: 640, height: 480, suffix: "640" },
    { width: 1280, height: 960, suffix: "1280" },
  ];

  for (const size of sizes) {
    const isPublisherMedia = asset.sourceType === "publisher-provided-media";
    const shouldContain = isPublisherMedia && asset.derivativeFit !== "cover";
    const pipeline = sharp(source).resize(size.width, size.height, {
      fit: shouldContain ? "contain" : "cover",
      position:
        asset.sourceType === "licensed-photo" ||
        (isPublisherMedia && asset.derivativeFit === "cover")
          ? "attention"
          : "centre",
      background: shouldContain ? "#f4efe6" : undefined,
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

const iconSource = path.join(root, "assets/source/ai-everyday.svg");
const iconDir = path.join(root, "public/icons");
await mkdir(iconDir, { recursive: true });
await sharp(iconSource)
  .resize(192, 192, { fit: "cover" })
  .png()
  .toFile(path.join(iconDir, "icon-192.png"));
await sharp(iconSource)
  .resize(512, 512, { fit: "cover" })
  .png()
  .toFile(path.join(iconDir, "icon-512.png"));
await sharp(iconSource)
  .resize(180, 180, { fit: "cover" })
  .png()
  .toFile(path.join(iconDir, "icon-180.png"));
await sharp(iconSource)
  .resize(410, 410, { fit: "cover" })
  .extend({ top: 51, right: 51, bottom: 51, left: 51, background: "#0b43d8" })
  .png()
  .toFile(path.join(iconDir, "icon-maskable-512.png"));

console.log(
  `Generated ${allAssets.length * 4} responsive derivatives and 4 app icons from ${allAssets.length} local source assets.`,
);
