import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  rawUniversityMediaSchema,
  rawUniversityPostSchema,
  type NormalizedUniversityNews,
  type RawUniversityMedia,
  type RawUniversityPost,
} from "../../src/content/university-news-schema";

export const ROOT = process.cwd();
export const NEWS_API = "https://api.apiit.edu.my/apspace/student";
export const MEDIA_API = "https://api.apiit.edu.my/apspace/media";
export const PRIVATE_ROOT = path.join(ROOT, "private-exports", "university-news");
export const TRACKED_ROOT = path.join(ROOT, "content", "university-news");

const entities: Record<string, string> = {
  amp: "&",
  apos: "'",
  gt: ">",
  hellip: "…",
  laquo: "«",
  ldquo: "“",
  lsquo: "‘",
  lt: "<",
  nbsp: " ",
  ndash: "–",
  quot: '"',
  raquo: "»",
  rdquo: "”",
  rsquo: "’",
};

const windows1252Bytes = new Map<number, number>([
  [0x20ac, 0x80],
  [0x201a, 0x82],
  [0x0192, 0x83],
  [0x201e, 0x84],
  [0x2026, 0x85],
  [0x2020, 0x86],
  [0x2021, 0x87],
  [0x02c6, 0x88],
  [0x2030, 0x89],
  [0x0160, 0x8a],
  [0x2039, 0x8b],
  [0x0152, 0x8c],
  [0x017d, 0x8e],
  [0x2018, 0x91],
  [0x2019, 0x92],
  [0x201c, 0x93],
  [0x201d, 0x94],
  [0x2022, 0x95],
  [0x2013, 0x96],
  [0x2014, 0x97],
  [0x02dc, 0x98],
  [0x2122, 0x99],
  [0x0161, 0x9a],
  [0x203a, 0x9b],
  [0x0153, 0x9c],
  [0x017e, 0x9e],
  [0x0178, 0x9f],
]);

export function repairMojibake(value: string): string {
  if (!/[ÃÂâð]/.test(value)) return value;
  const bytes: number[] = [];
  for (const character of value) {
    const code = character.codePointAt(0) ?? 0;
    const byte = code <= 0xff ? code : windows1252Bytes.get(code);
    if (byte === undefined) return value;
    bytes.push(byte);
  }
  const repaired = new TextDecoder("utf-8", { fatal: false }).decode(new Uint8Array(bytes));
  return repaired.includes("�") ? value : repaired;
}

export function decodeHtml(value: string): string {
  return repairMojibake(
    value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity: string) => {
      if (entity.startsWith("#")) {
        const isHex = entity[1]?.toLowerCase() === "x";
        const parsed = Number.parseInt(entity.slice(isHex ? 2 : 1), isHex ? 16 : 10);
        return Number.isFinite(parsed) ? String.fromCodePoint(parsed) : match;
      }
      return entities[entity.toLowerCase()] ?? match;
    }),
  );
}

export function htmlToText(html: string): string {
  return decodeHtml(
    html
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|h[1-6]|li|ul|ol)>/gi, "\n")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\r/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function canonicalizeUrl(rawUrl: string): { url: string | null; unwrapped: boolean } {
  try {
    const parsed = new URL(decodeHtml(rawUrl));
    let unwrapped = false;
    if (parsed.hostname.endsWith("safelinks.protection.outlook.com")) {
      const destination = parsed.searchParams.get("url");
      if (!destination) return { url: null, unwrapped: false };
      parsed.href = decodeURIComponent(destination);
      unwrapped = true;
    }
    if (!["http:", "https:"].includes(parsed.protocol)) return { url: null, unwrapped };
    return { url: parsed.toString(), unwrapped };
  } catch {
    return { url: null, unwrapped: false };
  }
}

function extractLinks(html: string) {
  return [...html.matchAll(/<a\b[^>]*href=(?:"([^"]*)"|'([^']*)')[^>]*>([\s\S]*?)<\/a>/gi)].map(
    (match) => {
      const rawUrl = decodeHtml(match[1] ?? match[2] ?? "").trim();
      const canonical = canonicalizeUrl(rawUrl);
      return {
        label: htmlToText(match[3] ?? ""),
        rawUrl,
        canonicalUrl: canonical.url,
        safeLinkUnwrapped: canonical.unwrapped,
      };
    },
  );
}

export function parseBlocks(html: string) {
  const blocks: NormalizedUniversityNews["blocks"] = [];
  const blockPattern = /<(p|h[1-6]|ul|ol)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  for (const match of html.matchAll(blockPattern)) {
    const tag = match[1].toLowerCase();
    const inner = match[2];
    if (tag === "ul" || tag === "ol") {
      const items = [...inner.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)]
        .map((item) => htmlToText(item[1]))
        .filter(Boolean);
      if (items.length) {
        blocks.push({ type: "list", text: items.join("; "), items, links: extractLinks(inner) });
      }
      continue;
    }
    const text = htmlToText(inner);
    if (text) {
      blocks.push({
        type: tag.startsWith("h") ? "heading" : "paragraph",
        text,
        links: extractLinks(inner).map(({ label, rawUrl, canonicalUrl }) => ({
          label,
          rawUrl,
          canonicalUrl,
        })),
      });
    }
  }
  if (!blocks.length) {
    const text = htmlToText(html);
    if (text) blocks.push({ type: "paragraph", text, links: [] });
  }
  return blocks;
}

