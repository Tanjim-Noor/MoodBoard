import { describe, expect, it, vi } from "vitest";
import worker from "../../worker";

describe("Sites worker navigation fallback", () => {
  it("serves the root client asset for direct HTML routes without requesting index.html", async () => {
    const paths: string[] = [];
    const env = {
      ASSETS: {
        fetch: vi.fn(async (input: Request) => {
          const path = new URL(input.url).pathname;
          paths.push(path);
          return path === "/"
            ? new Response('<!doctype html><div id="root"></div>', {
                status: 200,
                headers: { "content-type": "text/html" },
              })
            : new Response(null, { status: 404 });
        }),
      },
    };

    const response = await worker.fetch(
      new Request("https://moodboard.example/story/direct-entry", {
        headers: { accept: "text/html,application/xhtml+xml" },
      }),
      env,
    );

    expect(response.status).toBe(200);
    expect(await response.text()).toContain('id="root"');
    expect(paths).toEqual(["/story/direct-entry", "/"]);
  });

  it("preserves asset 404s for non-HTML requests", async () => {
    const env = {
      ASSETS: {
        fetch: vi.fn(async () => new Response(null, { status: 404 })),
      },
    };

    const response = await worker.fetch(
      new Request("https://moodboard.example/missing.png", {
        headers: { accept: "image/avif,image/webp" },
      }),
      env,
    );

    expect(response.status).toBe(404);
    expect(env.ASSETS.fetch).toHaveBeenCalledOnce();
  });
});
