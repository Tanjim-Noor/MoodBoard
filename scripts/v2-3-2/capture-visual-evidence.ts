import fs from "node:fs/promises";
import path from "node:path";
import { chromium, type Page } from "@playwright/test";
import sharp from "sharp";

const baseUrl = process.env.MOODBOARD_BASE_URL ?? "http://127.0.0.1:5173";
const root = path.resolve("artifacts/v2-3-2");
const previousRoot = path.resolve("artifacts/v2-3-1/final");
const widths = [320, 360, 390, 430, 768] as const;
const accaSlug = "acca-accelerate-programme-2026-briefing";
const viewportHeight = (width: number) =>
  width === 768 ? 1024 : width === 430 ? 932 : width === 390 ? 844 : width === 320 ? 568 : 800;

async function ready(page: Page, url: string, canonical = true) {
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
  if (canonical) {
    await page.addStyleTag({ content: ".pwa-toast { display: none !important; }" });
  }
}

async function capturePage(page: Page, url: string, output: string, fullPage = false) {
  await ready(page, url);
  await page.screenshot({ path: output, fullPage, animations: "disabled" });
}

async function captureLocator(page: Page, selector: string, output: string) {
  const locator = page.locator(selector).first();
  await locator.scrollIntoViewIfNeeded();
  await locator.screenshot({ path: output, animations: "disabled" });
}

async function comparison(previous: string, current: string, output: string, label: string) {
  const [left, right] = await Promise.all([
    sharp(previous).resize({ width: 430 }).png().toBuffer(),
    sharp(current).resize({ width: 430 }).png().toBuffer(),
  ]);
  const leftMeta = await sharp(left).metadata();
  const rightMeta = await sharp(right).metadata();
  const height = Math.max(leftMeta.height ?? 0, rightMeta.height ?? 0);
  const header = Buffer.from(
    `<svg width="860" height="58"><rect width="860" height="58" fill="#172033"/><text x="18" y="36" fill="#fff" font-family="Arial" font-size="17">${label}: V2.3.1</text><text x="448" y="36" fill="#fff" font-family="Arial" font-size="17">V2.3.2 selected</text></svg>`,
  );
  await sharp({ create: { width: 860, height: height + 58, channels: 3, background: "#f4f0e6" } })
    .composite([
      { input: header, top: 0, left: 0 },
      { input: left, top: 58, left: 0 },
      { input: right, top: 58, left: 430 },
    ])
    .png()
    .toFile(output);
}

async function reviewIndex() {
  const reviews = JSON.parse(
    await fs.readFile(
      path.resolve("content/presentation/2026-07-17-v2-3-2/visual-reviews.json"),
      "utf8",
    ),
  ) as Array<{ priority: string; contactSheet: string }>;
  for (const [name, records] of [
    ["p0-contact-sheet-index", reviews.filter((review) => review.priority === "P0")],
    ["all-contact-sheet-index", reviews],
  ] as const) {
    const width = 1200;
    const itemWidth = 380;
    const itemHeight = 176;
    const columns = 3;
    const rows = Math.ceil(records.length / columns);
    const inputs = await Promise.all(
      records.map(async (record, index) => ({
        input: await sharp(path.resolve(record.contactSheet))
          .resize({ width: itemWidth, height: itemHeight, fit: "contain", background: "#d8d2c8" })
          .png()
          .toBuffer(),
        top: 58 + Math.floor(index / columns) * itemHeight,
        left: 20 + (index % columns) * 390,
      })),
    );
    const header = Buffer.from(
      `<svg width="${width}" height="58"><rect width="${width}" height="58" fill="#172033"/><text x="20" y="36" fill="#fff" font-family="Arial" font-size="19" font-weight="700">V2.3.2 ${name === "p0-contact-sheet-index" ? "P0 crop review" : "all crop reviews"} · ${records.length} assets · publication human-pending</text></svg>`,
    );
    await sharp({
      create: { width, height: 58 + rows * itemHeight, channels: 3, background: "#d8d2c8" },
    })
      .composite([{ input: header, top: 0, left: 0 }, ...inputs])
      .png()
      .toFile(path.join(root, "review", `${name}.png`));
  }
}

