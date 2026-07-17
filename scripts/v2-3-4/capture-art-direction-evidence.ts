import fs from "node:fs/promises";
import path from "node:path";
import { chromium, type Page } from "@playwright/test";
import sharp from "sharp";
import manifestJson from "../../content/presentation/2026-07-17-v2-3-4/manifest.json";
import { artDirectionManifestSchema } from "../../src/content/v2-3-4/art-direction-schema";

const baseUrl = process.env.MOODBOARD_BASE_URL ?? "http://127.0.0.1:4173";
const root = path.resolve("artifacts/v2-3-4");
const widths = [360, 430, 768] as const;
const heightFor = (width: number) => (width === 768 ? 1024 : width === 430 ? 932 : 800);
const options = ["restrained", "balanced", "expressive"] as const;
const accaSlug = "acca-accelerate-programme-2026-briefing";
const manifest = artDirectionManifestSchema.parse(manifestJson);
const directories = [
  "baseline",
  "reference-artboards",
  "options",
  "selected",
  "final",
  "comparisons",
  "contact-sheets",
  "artistic-review",
  "skill-dry-run",
];
for (const directory of directories)
  await fs.mkdir(path.join(root, directory), { recursive: true });

async function settle(page: Page, route: string) {
  await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    const step = Math.max(260, Math.floor(innerHeight * 0.72));
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }
    scrollTo(0, 0);
    await Promise.all([...document.images].map((image) => image.decode().catch(() => undefined)));
  });
  await page.addStyleTag({ content: ".skip-link, .pwa-toast { display: none !important; }" });
}

async function capture(page: Page, route: string, file: string, fullPage = false) {
  await settle(page, route);
  await page.screenshot({
    path: file,
    fullPage,
    animations: "disabled",
    style: fullPage
      ? ".v21-bottom-nav, .v23-reader-header { position: static !important; }"
      : undefined,
  });
}

async function threeWay(
  leftFile: string,
  middleFile: string,
  rightFile: string,
  output: string,
  label: string,
) {
  const panels = await Promise.all(
    [leftFile, middleFile, rightFile].map((file) =>
      sharp(file).resize({ width: 360 }).png().toBuffer(),
    ),
  );
  const metadata = await Promise.all(panels.map((panel) => sharp(panel).metadata()));
  const height = Math.max(...metadata.map((item) => item.height ?? 0));
  const header = Buffer.from(
    `<svg width="1080" height="62"><rect width="1080" height="62" fill="#172033"/><text x="16" y="38" fill="#fff" font-family="Arial" font-size="16">${label} · V2.2 University</text><text x="376" y="38" fill="#fff" font-family="Arial" font-size="16">V2.3.3 crop-valid</text><text x="736" y="38" fill="#fff" font-family="Arial" font-size="16">V2.3.4 balanced candidate</text></svg>`,
  );
  await sharp({ create: { width: 1080, height: height + 62, channels: 3, background: "#f5f0e5" } })
    .composite([
      { input: header, top: 0, left: 0 },
      ...panels.map((input, index) => ({ input, top: 62, left: index * 360 })),
    ])
    .png()
    .toFile(output);
}

const browser = await chromium.launch();
const page = await browser.newPage();
await page.emulateMedia({ reducedMotion: "reduce" });

