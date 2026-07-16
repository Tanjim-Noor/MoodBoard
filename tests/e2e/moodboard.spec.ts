import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import path from "node:path";

const legacyStorySlug = "gpt-5-6-shifts-ai-toward-finished-work";
const legacyStoryHeadline = "GPT-5.6 shifts the AI contest toward finished work";
const legacyStoryUrl = `/story/${legacyStorySlug}`;
const referenceStorySlug = "microsoft-small-model-agents-everyday-tasks";
const referenceStoryHeadline = "Microsoft builds small AI agents for everyday computer tasks";
const referenceStoryUrl = `/reference/v2-1/story/${referenceStorySlug}`;
const rootStoryUrl = `/story/${referenceStorySlug}`;
const campusStorySlug = "prompt-to-pipeline-agentic-data-science-google-cloud";
const campusStoryHeadline = "Build an agentic data workflow with Google Cloud";
const campusStoryUrl = `/campus/story/${campusStorySlug}`;

async function settleLocalImages(page: Page) {
  for (const image of await page.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((node) => node.naturalWidth)).toBeGreaterThan(0);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
}

const cleanFullPageCapture = `
  .skip-link, .pwa-toast { display: none !important; }
  .bottom-nav, .reader-header, .v21-bottom-nav, .v21-reader-header { position: static !important; }
`;

test("V2.1 protected Mosaic and Reader preserve finite navigation and saved state", async ({
  page,
}) => {
  await page.goto("/reference/v2-1");
  await expect(page.getByRole("heading", { name: "AI & The Future of Work" })).toBeVisible();
  await expect(page.locator(".v21-primary-grid article")).toHaveCount(4);
  await expect(page.locator(".v21-support-grid article")).toHaveCount(2);
  await expect(page.getByRole("heading", { name: "End of today’s edition" })).toBeVisible();

  const firstStory = page.getByRole("link", { name: referenceStoryHeadline });
  await firstStory.scrollIntoViewIfNeeded();
  await firstStory.click();
  await expect(page).toHaveURL(new RegExp(`${referenceStorySlug}$`));
  await expect(page.getByRole("heading", { name: referenceStoryHeadline })).toBeVisible();
  await expect(page.locator(".v21-bottom-nav")).toHaveCount(0);
  await expect(page.locator("blockquote")).toHaveCount(1);
  await expect(page.getByText("Key fact", { exact: true })).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Read the record yourself." })).toBeVisible();

  await page.getByRole("button", { name: "Save story" }).click();
  await page.getByRole("button", { name: "Back to V2.1 Mosaic" }).click();
  await page.goto("/saved");
  await expect(page.getByRole("heading", { name: referenceStoryHeadline })).toBeVisible();
});

test("Root remains the finite V2.1 production edition", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "AI & The Future of Work" })).toBeVisible();
  await expect(page.locator(".v21-primary-grid article")).toHaveCount(4);
  await expect(page.locator(".v21-support-grid article")).toHaveCount(2);
  await expect(page.getByRole("heading", { name: "End of today’s edition" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "APU Opportunities & Innovation" })).toHaveCount(
    0,
  );
  await expect(page.getByRole("link", { name: "Campus", exact: true })).toHaveAttribute(
    "href",
    "/campus",
  );
});

test("Campus is the separate university Edition 022 with original local media", async ({
  page,
}) => {
  await page.goto("/campus");
  await expect(page.getByRole("heading", { name: "APU Opportunities & Innovation" })).toBeVisible();
  await expect(page.locator(".v21-primary-grid article")).toHaveCount(4);
  await expect(page.locator(".v21-support-grid article")).toHaveCount(2);
  await expect(
    page.getByRole("navigation", { name: "Campus topics" }).getByRole("link"),
  ).toHaveCount(12);
  await settleLocalImages(page);
  const imageSources = await page
    .locator(".v21-mosaic img")
    .evaluateAll((images) => images.map((image) => (image as HTMLImageElement).currentSrc));
  expect(imageSources).toHaveLength(7);
  expect(imageSources.every((source) => source.includes("/assets/editorial/apu-image-"))).toBe(
    true,
  );
});