for (const directory of ["baseline", "options", "final", "comparison", "states", "review"]) {
  await fs.mkdir(path.join(root, directory), { recursive: true });
}

for (const width of widths) {
  const height = viewportHeight(width);
  for (const name of ["mosaic", "reader"] as const) {
    for (const position of ["top", "full"] as const) {
      const filename = `${name}-${position}-${width}x${height}.png`;
      await fs.copyFile(path.join(previousRoot, filename), path.join(root, "baseline", filename));
    }
  }
}

const browser = await chromium.launch();
const page = await browser.newPage();
await page.emulateMedia({ reducedMotion: "reduce" });

for (const width of widths) {
  const height = viewportHeight(width);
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

for (const width of [360, 768] as const) {
  const height = viewportHeight(width);
  await page.setViewportSize({ width, height });
  await capturePage(
    page,
    "/review/v2-3-2/mosaic/a-plus",
    path.join(root, "options", `mosaic-a-plus-${width}x${height}.png`),
  );
  await capturePage(
    page,
    "/review/v2-3-2/reader/acca/b2",
    path.join(root, "options", `reader-b2-${width}x${height}.png`),
  );
}

await page.setViewportSize({ width: 768, height: 1024 });
await ready(page, "/campus");
await captureLocator(
  page,
  ".v23-topic-opener",
  path.join(root, "final", "mosaic-topic-opener-768.png"),
);
await captureLocator(
  page,
  ".v23-primary-sequence",
  path.join(root, "final", "mosaic-primary-stories-768.png"),
);
await captureLocator(page, ".v23-colophon", path.join(root, "final", "mosaic-colophon-768.png"));

await ready(page, `/campus/story/${accaSlug}`);
await captureLocator(page, ".v23-reader-hero", path.join(root, "final", "reader-b2-hero-768.png"));
await captureLocator(page, ".v232-pathway", path.join(root, "final", "reader-pathway-768.png"));
await captureLocator(
  page,
  ".v23-block--event",
  path.join(root, "final", "reader-practical-unit-768.png"),
);
await captureLocator(
  page,
  ".v231-original-record",
  path.join(root, "final", "reader-original-record-768.png"),
);

await page.setViewportSize({ width: 360, height: 800 });
await ready(page, "/campus", false);
await page.evaluate(() => {
  document.querySelector(".pwa-toast")?.remove();
  const toast = document.createElement("aside");
  toast.className = "pwa-toast";
  toast.setAttribute("role", "status");
  toast.innerHTML =
    "<div><p>This edition is ready to read offline.</p></div><button type='button'>Dismiss</button>";
  document.body.append(toast);
});
await page.screenshot({
  path: path.join(root, "states", "pwa-offline-ready-360x800.png"),
  animations: "disabled",
});

await ready(page, `/campus/story/${accaSlug}`);
const saveButton = page.getByRole("button", { name: "Save story" });
if (await saveButton.isVisible()) await saveButton.click();
await page.screenshot({
  path: path.join(root, "states", "reader-saved-360x800.png"),
  animations: "disabled",
});

for (const [name, width] of [
  ["mosaic", 360],
  ["mosaic", 768],
  ["reader", 360],
  ["reader", 768],
] as const) {
  const height = viewportHeight(width);
  await comparison(
    path.join(root, "baseline", `${name}-top-${width}x${height}.png`),
    path.join(root, "final", `${name}-top-${width}x${height}.png`),
    path.join(root, "comparison", `${name}-${width}-v2-3-1-v-v2-3-2.png`),
    `${name} ${width}px`,
  );
}

await reviewIndex();
await browser.close();
console.log(
  "Captured V2.3.2 canonical, option, state, comparison, targeted and crop-review evidence.",
);