const categoryRules: Array<[NormalizedUniversityNews["primaryCategory"], RegExp]> = [
  ["scholarships", /scholarship|bursar|financial aid/i],
  ["achievements", /congrat|crowned|champion|award|recognition|winner/i],
  ["competitions", /competition|hackathon|challenge|contest|pitch/i],
  ["partnerships", /partnership|memorandum|\bmou\b|collaboration|joining forces/i],
  ["careers", /career|employ|intern|professional qualification|acca|job/i],
  ["conferences", /conference|symposium|congress|tedx/i],
  ["workshops", /workshop|bootcamp|hands-on|masterclass|training/i],
  ["research", /research|journal|publication|study finds/i],
  ["ai", /artificial intelligence|\bai\b|agentic|machine learning/i],
  ["technology", /technology|blockchain|cloud|engineering|data science|digital/i],
  ["culture", /culture|arts?|breathe|festival|creative/i],
  ["community", /community|volunteer|charity|wellbeing|sustainability/i],
  ["academic", /academic|programme|course|university|student/i],
  ["events", /event|join us|register|date:|venue:|webinar/i],
];

const editorialCategoryOverrides = new Map<number, NormalizedUniversityNews["primaryCategory"]>([
  [11759, "technology"],
  [11755, "competitions"],
  [11750, "careers"],
  [11741, "culture"],
  [11729, "achievements"],
  [11712, "partnerships"],
  [11651, "partnerships"],
  [11643, "community"],
  [11636, "culture"],
  [11572, "conferences"],
  [11531, "partnerships"],
  [11472, "community"],
  [11437, "conferences"],
  [11301, "partnerships"],
  [11210, "partnerships"],
  [11150, "community"],
  [11107, "academic"],
]);

export function classify(title: string, bodyText: string) {
  const corpus = `${title}\n${bodyText}`;
  const matches = categoryRules
    .filter(([, pattern]) => pattern.test(corpus))
    .map(([category]) => category);
  return {
    primaryCategory: matches[0] ?? ("announcements" as const),
    tags: [...new Set(matches.slice(1, 6))],
  };
}

export function toIso(value: string): string {
  const zoned = /(?:Z|[+-]\d\d:\d\d)$/.test(value) ? value : `${value}+08:00`;
  return new Date(zoned).toISOString();
}

export function sha256(value: string | Uint8Array): string {
  return createHash("sha256").update(value).digest("hex");
}

export function normalizePost(post: RawUniversityPost): NormalizedUniversityNews {
  const bodyHtml = post.content.rendered.trim();
  const bodyText = htmlToText(bodyHtml);
  const links = extractLinks(bodyHtml);
  const suggestedClassification = classify(decodeHtml(post.title.rendered), bodyText);
  const editorialOverride = editorialCategoryOverrides.get(post.id);
  const classification = editorialOverride
    ? {
        primaryCategory: editorialOverride,
        tags: [
          ...new Set([suggestedClassification.primaryCategory, ...suggestedClassification.tags]),
        ].filter((category) => category !== editorialOverride),
      }
    : suggestedClassification;
  const featuredMediaApiUrl = post._links["wp:featuredmedia"]?.[0]?.href ?? null;
  const sourceStable = {
    sourceId: post.id,
    originalTitle: decodeHtml(post.title.rendered).trim(),
    slug: post.slug,
    publishedAt: toIso(post.date),
    modifiedAt: toIso(post.modified),
    bodyHtml,
    bodyText,
    excerpt: htmlToText(post.excerpt.rendered),
    blocks: parseBlocks(bodyHtml),
    canonicalSourceUrl: post.link,
    categoryIds: post.categories,
    tagIds: post.tags,
    links,
    featuredMediaId: post.featured_media,
    featuredImageUrl: post.featured_image_src,
    featuredMediaApiUrl,
    changedAfterPublication: toIso(post.modified) !== toIso(post.date),
  };
  return {
    ...sourceStable,
    ...classification,
    contentHash: sha256(JSON.stringify(sourceStable)),
  };
}

export async function fetchJson(url: string): Promise<unknown> {
  const response = await fetch(url, {
    headers: { Accept: "application/json", "User-Agent": "MoodBoard-University-News/2.2" },
  });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText} for ${url}`);
  return response.json();
}

export async function fetchPosts(): Promise<RawUniversityPost[]> {
  return rawUniversityPostSchema.array().parse(await fetchJson(NEWS_API));
}

export async function fetchMedia(): Promise<RawUniversityMedia[]> {
  return rawUniversityMediaSchema.array().parse(await fetchJson(MEDIA_API));
}

export async function ensureDirectories() {
  await Promise.all([
    mkdir(path.join(PRIVATE_ROOT, "raw"), { recursive: true }),
    mkdir(path.join(PRIVATE_ROOT, "normalized"), { recursive: true }),
    mkdir(path.join(PRIVATE_ROOT, "media"), { recursive: true }),
    mkdir(TRACKED_ROOT, { recursive: true }),
  ]);
}

export async function writeJson(filename: string, value: unknown) {
  await mkdir(path.dirname(filename), { recursive: true });
  await writeFile(filename, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}
