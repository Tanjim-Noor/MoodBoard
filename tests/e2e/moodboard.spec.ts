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
const campusV2StoryUrl = `/campus-v2/story/${campusStorySlug}`;

async function settleLocalImages(page: Page) {
  for (const image of await page.locator("img").all()) {
    if (!(await image.isVisible())) continue;
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((node) => node.naturalWidth)).toBeGreaterThan(0);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
}

const cleanFullPageCapture = `
  .skip-link, .pwa-toast { display: none !important; }
  .bottom-nav, .reader-header, .v21-bottom-nav, .v21-reader-header, .v23-reader-header { position: static !important; }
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
  await expect(page.getByRole("link", { name: "Campus V2", exact: true })).toHaveAttribute(
    "href",
    "/campus-v2",
  );
});

test("edition categories use the root navigation contract on every public edition", async ({
  page,
}) => {
  const expectedLabels = ["For You", "Campus", "Campus V2", "Tech", "World", "Culture", "Business"];
  const routes = [
    { path: "/", active: "For You" },
    { path: "/campus", active: "Campus" },
    { path: "/campus-v2", active: "Campus V2" },
  ];
  let baselineStyle: Record<string, string> | undefined;

  for (const route of routes) {
    await page.goto(route.path);
    const navigation = page.getByRole("navigation", { name: "Edition categories" });
    await expect(navigation).toHaveClass("v21-category-rail");
    await expect(navigation.getByRole("link")).toHaveText(expectedLabels);
    await expect(navigation.locator('a[aria-current="page"]')).toHaveText(route.active);

    const style = await navigation.evaluate((element) => {
      const navigationStyle = getComputedStyle(element);
      const linkStyle = getComputedStyle(element.querySelector('a[href="/topics"]')!);
      return {
        backgroundColor: navigationStyle.backgroundColor,
        borderBottomWidth: navigationStyle.borderBottomWidth,
        display: navigationStyle.display,
        fontFamily: navigationStyle.fontFamily,
        gap: navigationStyle.gap,
        linkFontSize: linkStyle.fontSize,
        linkFontWeight: linkStyle.fontWeight,
        paddingLeft: navigationStyle.paddingLeft,
      };
    });
    baselineStyle ??= style;
    expect(style).toEqual(baselineStyle);
  }
});

test("Original Campus matches the first published university collection", async ({ page }) => {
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

test("Campus and Campus V2 coexist without replacing the original Campus routes", async ({
  page,
}) => {
  await page.goto("/campus");
  await expect(page.locator(".v21-mosaic")).toBeVisible();
  await expect(page.locator(".v23-shell")).toHaveCount(0);

  await page.goto("/campus-v2");
  await expect(page.locator(".v23-shell")).toHaveAttribute("data-presentation-version", "2.3.4");
  await expect(page.getByRole("link", { name: "Campus", exact: true })).toHaveAttribute(
    "href",
    "/campus",
  );
  await expect(page.getByRole("link", { name: "Campus V2", exact: true })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(page.getByText("Art direction candidate", { exact: true })).toHaveCount(0);
  await page.locator(".v23-edition-index summary").click();
  const topicPaths = await page
    .getByRole("navigation", { name: "Campus topics" })
    .getByRole("link")
    .evaluateAll((links) =>
      links.map((link) => new URL((link as HTMLAnchorElement).href).pathname),
    );
  expect(topicPaths).toHaveLength(12);
  expect(topicPaths.every((pathName) => pathName.startsWith("/campus-v2"))).toBe(true);

  await page.getByRole("link", { name: campusStoryHeadline }).click();
  await expect(page).toHaveURL(campusV2StoryUrl);
  await expect(page.locator(".v23-reader-shell")).toHaveAttribute(
    "data-presentation-version",
    "2.3.4",
  );
  await expect(page.getByText(/calmer Reader treatment/)).toHaveCount(0);
  await page.getByRole("button", { name: "Back to Mosaic" }).click();
  await expect(page).toHaveURL(/\/campus-v2$/);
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

  await page.goto("/campus");
  await expect(page.locator("html")).toHaveAttribute("data-text-scale", "large");
  await expect(page.locator(".v21-primary-grid")).toHaveCSS("grid-template-columns", /.+/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => document.documentElement.clientWidth),
  );
});

const axeRoutes = [
  "/",
  rootStoryUrl,
  "/campus",
  "/campus-v2",
  "/campus/ai-digital-futures",
  campusStoryUrl,
  "/campus/story/acca-accelerate-programme-2026-briefing",
  "/campus/story/apu-students-national-ai-competition-champions-2026",
  "/campus/story/apu-jet-engineering-smart-partnership-seed-grant",
  "/campus/story/muba-blockchain-hackathon-2026",
  "/campus/story/tedx-asia-pacific-u-room-to-breathe-2026",
  "/campus-v2/story/prompt-to-pipeline-agentic-data-science-google-cloud",
  legacyStoryUrl,
  "/topics",
  "/saved",
  "/profile",
  "/about-sources",
  "/offline",
  "/not-a-real-route",
  "/reference/v2-1",
  referenceStoryUrl,
  "/review/v2-3-4/folio/balanced",
  "/review/v2-3-4/reader/acca-accelerate-programme-2026-briefing/balanced",
  "/review/v2-3-4/reference/technical-blueprint",
];

test("V2.3.4 balanced art direction varies flagship silhouettes and opens the calmer Reader", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/review/v2-3-4/folio/balanced");
  await expect(
    page.getByText("balanced option · human acceptance pending", { exact: true }),
  ).toBeVisible();
  await expect(
    page.locator('.v23-story-card[data-art-direction-family="technical-blueprint"]'),
  ).toHaveCount(1);
  await expect(
    page.locator('.v23-story-card[data-art-direction-family="qualification-pathway"]'),
  ).toHaveCount(1);
  await expect(
    page.locator('.v23-story-card[data-art-direction-family="achievement-record"]'),
  ).toHaveCount(1);
  await expect(
    page.locator('.v23-story-card[data-art-direction-family="documentary-statement"]'),
  ).toHaveCount(1);
  await expect(
    page.locator('.v23-story-card[data-art-direction-family="deadline-opportunity"]'),
  ).toHaveCount(1);
  await expect(
    page.locator('.v23-story-card[data-art-direction-family="culture-poster"]'),
  ).toHaveCount(1);
  const silhouettes = await page
    .locator(".v23-primary-sequence article")
    .evaluateAll((cards) => cards.map((card) => card.getAttribute("data-art-silhouette")));
  expect(new Set(silhouettes).size).toBeGreaterThanOrEqual(3);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.getByRole("link", { name: "A faster route toward ACCA qualification" }).click();
  await expect(page).toHaveURL(
    /\/review\/v2-3-4\/reader\/acca-accelerate-programme-2026-briefing\/balanced$/,
  );
  await expect(
    page.getByText("qualification pathway · calmer Reader treatment", { exact: true }),
  ).toBeVisible();
  await expect(page.locator(".v23-reader-hero img")).toHaveCount(1);
  await expect(page.getByText("Original APU announcement", { exact: true })).toBeVisible();
});

test("V2.3.4 exposes all reference families and three bounded folio options", async ({ page }) => {
  for (const option of ["restrained", "balanced", "expressive"]) {
    await page.goto(`/review/v2-3-4/folio/${option}`);
    await expect(
      page.getByText(`${option} option · human acceptance pending`, { exact: true }),
    ).toBeVisible();
  }
  await page.goto("/review/v2-3-4/reference/technical-blueprint");
  await expect(page.getByRole("heading", { name: "technical blueprint" })).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Reference treatments" }).getByRole("link"),
  ).toHaveCount(8);
});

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

test("V2.3.3 selected phone composition reaches an image-led first story in one viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/review/v2-3-3/mosaic/mandatory-image");
  await expect(page.locator(".v23-shell")).toHaveAttribute("data-visual-variant", "selected");
  await expect(page.locator(".v23-shell")).toHaveAttribute("data-presentation-version", "2.3.3");
  await expect(page.locator(".v23-shell")).toHaveAttribute("data-media-policy", "mandatory-image");
  await expect(page.getByRole("link", { name: "Topics", exact: true })).toHaveCount(1);
  await expect(page.getByRole("link", { name: "Saved", exact: true })).toHaveCount(1);
  await expect(page.getByText("Visual rhythm")).toHaveCount(0);
  const firstStory = await page.locator(".v23-story-card").first().boundingBox();
  expect(firstStory?.y).toBeLessThan(800);
  await expect(page.locator(".v23-story-card__image img").first()).toBeVisible();
});

test("V2.3.3 Reader uses B2-Human crop, post-intro pathway and decoded original", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/review/v2-3-3/reader/acca/b2-human");
  await expect(page.locator(".v23-reader-shell")).toHaveAttribute(
    "data-presentation-version",
    "2.3.3",
  );
  await expect(page.locator(".v23-reader-shell")).toHaveAttribute(
    "data-media-policy",
    "mandatory-image",
  );
  await expect(page.locator(".v232-reader-hero-image img")).toBeVisible();
  await expect(page.locator(".v232-pathway")).toContainText("Attend the briefing");
  await expect(page.locator(".v232-pathway")).toContainText("Confirm eligibility");
  await expect(page.locator(".v232-pathway")).toContainText("Submit the official form");
  await expect(page.locator(".v23-block--eligibility")).toHaveCount(0);
  await expect(page.locator(".v23-block--registration")).toHaveCount(0);
  await expect(page.locator(".v23-block--pathway")).toHaveCount(0);
  await expect(page.locator(".v23-block--people")).toHaveCount(0);
  await expect(page.locator(".v23-block--next-step")).toHaveCount(0);
  await expect(page.locator(".v231-practical-action")).toHaveCount(1);
  await expect(page.locator(".v231-original-record figcaption")).toContainText(
    "Original APU announcement",
  );
  expect(
    await page
      .locator(".v231-original-record img")
      .evaluate((image) => (image as HTMLImageElement).naturalWidth),
  ).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test("V2.3.1 protected A and B review routes remain available", async ({ page }) => {
  for (const option of ["a", "b"]) {
    await page.goto(`/review/v2-3-1/mosaic/${option}`);
    await expect(page.locator(".v23-shell")).toHaveAttribute("data-visual-variant", option);
    await page.goto(`/review/v2-3-1/reader/acca/${option}`);
    await expect(page.locator(".v23-reader-shell")).toHaveAttribute("data-visual-variant", option);
    await expect(page.locator(".v23-reader-shell")).toHaveAttribute(
      "data-presentation-version",
      "2.3.1",
    );
  }
  await page.goto("/review/v2-3-1/reader/acca/a");
  await expect(page.locator(".v231-pathway-hero")).toBeVisible();
});

test("V2.3.2 A+ and B2 review routes remain available", async ({ page }) => {
  await page.goto("/review/v2-3-2/mosaic/a-plus");
  await expect(page.locator(".v23-shell")).toHaveAttribute("data-presentation-version", "2.3.2");
  await page.goto("/review/v2-3-2/reader/acca/b2");
  await expect(page.locator(".v23-reader-shell")).toHaveAttribute(
    "data-presentation-version",
    "2.3.2",
  );
});

test("V2.3.3 mandatory-image review routes remain available", async ({ page }) => {
  await page.goto("/review/v2-3-3/mosaic/mandatory-image");
  await expect(page.locator(".v23-shell")).toHaveAttribute("data-presentation-version", "2.3.3");
  await expect(page.locator('.v23-story-card[data-media-mode="image"]')).toHaveCount(6);
  await page.goto("/review/v2-3-3/reader/acca/b2-human");
  await expect(page.locator(".v23-reader-shell")).toHaveAttribute(
    "data-presentation-version",
    "2.3.3",
  );
  await expect(page.locator(".v23-reader-hero img")).toBeVisible();
});

const v23RepresentativeReaders = [
  ["opportunity", "prompt-to-pipeline-agentic-data-science-google-cloud", "text-led-coverline"],
  ["career guidance", "acca-accelerate-programme-2026-briefing", "blueprint-plate"],
  ["achievement", "apu-students-national-ai-competition-champions-2026", "achievement-record"],
  ["partnership", "apu-jet-engineering-smart-partnership-seed-grant", "partnership-document"],
  ["competition", "muba-blockchain-hackathon-2026", "deadline-board"],
  ["culture", "tedx-asia-pacific-u-room-to-breathe-2026", "culture-poster"],
] as const;

for (const [kind, slug, variant] of v23RepresentativeReaders) {
  test(`V2.3 ${kind} Reader uses ${variant}`, async ({ page }) => {
    await page.goto(`/campus/story/${slug}`);
    await expect(page.locator(".v23-reader-shell")).toHaveAttribute("data-variant", variant);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator(".v23-reader-hero img")).toBeVisible();
    await expect(page.getByRole("heading", { name: /^Sources \(\d+\)$/ })).toBeVisible();
    await expect(page.locator(".v21-bottom-nav")).toHaveCount(0);
  });
}

test("@visual V2.3 adaptive topic and Reader showcase 390x844", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 390, height: 844 });
  const topicRoutes = [
    ["experimental-futures", "/campus/ai-digital-futures"],
    ["institutional-partnerships", "/campus/partnerships-global-pathways"],
    ["reflective-culture", "/campus/culture-sport-campus-life"],
  ] as const;
  for (const [name, route] of topicRoutes) {
    await page.goto(route);
    await expect(page.locator(".v23-mosaic")).toBeVisible();
    await expect(page.locator("h1")).toBeVisible();
    await settleLocalImages(page);
    await page.screenshot({
      fullPage: true,
      path: path.join("artifacts", "v2-3", "showcase", `topic-${name}-full-390x844.png`),
      style: cleanFullPageCapture,
    });
  }
  const readerRoutes = [
    ["acca-career", "acca-accelerate-programme-2026-briefing"],
    ["sentinai-achievement", "apu-students-national-ai-competition-champions-2026"],
    ["jet-partnership", "apu-jet-engineering-smart-partnership-seed-grant"],
    ["muba-competition", "muba-blockchain-hackathon-2026"],
    ["tedx-culture", "tedx-asia-pacific-u-room-to-breathe-2026"],
  ] as const;
  for (const [name, slug] of readerRoutes) {
    await page.goto(`/campus/story/${slug}`);
    await expect(page.locator(".v23-reader-shell")).toBeVisible();
    await expect(page.locator("h1")).toBeVisible();
    await settleLocalImages(page);
    await page.screenshot({
      fullPage: false,
      path: path.join("artifacts", "v2-3", "showcase", `reader-${name}-top-390x844.png`),
      style: ".skip-link, .pwa-toast { display: none !important; }",
    });
    await page.screenshot({
      fullPage: true,
      path: path.join("artifacts", "v2-3", "showcase", `reader-${name}-full-390x844.png`),
      style: cleanFullPageCapture,
    });
  }
});

for (const viewport of [
  { width: 320, height: 568 },
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
]) {
  test(`V2.3 responsive reflow ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const route of [
      "/campus",
      ...v23RepresentativeReaders.map(([, slug]) => `/campus/story/${slug}`),
    ]) {
      await page.goto(route);
      await expect(page.locator("h1")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        viewport.width,
      );
    }
  });
}

