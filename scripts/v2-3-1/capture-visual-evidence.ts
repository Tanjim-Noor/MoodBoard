import fs from "node:fs/promises";
import path from "node:path";
import { chromium, type Page } from "@playwright/test";
import sharp from "sharp";

const baseUrl = process.env.MOODBOARD_BASE_URL ?? "http://127.0.0.1:5173";
const root = path.resolve("artifacts/v2-3-1");
const widths = [320, 360, 390, 430, 768];
const accaSlug = "acca-accelerate-programme-2026-briefing";

async function ready(page: Page, url: string) {
  await page.goto(`${baseUrl}${url}`, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((image) =>
        image.complete
          ? Promise.resolve()
          : new Promise<void>((resolve) => {
              image.addEventListener("load", () => resolve(), { once: true });
              image.addEventListener("error", () => resolve(), { once: true });
            }),
      ),
    );
  });
}

async function capturePage(page: Page, url: string, output: string, fullPage = false) {
  await ready(page, url);
  await page.screenshot({ path: output, fullPage, animations: "disabled" });
}

async function comparison(baseline: string, final: string, output: string, label: string) {
  const [left, right] = await Promise.all([
    sharp(baseline).resize({ width: 430 }).png().toBuffer(),
    sharp(final).resize({ width: 430 }).png().toBuffer(),
  ]);
  const leftMeta = await sharp(left).metadata();
  const rightMeta = await sharp(right).metadata();
  const height = Math.max(leftMeta.height ?? 0, rightMeta.height ?? 0);
  const header = Buffer.from(
    `<svg width="860" height="56"><rect width="860" height="56" fill="#171b29"/><text x="18" y="35" fill="#fff" font-family="Arial" font-size="18">${label}: V2.3 baseline</text><text x="448" y="35" fill="#fff" font-family="Arial" font-size="18">V2.3.1 selected</text></svg>`,
  );
  await sharp({ create: { width: 860, height: height + 56, channels: 3, background: "#f4f0e6" } })
    .composite([
      { input: header, top: 0, left: 0 },
      { input: left, top: 56, left: 0 },
      { input: right, top: 56, left: 430 },
    ])
    .png()
    .toFile(output);
}

const browser = await chromium.launch();
const page = await browser.newPage();
await page.emulateMedia({ reducedMotion: "reduce" });
for (const directory of ["final", "options", "comparison", "crop-contact-sheets/items"]) {
  await fs.mkdir(path.join(root, directory), { recursive: true });
}

for (const width of widths) {
  const height =
    width === 768 ? 1024 : width === 430 ? 932 : width === 390 ? 844 : width === 320 ? 568 : 800;
  await page.setViewportSize({ width, height });
  for (const [name, url] of [
    ["mosaic", "/campus"],
    ["reader", `/campus/story/${accaSlug}`],
  ] as const) {
    await capturePage(page, url, path.join(root, "final", `${name}-top-${width}x${height}.png`));
    await capturePage(
      page,
      url,
      path.join(root, "final", `${name}-full-${width}x${height}.png`),
      true,
    );
  }
}

for (const width of [360, 768]) {
  const height = width === 768 ? 1024 : 800;
  await page.setViewportSize({ width, height });
  for (const variant of ["a", "b"] as const) {
    await capturePage(
      page,
      `/review/v2-3-1/mosaic/${variant}`,
      path.join(root, "options", `mosaic-${variant}-${width}x${height}.png`),
    );
    await capturePage(
      page,
      `/review/v2-3-1/reader/acca/${variant}`,
      path.join(root, "options", `reader-${variant}-${width}x${height}.png`),
    );
  }
}

const representatives = [
  ["ACCA", accaSlug],
  ["SentinAI", "apu-students-national-ai-competition-champions-2026"],
  ["JET", "apu-jet-engineering-smart-partnership-seed-grant"],
  ["MUBA", "muba-blockchain-hackathon-2026"],
  ["TEDx", "tedx-asia-pacific-u-room-to-breathe-2026"],
  [
    "Long headline",
    "advancing-sustainable-agriculture-through-innovation-at-the-third-international-conf-11572",
  ],
] as const;
await page.setViewportSize({ width: 768, height: 1024 });
const contactInputs: Array<{ input: Buffer; top: number; left: number }> = [];
for (const [index, [label, slug]] of representatives.entries()) {
  await ready(page, `/campus/story/${slug}`);
  const locator = page.locator(".v23-reader-hero").first();
  const itemPath = path.join(
    root,
    "crop-contact-sheets/items",
    `${String(index + 1).padStart(2, "0")}-${label.toLowerCase().replaceAll(" ", "-")}.png`,
  );
  await locator.screenshot({ path: itemPath, animations: "disabled" });
  const image = await sharp(itemPath)
    .resize(480, 280, { fit: "contain", background: "#f4f0e6" })
    .png()
    .toBuffer();
  const plate = await sharp({
    create: { width: 480, height: 320, channels: 3, background: "#f4f0e6" },
  })
    .composite([
      { input: image, top: 40, left: 0 },
      {
        input: Buffer.from(
          `<svg width="480" height="40"><text x="12" y="27" fill="#171b29" font-family="Arial" font-weight="700" font-size="17">${label}</text></svg>`,
        ),
        top: 0,
        left: 0,
      },
    ])
    .png()
    .toBuffer();
  contactInputs.push({ input: plate, top: Math.floor(index / 2) * 320, left: (index % 2) * 480 });
}
await sharp({ create: { width: 960, height: 960, channels: 3, background: "#f4f0e6" } })
  .composite(contactInputs)
  .png()
  .toFile(path.join(root, "crop-contact-sheets", "representative-reader-heroes.png"));

for (const [name, width, height] of [
  ["mosaic", 360, 800],
  ["mosaic", 430, 932],
  ["reader", 320, 568],
  ["reader", 430, 932],
] as const) {
  await comparison(
    path.join(root, "baseline", `${name}-top-${width}x${height}.png`),
    path.join(root, "final", `${name}-top-${width}x${height}.png`),
    path.join(root, "comparison", `${name}-${width}-baseline-v-final.png`),
    `${name} ${width}px`,
  );
}

await browser.close();
console.log("Captured V2.3.1 options, final evidence, contact sheet, and comparison boards.");