test("all twelve Campus folios keep finite composition and direct Readers", async ({ page }) => {
  await page.goto("/campus");
  const topicLinks = page.getByRole("navigation", { name: "Campus topics" }).getByRole("link");
  await expect(topicLinks).toHaveCount(12);
  const topicPaths = await topicLinks.evaluateAll((links) =>
    links.map((link) => new URL((link as HTMLAnchorElement).href).pathname),
  );

  expect(new Set(topicPaths).size).toBe(12);
  for (const topicPath of topicPaths) {
    await page.goto(topicPath);
    await expect(page.locator(".v21-primary-grid article")).toHaveCount(4);
    await expect(page.locator(".v21-support-grid article")).toHaveCount(2);
    await expect(
      page.getByRole("navigation", { name: "Campus topics" }).locator('a[aria-current="page"]'),
    ).toHaveCount(1);
  }

  await page.goto("/campus/ai-digital-futures");
  await expect(page.getByRole("heading", { name: "AI & Digital Futures" })).toBeVisible();
  await page
    .getByRole("link", {
      name: "Ready to Build the Future? Your AI x Blockchain Journey Starts Here",
    })
    .click();
  await expect(page).toHaveURL(/\/campus\/story\/ready-to-build-the-future/);
  await page.getByRole("button", { name: "Back to Mosaic" }).click();
  await expect(page).toHaveURL(/\/campus\/ai-digital-futures$/);
});

test("Reader, source, save, share, scroll restoration, persistence, and offline flow", async ({
  context,
  page,
}) => {
  await page.goto("/campus");
  const firstStory = page.getByRole("link", { name: campusStoryHeadline });
  await firstStory.scrollIntoViewIfNeeded();

  await firstStory.click();
  const clickPosition = await page.evaluate(
    () =>
      JSON.parse(localStorage.getItem("moodboard:preferences:v1") ?? "{}")
        .campusMosaicScroll as number,
  );
  await expect(page).toHaveURL(new RegExp(`/campus/story/${campusStorySlug}$`));
  await expect(page.getByRole("heading", { name: campusStoryHeadline })).toBeVisible();
  await expect(page.locator(".v21-bottom-nav")).toHaveCount(0);

  await page.getByRole("button", { name: "Save story" }).click();
  await expect(page.getByRole("button", { name: "Remove story from saved" })).toBeVisible();

  await page.getByRole("button", { name: "Share story" }).click();
  await expect(page.getByText(/Story (link copied|shared)|Sharing is unavailable/)).toBeAttached();

  await page.locator(".v21-reader-sources").scrollIntoViewIfNeeded();
  await expect(page.getByRole("heading", { name: "Plan your next step" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Open registration/ })).toHaveAttribute(
    "href",
    /^https:\/\/youthos\.org/,
  );
  await expect(page.getByRole("heading", { name: "Read the record yourself." })).toBeVisible();
  const source = page.getByRole("link", { name: /^Open source:/ }).first();
  await expect(source).toHaveAttribute("href", /^https:\/\//);
  await expect(source).toHaveAttribute("target", "_blank");
  await expect(source).toHaveAttribute("rel", /noopener/);
  await page.getByRole("button", { name: "Back to Mosaic" }).click();
  await expect(page).toHaveURL(/\/campus$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(clickPosition);

  await page.goto("/saved");
  await expect(page.getByRole("heading", { name: campusStoryHeadline })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: campusStoryHeadline })).toBeVisible();

  await page.goto(campusStoryUrl);
  await page.waitForLoadState("networkidle");
  await expect
    .poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller)), {
      timeout: 60_000,
    })
    .toBe(true);
  await context.setOffline(true);
  try {
    await page.reload();
    await expect(page.getByRole("heading", { name: campusStoryHeadline })).toBeVisible();
    await page.goto("/saved");
    await expect(page.getByRole("heading", { name: campusStoryHeadline })).toBeVisible();
  } finally {
    await context.setOffline(false);
  }
});

test("Topics and local profile settings", async ({ page }) => {
  await page.goto("/topics");
  await page.getByRole("searchbox", { name: "Search topics" }).fill("climate");
  await expect(page.getByRole("heading", { name: "Climate signals" })).toBeVisible();
  await page.getByRole("button", { name: "Follow topic" }).click();
  await expect(page.getByRole("button", { name: "Following" })).toBeVisible();

  await page.goto("/profile");
  await expect(page.getByText("Climate signals")).toBeVisible();
  await page.getByLabel("Selected category").selectOption("World");
  await page.getByRole("radio", { name: /Large/ }).check();
  await page.getByRole("checkbox", { name: /Reduce motion/ }).check();
  await expect(page.locator("html")).toHaveAttribute("data-text-scale", "large");
  await expect(page.locator("html")).toHaveAttribute("data-reduce-motion", "true");

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "AI & The Future of Work" })).toBeVisible();
});

