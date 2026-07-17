import fs from "node:fs/promises";
import path from "node:path";
import { chromium, type Page } from "@playwright/test";
import sharp from "sharp";

const baseUrl = process.env.MOODBOARD_BASE_URL ?? "http://127.0.0.1:5173";
const root = path.resolve("artifacts/v2-3-3");
const baselineRoot = path.resolve("artifacts/v2-3-2/final");
const widths = [320, 360, 390, 430, 768] as const;
const accaSlug = "acca-accelerate-programme-2026-briefing";
const viewportHeight = (width: number) =>
  width === 768 ? 1024 : width === 430 ? 932 : width === 390 ? 844 : width === 320 ? 568 : 800;
const decodedAudit: Array<{ url: string; viewport: number; images: Array<{ alt: string; src: string; naturalWidth: number; naturalHeight: number }> }> = [];

async function primeAndDecode(page: Page, url: string, viewport: number, canonical = true) {
  await page.goto(`${baseUrl}${url}`, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    const step = Math.max(240, Math.floor(window.innerHeight * 0.75));
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }
    window.scrollTo(0, 0);
    await Promise.all(
      [...document.images].map(async (image) => {
        try {
          await image.decode();
        } catch {
          await new Promise<void>((resolve) => {
            if (image.complete) return resolve();
            image.addEventListener("load", () => resolve(), { once: true });
            image.addEventListener("error", () => resolve(), { once: true });
          });
        }
      }),
    );
  });
  if (canonical) await page.addStyleTag({ content: ".pwa-toast { display: none !important; }" });
  const images = await page.locator("img").evaluateAll((nodes) =>
    nodes.map((node) => {
      const image = node as HTMLImageElement;
      return { alt: image.alt, src: image.currentSrc, naturalWidth: image.naturalWidth, naturalHeight: image.naturalHeight };
    }),
  );
  decodedAudit.push({ url, viewport, images });
  if (images.some((image) => image.naturalWidth === 0 || image.naturalHeight === 0)) {
    throw new Error(`${url} at ${viewport}px contains an undecoded image.`);
  }
}

async function capturePage(page: Page, url: string, output: string, width: number, fullPage = false) {
  await primeAndDecode(page, url, width);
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
  const [leftMeta, rightMeta] = await Promise.all([sharp(left).metadata(), sharp(right).metadata()]);
  const height = Math.max(leftMeta.height ?? 0, rightMeta.height ?? 0);
  const header = Buffer.from(
    `<svg width="860" height="58"><rect width="860" height="58" fill="#172033"/><text x="18" y="36" fill="#fff" font-family="Arial" font-size="17">${label}: V2.3.2</text><text x="448" y="36" fill="#fff" font-family="Arial" font-size="17">V2.3.3 mandatory image</text></svg>`,
  );
  await sharp({ create: { width: 860, height: height + 58, channels: 3, background: "#f4f0e6" } })
    .composite([{ input: header, top: 0, left: 0 }, { input: left, top: 58, left: 0 }, { input: right, top: 58, left: 430 }])
    .png()
    .toFile(output);
}

async function reviewIndex() {
  const reviews = JSON.parse(
    await fs.readFile(path.resolve("content/presentation/2026-07-17-v2-3-3/visual-reviews.json"), "utf8"),
  ) as Array<{ previousMode: string; contactSheet: string }>;
  for (const [name, records] of [
    ["restored-contact-sheet-index", reviews.filter((review) => review.previousMode === "text-first")],
    ["all-contact-sheet-index", reviews],
  ] as const) {
    const width = 1200;
    const itemWidth = 380;
    const itemHeight = 300;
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
      `<svg width="${width}" height="58"><rect width="${width}" height="58" fill="#172033"/><text x="20" y="36" fill="#fff" font-family="Arial" font-size="19" font-weight="700">V2.3.3 ${name.replaceAll("-", " ")} · ${records.length} stories · publication human-pending</text></svg>`,
    );
    await sharp({ create: { width, height: 58 + rows * itemHeight, channels: 3, background: "#d8d2c8" } })
      .composite([{ input: header, top: 0, left: 0 }, ...inputs])
      .png()
      .toFile(path.join(root, "review", `${name}.png`));
  }
}

for (const directory of ["baseline", "final", "comparison", "states", "review", "skill-dry-run"]) {
  await fs.mkdir(path.join(root, directory), { recursive: true });
}

