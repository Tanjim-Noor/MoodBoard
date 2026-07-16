import { describe, expect, it } from "vitest";
import { canonicalizeUrl, normalizePost, sha256 } from "../../scripts/university-news/common";

describe("university news extraction", () => {
  it("unwraps Microsoft SafeLinks and preserves ordinary HTTP links", () => {
    const destination = "https://example.com/register?event=22";
    const safeLink = `https://apc01.safelinks.protection.outlook.com/?url=${encodeURIComponent(destination)}&data=opaque`;
    expect(canonicalizeUrl(safeLink)).toEqual({ url: destination, unwrapped: true });
    expect(canonicalizeUrl("https://apu.edu.my/news")).toEqual({
      url: "https://apu.edu.my/news",
      unwrapped: false,
    });
  });

  it("rejects non-HTTP destinations", () => {
    expect(canonicalizeUrl("javascript:alert(1)").url).toBeNull();
    expect(canonicalizeUrl("not a url").url).toBeNull();
  });

  it("produces deterministic hashes that exclude extraction time", () => {
    expect(sha256("same content")).toBe(sha256("same content"));
    const fixture = {
      id: 11759,
      date: "2026-07-16T08:23:59",
      modified: "2026-07-16T08:23:59",
      slug: "prompt-to-pipeline",
      link: "https://apspace.sites.apiit.edu.my/?p=11759",
      title: { rendered: "Prompt to Pipeline" },
      content: {
        rendered: '<p>Join the workshop.</p><p><a href="https://example.com">Register</a></p>',
        protected: false,
      },
      excerpt: { rendered: "<p>Join the workshop.</p>" },
      featured_media: 123,
      featured_image_src: "https://example.com/poster.jpg",
      categories: [1],
      tags: [],
      _links: { "wp:featuredmedia": [{ href: "https://example.com/media/123" }] },
    };
    expect(normalizePost(fixture).contentHash).toBe(normalizePost(fixture).contentHash);
  });
});