test("all six university cards route to event and non-event Readers", async ({ page }) => {
  const routes = [
    "prompt-to-pipeline-agentic-data-science-google-cloud",
    "acca-accelerate-programme-2026-briefing",
    "apu-students-national-ai-competition-champions-2026",
    "apu-jet-engineering-smart-partnership-seed-grant",
    "muba-blockchain-hackathon-2026",
    "tedx-asia-pacific-u-room-to-breathe-2026",
  ];
  await page.goto("/campus");
  await expect(page.locator(".v21-primary-grid article, .v21-support-grid article")).toHaveCount(6);
  for (const slug of routes) {
    await page.goto(`/campus/story/${slug}`);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Read the record yourself." })).toBeVisible();
  }
  await page.goto("/campus/story/apu-jet-engineering-smart-partnership-seed-grant");
  await expect(page.locator(".v21-reader-event")).toHaveCount(0);
  await page.goto("/campus/story/muba-blockchain-hackathon-2026");
  await expect(page.getByText("Not provided in the announcement").first()).toBeVisible();
});

test("Legacy direct story URLs remain readable", async ({ page }) => {
  await page.goto(legacyStoryUrl);
  await expect(page.getByRole("heading", { name: legacyStoryHeadline })).toBeVisible();
  await expect(page.locator(".bottom-nav")).toHaveCount(0);
});

test("keyboard focus, large text, and narrow reflow", async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 800 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeVisible();

  await page.goto("/profile");
  await page.getByRole("radio", { name: /Large/ }).check();
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-text-scale", "large");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => document.documentElement.clientWidth),
  );
});

const axeRoutes = [
  "/",
  rootStoryUrl,
  "/campus",
  "/campus/ai-digital-futures",
  campusStoryUrl,
  legacyStoryUrl,
  "/topics",
  "/saved",
  "/profile",
  "/about-sources",
  "/offline",
  "/not-a-real-route",
  "/reference/v2-1",
  referenceStoryUrl,
];

for (const viewport of [
  { width: 320, height: 568 },
  { width: 360, height: 800 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 412, height: 915 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
]) {
  test(`V2.1 responsive reflow ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/reference/v2-1");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      viewport.width,
    );
    await page.goto(referenceStoryUrl);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      viewport.width,
    );
  });
}

for (const viewport of [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
]) {
  test(`V2.1 protected visual check ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/reference/v2-1");
    await settleLocalImages(page);
    await page.screenshot({
      fullPage: false,
      path: path.join(
        "artifacts",
        "v2-2-university",
        "reference-check",
        `mosaic-top-${viewport.width}x${viewport.height}.png`,
      ),
      style: ".skip-link, .pwa-toast { display: none !important; }",
    });
    await page.screenshot({
      fullPage: true,
      path: path.join(
        "artifacts",
        "v2-2-university",
        "reference-check",
        `mosaic-full-${viewport.width}x${viewport.height}.png`,
      ),
      style: cleanFullPageCapture,
    });
    await page.goto(referenceStoryUrl);
    await settleLocalImages(page);
    await page.screenshot({
      fullPage: false,
      path: path.join(
        "artifacts",
        "v2-2-university",
        "reference-check",
        `reader-top-${viewport.width}x${viewport.height}.png`,
      ),
      style: ".skip-link, .pwa-toast { display: none !important; }",
    });
    await page.screenshot({
      fullPage: true,
      path: path.join(
        "artifacts",
        "v2-2-university",
        "reference-check",
        `reader-full-${viewport.width}x${viewport.height}.png`,
      ),
      style: cleanFullPageCapture,
    });
  });
}

for (const route of axeRoutes) {
  test(`@a11y axe has no violations on ${route}`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("h1").first()).toBeVisible();
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });
}

for (const viewport of [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
]) {
  test(`@visual responsive folio ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/campus");
    await expect(
      page.getByRole("heading", { name: "APU Opportunities & Innovation" }),
    ).toBeVisible();
    await settleLocalImages(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      viewport.width,
    );
    await page.screenshot({
      fullPage: true,
      path: path.join(
        "artifacts",
        "v2-2-university",
        "final",
        `mosaic-${viewport.width}x${viewport.height}.png`,
      ),
      style: cleanFullPageCapture,
    });

    await page.goto(campusStoryUrl);
    await expect(page.getByRole("heading", { name: campusStoryHeadline })).toBeVisible();
    await settleLocalImages(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      viewport.width,
    );
    await expect(page.locator(".v21-bottom-nav")).toHaveCount(0);
    await page.screenshot({
      fullPage: true,
      path: path.join(
        "artifacts",
        "v2-2-university",
        "final",
        `reader-${viewport.width}x${viewport.height}.png`,
      ),
      style: cleanFullPageCapture,
    });
  });
}
