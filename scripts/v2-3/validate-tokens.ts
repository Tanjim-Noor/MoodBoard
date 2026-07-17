import { readFile } from "node:fs/promises";
import path from "node:path";

type TokenManifest = {
  reference: { color: Record<string, string> };
  brand: { surface: { canvas: string; ink: string; mutedInk: string }; focus: { ring: string } };
  storyPresentation: Record<string, { surface: string }>;
};

const manifest = JSON.parse(
  await readFile(
    path.join(process.cwd(), "content/presentation/2026-07-17-v2-3/generated/tokens.json"),
    "utf8",
  ),
) as TokenManifest;

function parseOklch(value: string) {
  const match = value.match(/^oklch\(([\d.]+)%\s+([\d.]+)\s+([\d.]+)\)$/);
  if (!match) throw new Error(`Expected OKLCH token, received ${value}.`);
  return { l: Number(match[1]) / 100, c: Number(match[2]), h: (Number(match[3]) * Math.PI) / 180 };
}

function linearRgb(value: string) {
  const { l, c, h } = parseOklch(value);
  const a = c * Math.cos(h);
  const b = c * Math.sin(h);
  const lRoot = l + 0.3963377774 * a + 0.2158037573 * b;
  const mRoot = l - 0.1055613458 * a - 0.0638541728 * b;
  const sRoot = l - 0.0894841775 * a - 1.291485548 * b;
  const lChannel = lRoot ** 3;
  const mChannel = mRoot ** 3;
  const sChannel = sRoot ** 3;
  return [
    4.0767416621 * lChannel - 3.3077115913 * mChannel + 0.2309699292 * sChannel,
    -1.2684380046 * lChannel + 2.6097574011 * mChannel - 0.3413193965 * sChannel,
    -0.0041960863 * lChannel - 0.7034186147 * mChannel + 1.707614701 * sChannel,
  ].map((channel) => Math.max(0, Math.min(1, channel)));
}

function luminance(value: string) {
  const [r, g, b] = linearRgb(value);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(foreground: string, background: string) {
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

for (const [name, value] of Object.entries(manifest.reference.color)) {
  if (!value.startsWith("oklch("))
    throw new Error(`Reference color ${name} is not authored in OKLCH.`);
  parseOklch(value);
}

const bodyPairs = Object.entries(manifest.storyPresentation).map(([name, tokens]) => ({
  name,
  ratio: contrast(manifest.brand.surface.ink, tokens.surface),
}));
for (const pair of bodyPairs) {
  if (pair.ratio < 4.5)
    throw new Error(
      `${pair.name} body contrast is ${pair.ratio.toFixed(2)}:1; expected at least 4.5:1.`,
    );
}
const mutedRatio = contrast(manifest.brand.surface.mutedInk, manifest.brand.surface.canvas);
if (mutedRatio < 4.5)
  throw new Error(`Muted ink contrast is ${mutedRatio.toFixed(2)}:1; expected at least 4.5:1.`);
const focusRatio = contrast(manifest.brand.focus.ring, manifest.brand.surface.canvas);
if (focusRatio < 3)
  throw new Error(`Focus contrast is ${focusRatio.toFixed(2)}:1; expected at least 3:1.`);
const minimumBody = bodyPairs.reduce(
  (minimum, pair) => Math.min(minimum, pair.ratio),
  Number.POSITIVE_INFINITY,
);
console.log(
  `Validated ${Object.keys(manifest.reference.color).length} OKLCH colors. Minimum body contrast ${minimumBody.toFixed(2)}:1; muted text ${mutedRatio.toFixed(2)}:1; focus ${focusRatio.toFixed(2)}:1.`,
);
