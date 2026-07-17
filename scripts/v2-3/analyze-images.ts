import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { referenceImageSchema } from "../../src/content/reference-schema";
import {
  V23_SCHEMA_VERSION,
  imageSignalSchema,
  type ImageSignal,
} from "../../src/content/v2-3/presentation-schema";

const root = process.cwd();
const imageRecordsPath = path.join(
  root,
  "content/snapshots/2026-07-16-university-v2-2/folio/images.json",
);
const outputPath = path.join(root, "content/presentation/2026-07-17-v2-3/image-signals.json");

const srgbToLinear = (channel: number) => {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

function rgbToOklch(r8: number, g8: number, b8: number) {
  const r = srgbToLinear(r8);
  const g = srgbToLinear(g8);
  const b = srgbToLinear(b8);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const lightness = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const yellowBlue = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const chroma = Math.sqrt(a * a + yellowBlue * yellowBlue);
  const hue = ((Math.atan2(yellowBlue, a) * 180) / Math.PI + 360) % 360;
  return { l: lightness, c: chroma, h: hue };
}

function relativeLuminance(r: number, g: number, b: number) {
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

function mediaType(
  record: ReturnType<typeof referenceImageSchema.parse>,
): ImageSignal["mediaType"] {
  const text = `${record.caption} ${record.sourceFile}`.toLowerCase();
  if (text.includes("archive")) return "archive";
  if (record.sourceType === "original-generated") return "illustration";
  if (/screenshot|screen capture/.test(text)) return "screenshot";
  if (record.sourceFile.toLowerCase().endsWith(".png")) return "graphic";
  return "documentary";
}

async function analyze(
  record: ReturnType<typeof referenceImageSchema.parse>,
): Promise<ImageSignal> {
  const sourcePath = path.resolve(root, record.sourceFile);
  let dominant = { r: 128, g: 128, b: 128 };
  let entropy = 4;
  try {
    const stats = await sharp(sourcePath).stats();
    dominant = stats.dominant;
    entropy = stats.entropy;
  } catch {
    // Metadata-backed neutral fallback keeps missing-image handling deterministic.
  }
  const oklch = rgbToOklch(dominant.r, dominant.g, dominant.b);
  const luminance = relativeLuminance(dominant.r, dominant.g, dominant.b);
  const contrastEstimate = Math.max((luminance + 0.05) / 0.05, 1.05 / (luminance + 0.05));
  const lowResolution = record.width < 640 || record.height < 480;
  const sensitive = /death|violence|medical|crisis|disaster|war\b/i.test(record.caption);
  const type = mediaType(record);
  const permittedTreatments: ImageSignal["permittedTreatments"] = sensitive
    ? ["documentary", "monochrome", "text-first"]
    : type === "illustration" || type === "graphic"
      ? ["paper-plate", "diagrammatic", "full-bleed", "cutout", "text-first"]
      : ["documentary", "monochrome", "full-bleed", "paper-plate", "text-first"];
  if (lowResolution && !permittedTreatments.includes("text-first"))
    permittedTreatments.push("text-first");
  return imageSignalSchema.parse({
    schemaVersion: V23_SCHEMA_VERSION,
    imageId: record.id,
    dominantCandidate: dominant,
    oklch: {
      l: Number(oklch.l.toFixed(5)),
      c: Number(oklch.c.toFixed(5)),
      h: Number(oklch.h.toFixed(3)),
    },
    perceptualLightness: Number(oklch.l.toFixed(5)),
    chroma: Number(oklch.c.toFixed(5)),
    contrastEstimate: Number(contrastEstimate.toFixed(3)),
    temperature:
      oklch.c < 0.025
        ? "neutral"
        : oklch.h < 95 || oklch.h > 330
          ? "warm"
          : oklch.h >= 165 && oklch.h <= 310
            ? "cool"
            : "neutral",
    orientation:
      record.width === record.height
        ? "square"
        : record.width > record.height
          ? "landscape"
          : "portrait",
    width: record.width,
    height: record.height,
    focalPoint: record.focalPoint,
    embeddedTextRisk: record.sourceFile.toLowerCase().endsWith(".png") ? "high" : "unknown",
    visualComplexity: entropy > 6 ? "high" : entropy > 4 ? "medium" : "low",
    mediaType: type,
    permittedTreatments,
    lowResolution,
    sensitivityConcern: sensitive,
  });
}

const records = referenceImageSchema
  .array()
  .parse(JSON.parse(await readFile(imageRecordsPath, "utf8")));
const signals = await Promise.all(records.map(analyze));
await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(signals, null, 2)}\n`, "utf8");
console.log(`Generated ${signals.length} image signals at ${path.relative(root, outputPath)}.`);