for (const width of widths) {
  const height = viewportHeight(width);
  for (const name of ["mosaic", "reader"] as const) {
    for (const position of ["top", "full"] as const) {
      const filename = `${name}-${position}-${width}x${height}.png`;
      await fs.copyFile(path.join(baselineRoot, filename), path.join(root, "baseline", filename));
    }
  }
}

const browser = await chromium.launch();
const page = await browser.newPage();
await page.emulateMedia({ reducedMotion: "reduce" });

for (const width of widths) {
  const height = viewportHeight(width);
  await page.setViewportSize({ width, height });
  await capturePage(page, "/campus", path.join(root, "final", `mosaic-top-${width}x${height}.png`), width);
  await capturePage(page, "/campus", path.join(root, "final", `mosaic-full-${width}x${height}.png`), width, true);
  await capturePage(page, `/campus/story/${accaSlug}`, path.join(root, "final", `reader-top-${width}x${height}.png`), width);
  await capturePage(page, `/campus/story/${accaSlug}`, path.join(root, "final", `reader-full-${width}x${height}.png`), width, true);
}

for (const width of [360, 768] as const) {
  await page.setViewportSize({ width, height: viewportHeight(width) });
  await primeAndDecode(page, "/campus", width);
  const cards = page.locator(".v23-story-card");
  for (let index = 0; index < 6; index += 1) {
    await cards.nth(index).scrollIntoViewIfNeeded();
    await cards.nth(index).screenshot({ path: path.join(root, "final", `mosaic-card-${index + 1}-${width}.png`), animations: "disabled" });
  }
}

await page.setViewportSize({ width: 768, height: 1024 });
await primeAndDecode(page, "/campus", 768);
await captureLocator(page, ".v23-primary-sequence", path.join(root, "final", "mosaic-primary-balance-768.png"));
await captureLocator(page, ".v233-context", path.join(root, "final", "mosaic-topic-pathway-768.png"));
await captureLocator(page, ".v23-colophon", path.join(root, "final", "mosaic-colophon-768.png"));

for (const [slug, name] of [
  [accaSlug, "acca-b2-human"],
  ["prompt-to-pipeline-agentic-data-science-google-cloud", "prompt-speaker"],
  ["muba-blockchain-hackathon-2026", "muba-identity"],
  ["tedx-asia-pacific-u-room-to-breathe-2026", "tedx-speakers"],
] as const) {
  await primeAndDecode(page, `/campus/story/${slug}`, 768);
  await captureLocator(page, ".v23-reader-hero", path.join(root, "final", `reader-hero-${name}-768.png`));
}

await primeAndDecode(page, `/campus/story/${accaSlug}`, 768);
await captureLocator(page, ".v231-original-record", path.join(root, "final", "reader-original-record-768.png"));
await captureLocator(page, ".v232-pathway", path.join(root, "final", "reader-pathway-768.png"));

await page.setViewportSize({ width: 360, height: 800 });
await primeAndDecode(page, "/campus", 360, false);
await page.evaluate(() => {
  document.querySelector(".pwa-toast")?.remove();
  const toast = document.createElement("div");
  toast.className = "pwa-toast";
  toast.setAttribute("role", "status");
  toast.innerHTML = "<div><p>This edition is ready to read offline.</p></div><button type='button'>Dismiss</button>";
  document.body.append(toast);
});
await page.screenshot({ path: path.join(root, "states", "pwa-offline-ready-360x800.png"), animations: "disabled" });

await primeAndDecode(page, `/campus/story/${accaSlug}`, 360);
const saveButton = page.getByRole("button", { name: "Save story" });
if (await saveButton.isVisible()) await saveButton.click();
await page.screenshot({ path: path.join(root, "states", "reader-saved-360x800.png"), animations: "disabled" });

for (const [name, width] of [["mosaic", 360], ["mosaic", 768], ["reader", 360], ["reader", 768]] as const) {
  const height = viewportHeight(width);
  await comparison(
    path.join(root, "baseline", `${name}-top-${width}x${height}.png`),
    path.join(root, "final", `${name}-top-${width}x${height}.png`),
    path.join(root, "comparison", `${name}-${width}-v2-3-2-v-v2-3-3.png`),
    `${name} ${width}px`,
  );
}

await reviewIndex();
await fs.writeFile(path.join(root, "review", "decoded-image-audit.json"), `${JSON.stringify(decodedAudit, null, 2)}\n`);
await browser.close();
console.log("Captured V2.3.3 mandatory-image canonical, card, Reader, comparison, state and decoded-image evidence.");
