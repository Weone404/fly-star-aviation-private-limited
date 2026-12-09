import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/**
 * llms.txt is hand-written, not generated.
 *
 * The sitemap and the feed regenerate from routeMeta on every build; llms.txt
 * does not, and nothing noticed when it fell three pages behind. This gate is
 * the substitute for a generator: a new route either appears in llms.txt or is
 * named here as a deliberate omission, and a link in llms.txt that no longer
 * prerenders fails the build.
 */

const BASE = "https://www.flystar.co.in";

/** Deliberately absent from llms.txt, with the reason. */
const OMITTED = new Set([
  // The home page is the file's own header and summary.
  "/",
  // Navigation surface, not content.
  "/sitemap",
  // Not for crawlers.
  "/admin/login",
  "/admin/blog",
  "/services",
  "/services/charter-services",
  "/services/aircraft-management",
  "/services/aircraft-sourcing-sale",
  "/services/mro",
  "/services/livery-painting",
  "/services/camo",
  "/services/components-spares",
  "/courses/Indigo-pilot-interview",
]);

/** Linked from llms.txt but not pages, so absent from the sitemap by design. */
const NOT_PAGES = new Set(["/feed.xml", "/sitemap.xml", "/robots.txt", "/llms.txt"]);

const norm = (p: string) => (p.replace(/\/$/, "") || "/");

function routeMetaPaths(): string[] {
  const src = readFileSync("src/lib/routeMeta.ts", "utf8");
  return [...src.matchAll(/^\s{2}"([^"]+)":\s*\{/gm)].map((m) => m[1]);
}

function llmsPaths(): string[] {
  const src = readFileSync("public/llms.txt", "utf8");
  return [...src.matchAll(new RegExp(`${BASE}(/[^)\\s]*)?`, "g"))].map((m) => norm(m[1] || "/"));
}

function sitemapPaths(): string[] {
  const src = readFileSync("public/sitemap.xml", "utf8");
  return [...src.matchAll(/<loc>https:\/\/www\.flystar\.co\.in([^<]*)<\/loc>/g)].map((m) => norm(m[1] || "/"));
}

describe("llms.txt", () => {
  it("lists the canonical salary URL and omits its legacy path", () => {
    const paths = llmsPaths();
    expect(paths).toContain("/pilot-salary-in-india");
    expect(paths).not.toContain("/pilot-salary-india");
  });

  it("lists every route in routeMeta, or names it as a deliberate omission", () => {
    const listed = new Set(llmsPaths());
    const missing = routeMetaPaths()
      .map(norm)
      .filter((p) => !listed.has(p) && !OMITTED.has(p) && !OMITTED.has(`${p}/`));
    expect(
      missing,
      `routes absent from public/llms.txt. Add a line for each, or add it to OMITTED with a reason: ${missing.join(", ")}`,
    ).toEqual([]);
  });

  it("never advertises a URL that does not prerender", () => {
    const advertised = new Set(sitemapPaths());
    const dead = [...new Set(llmsPaths())].filter((p) => !advertised.has(p) && !NOT_PAGES.has(p));
    expect(dead, `llms.txt links URLs the sitemap does not carry, so they may 404: ${dead.join(", ")}`).toEqual([]);
  });

  it("keeps every OMITTED entry real, so the list cannot rot into an excuse", () => {
    const known = new Set(routeMetaPaths().map(norm));
    const stale = [...OMITTED].filter((p) => !known.has(norm(p)));
    expect(stale, `OMITTED names routes that no longer exist: ${stale.join(", ")}`).toEqual([]);
  });
});