test("V2.3 reflows at 200% CSS zoom and with long factual labels", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/campus/story/acca-accelerate-programme-2026-briefing");
  await page.evaluate(() => {
    document.documentElement.style.zoom = "2";
    const headline = document.querySelector("h1");
    if (headline)
      headline.textContent =
        "A deliberately long factual Campus headline verifies that evidence-led editorial copy grows without clipping or horizontal scrolling";
    const publisher = document.querySelector(".v23-reader-sources strong");
    if (publisher)
      publisher.textContent =
        "A deliberately long source and publisher name for responsive evidence";
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => document.documentElement.clientWidth),
  );
});

for (const viewport of [
  { width: 320, height: 568 },
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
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
  { width: 320, height: 568 },
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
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
      fullPage: false,
      path: path.join(
        "artifacts",
        "v2-3",
        "final",
        `mosaic-top-${viewport.width}x${viewport.height}.png`,
      ),
      style: ".skip-link, .pwa-toast { display: none !important; }",
    });
    await page.screenshot({
      fullPage: true,
      path: path.join(
        "artifacts",
        "v2-3",
        "final",
        `mosaic-full-${viewport.width}x${viewport.height}.png`,
      ),
      style: cleanFullPageCapture,
    });

    await page.goto("/campus/story/acca-accelerate-programme-2026-briefing");
    await expect(
      page.getByRole("heading", { name: "A faster route toward ACCA qualification" }),
    ).toBeVisible();
    await settleLocalImages(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      viewport.width,
    );
    await expect(page.locator(".v21-bottom-nav")).toHaveCount(0);
    await page.screenshot({
      fullPage: false,
      path: path.join(
        "artifacts",
        "v2-3",
        "final",
        `reader-top-${viewport.width}x${viewport.height}.png`,
      ),
      style: ".skip-link, .pwa-toast { display: none !important; }",
    });
    await page.screenshot({
      fullPage: true,
      path: path.join(
        "artifacts",
        "v2-3",
        "final",
        `reader-full-${viewport.width}x${viewport.height}.png`,
      ),
      style: cleanFullPageCapture,
    });
  });
}
