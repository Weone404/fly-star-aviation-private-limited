/**
 * Generate public/sitemap.xml from the render gate itself.
 *
 * The bug this removes: sitemap.xml was maintained by hand while prerendering
 * was driven by src/lib/routeMeta.ts. The two drifted, and on 2026-09-04 fifteen
 * of the forty-eight advertised URLs returned HTTP 404 to Google and to every AI
 * crawler. src/test/renderGate.test.ts catches that drift; generating the file
 * from the same source makes the drift impossible in the first place.
 *
 * Runs before `vite build` so Vite copies the result out of public/.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ORIGIN = "https://www.flystar.co.in";
const OUT = path.join(ROOT, "public/sitemap.xml");

/** Routes that render but must never be advertised. */
const EXCLUDE = new Set(["/admin/login", "/sitemap", "/Sitemap"]);
const EXCLUDE_PREFIX = ["/admin", "/assets/"];

function routeMetaEntries() {
  const file = fs.readFileSync(path.join(ROOT, "src/lib/routeMeta.ts"), "utf8");
  const block = file.match(/const routeMeta: Record<string, RouteMeta> = \{([\s\S]*?)\n\};/m);
  if (!block) throw new Error("Could not parse routeMeta.ts — prerender parses it the same way, so it is broken too.");

  const out = [];
  for (const line of block[1].split("\n")) {
    const m = line.trim().match(/^"([^"]+)":\s*\{/);
    if (m) out.push(m[1]);
  }
  return out;
}

export function noindexRouteEntries() {
  const file = fs.readFileSync(path.join(ROOT, "src/lib/routeMeta.ts"), "utf8");
  const block = file.match(/const routeMeta: Record<string, RouteMeta> = \{([\s\S]*?)\n\};/m);
  if (!block) return new Set();
  const entries = new Set();
  for (const match of block[1].matchAll(/"([^"]+)":\s*\{([\s\S]*?)(?=\n\s{2}"[^"]+":\s*\{|\n\};)/g)) {
    if (/robots:\s*"[^"]*noindex/i.test(match[2])) entries.add(match[1]);
  }
  return entries;
}

/**
 * An alias route renders the same component as a canonical one and exists only
 * to keep a legacy URL alive. Advertising both would offer search engines two
 * URLs for one page, so only the canonical goes in the sitemap.
 */
function aliasPaths() {
  const file = fs.readFileSync(path.join(ROOT, "src/lib/routes.ts"), "utf8");
  const block = file.match(/ALIAS_CANONICAL: Record<string, string> = \{([\s\S]*?)\n\};/m);
  if (!block) return new Set();
  return new Set([...block[1].matchAll(/"([^"]+)":\s*"[^"]+"/g)].map((m) => m[1]));
}

/**
 * Only canonical, substantive posts are advertised.
 *
 * getBlogRoutes() also returns legacy /blogs/<id> URLs for posts that have no
 * slug — which includes the four title-only stubs (_id 3-6) that carry no body
 * text. Those still prerender, and they still resolve for anyone holding an old
 * link, but putting them in the sitemap would be actively asking Google to index
 * empty pages. A sitemap is a recommendation, not an inventory.
 */
const MIN_SITEMAP_WORDS = 300;

export function blogPaths(posts, getWordCount) {
  const skipped = [];
  const paths = [];

  for (const post of posts) {
    if (post.status != null && post.status !== "published" && post.status !== "updated") continue;
    if (!post.slug) {
      skipped.push(`${post._id} (no slug — legacy /blogs/<id> only)`);
      continue;
    }
    const words = getWordCount(post);
    if (words < MIN_SITEMAP_WORDS) {
      skipped.push(`${post.slug} (${words} words)`);
      continue;
    }
    const value = post.updatedAt || post.dateModified || post.publishedAt || post.createdAt;
    const iso = typeof value === "string" &&
      /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2}))?$/.test(value);
    const date = iso && new Date(value);
    const calendarDate = iso && new Date(`${value.slice(0, 10)}T00:00:00Z`);
    if (!date || Number.isNaN(date.getTime()) || Number.isNaN(calendarDate.getTime()) ||
        calendarDate.toISOString().slice(0, 10) !== value.slice(0, 10)) {
      throw new Error(`[sitemap] ${post.slug} has no valid publication or modification date`);
    }
    paths.push({ path: `/blog/${post.slug}`, lastmod: date.toISOString().slice(0, 10) });
  }

  for (const s of skipped) console.log(`[sitemap] blog post not advertised: ${s}`);
  return paths;
}

async function main() {
  const aliases = aliasPaths();
  const noindex = noindexRouteEntries();

  const paths = new Set(["/"]);
  for (const p of routeMetaEntries()) {
    const clean = p !== "/" && p.endsWith("/") ? p.slice(0, -1) : p;
    if (EXCLUDE.has(clean)) continue;
    if (noindex.has(clean)) continue;
    if (EXCLUDE_PREFIX.some((pre) => clean.startsWith(pre))) continue;
    if (aliases.has(clean)) continue;
    paths.add(clean);
  }
  const blogLastmod = new Map();
  const mod = await import(pathToFileURL(path.join(ROOT, "src/lib/blogData.js")).href);
  for (const { path: blogPath, lastmod } of blogPaths(mod.BLOG_POSTS, mod.getWordCount)) {
    paths.add(blogPath);
    blogLastmod.set(blogPath, lastmod);
  }

  const sorted = [...paths].sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)));

  const body = sorted
    .map((p) => {
      const loc = p === "/" ? `${ORIGIN}/` : `${ORIGIN}${p}`;
      const lastmod = blogLastmod.get(p);
      return lastmod
        ? `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`
        : `  <url><loc>${loc}</loc></url>`;
    })
    .join("\n");

  fs.writeFileSync(
    OUT,
    `<?xml version="1.0" encoding="UTF-8"?>\n<!-- GENERATED by scripts/generate-sitemap.mjs from src/lib/routeMeta.ts + blogData. Do not edit by hand. -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
  );
  console.log(`[sitemap] ${sorted.length} URLs written, all of them prerendered.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main();
}