for (const width of widths) {
  const height = heightFor(width);
  await page.setViewportSize({ width, height });
  for (const name of ["mosaic", "reader"] as const) {
    const previousName = `${name}-top-${width}x${height}.png`;
    await fs.copyFile(
      path.resolve("artifacts/v2-3-3/final", previousName),
      path.join(root, "baseline", previousName),
    );
  }
  for (const option of options) {
    await capture(
      page,
      `/review/v2-3-4/folio/${option}`,
      path.join(root, "options", `mosaic-${option}-${width}x${height}.png`),
    );
    await capture(
      page,
      `/review/v2-3-4/reader/${accaSlug}/${option}`,
      path.join(root, "options", `reader-${option}-${width}x${height}.png`),
    );
  }
  await capture(
    page,
    "/review/v2-3-4/folio/balanced",
    path.join(root, "selected", `mosaic-top-${width}x${height}.png`),
  );
  await capture(
    page,
    "/review/v2-3-4/folio/balanced",
    path.join(root, "final", `mosaic-full-${width}x${height}.png`),
    true,
  );
  await capture(
    page,
    `/review/v2-3-4/reader/${accaSlug}/balanced`,
    path.join(root, "selected", `reader-top-${width}x${height}.png`),
  );
  await capture(
    page,
    `/review/v2-3-4/reader/${accaSlug}/balanced`,
    path.join(root, "final", `reader-full-${width}x${height}.png`),
    true,
  );
  for (const name of ["mosaic", "reader"] as const) {
    const v22 = path.resolve(
      "artifacts/v2-2-university/reference-check",
      `${name}-top-${width}x${height}.png`,
    );
    const v233 = path.resolve("artifacts/v2-3-3/final", `${name}-top-${width}x${height}.png`);
    const v234 = path.join(root, "selected", `${name}-top-${width}x${height}.png`);
    await threeWay(
      v22,
      v233,
      v234,
      path.join(root, "comparisons", `${name}-v2-2-v2-3-3-v2-3-4-${width}.png`),
      `${name} ${width}px`,
    );
  }
}

await page.setViewportSize({ width: 768, height: 1024 });
for (const family of Object.keys(manifest.goldenStoryIds)) {
  await settle(page, `/review/v2-3-4/reference/${family}`);
  await page
    .locator(".v234-reference__stage")
    .screenshot({
      path: path.join(root, "reference-artboards", `${family}.png`),
      animations: "disabled",
    });
}

for (const [slug, name] of [
  ["prompt-to-pipeline-agentic-data-science-google-cloud", "technical-blueprint"],
  [accaSlug, "qualification-pathway"],
  ["apu-students-national-ai-competition-champions-2026", "achievement-record"],
  ["apu-jet-engineering-smart-partnership-seed-grant", "documentary-statement"],
  ["muba-blockchain-hackathon-2026", "deadline-opportunity"],
  ["tedx-asia-pacific-u-room-to-breathe-2026", "culture-poster"],
] as const) {
  await settle(page, `/review/v2-3-4/reader/${slug}/balanced`);
  await page
    .locator(".v23-reader-opening")
    .screenshot({
      path: path.join(root, "final", `reader-opening-${name}.png`),
      animations: "disabled",
    });
  await page
    .locator(".v23-reader-hero")
    .screenshot({
      path: path.join(root, "final", `reader-hero-${name}.png`),
      animations: "disabled",
    });
}

for (const width of [360, 768] as const) {
  await page.setViewportSize({ width, height: heightFor(width) });
  await settle(page, "/review/v2-3-4/folio/balanced");
  const cards = page.locator(".v23-story-card");
  const buffers: Buffer[] = [];
  for (let index = 0; index < 6; index += 1)
    buffers.push(await cards.nth(index).screenshot({ animations: "disabled" }));
  const resized = await Promise.all(
    buffers.map((buffer) =>
      sharp(buffer)
        .resize({ width: 360, height: 360, fit: "contain", background: "#f5f0e5" })
        .png()
        .toBuffer(),
    ),
  );
  await sharp({ create: { width: 1080, height: 720, channels: 3, background: "#f5f0e5" } })
    .composite(
      resized.map((input, index) => ({
        input,
        left: (index % 3) * 360,
        top: Math.floor(index / 3) * 360,
      })),
    )
    .png()
    .toFile(path.join(root, "contact-sheets", `flagship-balanced-${width}.png`));
}

await fs.writeFile(
  path.join(root, "artistic-review", "composer-audit.json"),
  `${JSON.stringify(
    {
      schemaVersion: manifest.schemaVersion,
      selectedOption: manifest.selectedOption,
      publicationApproval: manifest.publicationApproval,
      families: Object.keys(manifest.goldenStoryIds),
      composerRules: manifest.composerRules,
      review: "codex-rendered-human-pending",
    },
    null,
    2,
  )}\n`,
);
await browser.close();
console.log(
  "Captured V2.3.4 options, reference artboards, selected evidence, comparisons, and artistic review.",
);
