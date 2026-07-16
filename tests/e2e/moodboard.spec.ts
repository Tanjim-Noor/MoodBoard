import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import path from "node:path";

const storySlug = "gpt-5-6-shifts-ai-toward-finished-work";
const storyHeadline = "GPT-5.6 shifts the AI contest toward finished work";
const storyUrl = `/story/${storySlug}`;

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
  .bottom-nav, .reader-header { position: static !important; }
`;

test("Mosaic category and finite story structure", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Your finite view of what matters now." }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /^Read story/ })).toHaveCount(4);

  await page.getByRole("button", { name: "World" }).click();
  await expect(page.getByRole("button", { name: "World" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("heading", { name: "World fractures" })).toBeVisible();
});

test("Reader, source, save, share, scroll restoration, persistence, and offline flow", async ({
  context,
  page,
}) => {
  await page.goto("/");
  const firstStory = page.getByRole("link", { name: /^Read story 1:/ });
  await firstStory.scrollIntoViewIfNeeded();

  await firstStory.click();
  const clickPosition = await page.evaluate(
    () =>
      JSON.parse(localStorage.getItem("moodboard:preferences:v1") ?? "{}").mosaicScroll as number,
  );
  await expect(page).toHaveURL(new RegExp(`${storySlug}$`));
  await expect(page.getByRole("heading", { name: storyHeadline })).toBeVisible();
  await expect(page.locator(".bottom-nav")).toHaveCount(0);

  await page.getByRole("button", { name: "Save story" }).click();
  await expect(page.getByRole("button", { name: "Remove story from saved" })).toBeVisible();

  await page.getByRole("button", { name: "Share story" }).click();
  await expect(page.getByText(/Story (link copied|shared)|Sharing is unavailable/)).toBeAttached();

  await page.getByRole("link", { name: /MoodBoard synthesis based/ }).click();
  await expect(page.getByRole("heading", { name: "Read the record yourself." })).toBeVisible();
  const source = page.getByRole("link", { name: /^Open source:/ }).first();
  await expect(source).toHaveAttribute("href", /^https:\/\//);
  await expect(source).toHaveAttribute("target", "_blank");
  await expect(source).toHaveAttribute("rel", /noopener/);
  await expect(page.getByText(/External sources need a connection/)).toBeVisible();

  await page.getByRole("button", { name: "Back to Mosaic" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(clickPosition);

  await page.goto("/saved");
  await expect(page.getByRole("heading", { name: storyHeadline })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: storyHeadline })).toBeVisible();

  await page.goto(storyUrl);
  await page.waitForLoadState("networkidle");
  await context.setOffline(true);
  try {
    await page.reload();
    await expect(page.getByRole("heading", { name: storyHeadline })).toBeVisible();
    await page.goto("/saved");
    await expect(page.getByRole("heading", { name: storyHeadline })).toBeVisible();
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
  await expect(page.getByRole("heading", { name: "World fractures" })).toBeVisible();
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
  storyUrl,
  "/topics",
  "/saved",
  "/profile",
  "/about-sources",
  "/offline",
  "/not-a-real-route",
];

for (const route of axeRoutes) {
  test(`@a11y axe has no violations on ${route}`, async ({ page }) => {
    await page.goto(route);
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
    await page.goto("/");
    await settleLocalImages(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      viewport.width,
    );
    await page.screenshot({
      fullPage: true,
      path: path.join("artifacts", "visual", `mosaic-${viewport.width}x${viewport.height}.png`),
      style: cleanFullPageCapture,
    });

    await page.goto(storyUrl);
    await settleLocalImages(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      viewport.width,
    );
    await expect(page.locator(".bottom-nav")).toHaveCount(0);
    await page.screenshot({
      fullPage: true,
      path: path.join("artifacts", "visual", `reader-${viewport.width}x${viewport.height}.png`),
      style: cleanFullPageCapture,
    });
  });
}
