import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { once } from "node:events";
import { PassThrough, Readable } from "node:stream";
import { describe, expect, it, vi } from "vitest";
import { BLOG_POSTS } from "../lib/blogData.js";
import { getRouteMeta } from "../lib/routeMeta";
import { ALIAS_CANONICAL } from "../lib/routes";
import backendProxy, { createBackendProxyHandler } from "../../api/backend-api/[...path].js";

function loadRoutes() {
  const configPath = resolve(__dirname, "../../vercel.json");
  const config = JSON.parse(readFileSync(configPath, "utf8"));
  return Array.isArray(config.routes) ? config.routes : [];
}

function loadRedirects() {
  const configPath = resolve(__dirname, "../../vercel.json");
  const config = JSON.parse(readFileSync(configPath, "utf8"));
  return Array.isArray(config.redirects) ? config.redirects : [];
}

const spaRoutes = () =>
  loadRoutes().filter(
    (r) => r && typeof r === "object" && r.dest === "/index.html" && typeof r.src === "string"
  );

function matchesSpa(path: string): boolean {
  return spaRoutes().some((r) => new RegExp(`^${r.src}$`).test(path));
}

describe("Vercel config", () => {
  it("serves prerendered files and sends unmatched routes to a genuine 404", () => {
    const routes = loadRoutes();
    const filesystemIndex = routes.findIndex((route) => route?.handle === "filesystem");
    const notFoundIndex = routes.findIndex((route) => route?.src === "/(.*)" && route.status === 404);

    expect(filesystemIndex).toBeGreaterThanOrEqual(0);
    expect(notFoundIndex).toBeGreaterThan(filesystemIndex);
    expect(notFoundIndex).toBe(routes.length - 1);
    expect(routes.filter((route) => route?.dest === "/index.html")).toEqual([]);
  });

  it("redirects only known legacy blog IDs to their canonical slugs", () => {
    const routes = loadRoutes();
    const filesystemIndex = routes.findIndex((route) => route?.handle === "filesystem");
    const bySource = new Map(routes.map((route) => [route.src, route]));
    const legacyPosts = BLOG_POSTS.filter((post) => post._id && post.slug);
    expect(legacyPosts).toHaveLength(BLOG_POSTS.filter((post) => post._id).length);

    for (const post of legacyPosts) {
      expect(bySource.get(`/blogs/${post._id}`)).toEqual({
        src: `/blogs/${post._id}`,
        status: 308,
        dest: `/blog/${post.slug}`,
      });
      expect(routes.findIndex((route) => route.src === `/blogs/${post._id}`)).toBeLessThan(filesystemIndex);
    }

    for (const id of ["19", "999999", "not-an-id"]) {
      expect(bySource.has(`/blogs/${id}`)).toBe(false);
    }
    expect(routes.some((route) => route.src === "/blogs/([0-9]+)")).toBe(false);
  });

  it("keeps the API pass-through ahead of the terminal 404", () => {
    const routes = loadRoutes();
    const apiIndex = routes.findIndex((route) => route?.src === "/api/(.*)");
    const notFoundIndex = routes.findIndex((route) => route?.src === "/(.*)" && route.status === 404);

    expect(routes[apiIndex]).toEqual({ src: "/api/(.*)", dest: "/api/$1" });
    expect(apiIndex).toBeGreaterThanOrEqual(0);
    expect(apiIndex).toBeLessThan(notFoundIndex);
  });

  it("routes browser admin API requests through the preview-guarded function", () => {
    const routes = loadRoutes();
    const proxyIndex = routes.findIndex((route) => route?.src === "/backend-api/(.*)");
    const filesystemIndex = routes.findIndex((route) => route?.handle === "filesystem");

    expect(routes[proxyIndex]).toEqual({
      src: "/backend-api/(.*)",
      dest: "/api/backend-api/$1",
    });
    expect(proxyIndex).toBeGreaterThanOrEqual(0);
    expect(proxyIndex).toBeLessThan(filesystemIndex);
  });

  it("blocks backend API requests on Vercel preview deployments", () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    const response = {
      statusCode: 0,
      body: undefined as unknown,
      status(status: number) {
        this.statusCode = status;
        return this;
      },
      json(body: unknown) {
        this.body = body;
        return this;
      },
    };

    try {
      backendProxy(
        {
          method: "GET",
          query: { path: ["api", "admin", "session"] },
          headers: {},
          url: "/api/backend-api/api/admin/session",
        },
        response,
      );

      expect(response.statusCode).toBe(503);
      expect(response.body).toEqual({ error: "Backend API is not configured for this deployment." });
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("preserves proxy methods, query, body, cookies, and status", async () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("PREVIEW_BACKEND_API_ORIGIN", "https://isolated-preview.onrender.com");
    vi.stubEnv("PRODUCTION_BACKEND_API_ORIGIN", "https://production.example");
    let requestOptions: Record<string, unknown> | undefined;
    let requestBody = "";
    const outgoing = new PassThrough() as PassThrough & {
      setTimeout: (timeout: number, callback: () => void) => void;
    };
    outgoing.setTimeout = vi.fn();
    outgoing.on("data", (chunk: Buffer) => { requestBody += chunk.toString(); });

    const mockedRequest = (
      options: Record<string, unknown>,
      callback: (response: Readable & { statusCode: number; headers: Record<string, unknown> }) => void,
    ) => {
      requestOptions = options;
      const upstream = Object.assign(Readable.from(["upstream response"]), {
        statusCode: 202,
        headers: {
          "content-type": "text/plain",
          "set-cookie": ["session=redacted; HttpOnly", "preference=redacted; Path=/"],
        },
      });
      callback(upstream);
      return outgoing;
    };
    const incoming = Object.assign(Readable.from(["request body"]), {
      method: "POST",
      query: { path: ["api", "blogs"] },
      headers: {
        host: "preview.vercel.app",
        cookie: "session=redacted",
        "content-type": "text/plain",
      },
      url: "/api/backend-api/api/blogs?draft=1",
    });
    const response = Object.assign(new PassThrough(), {
      statusCode: 0,
      headers: {} as Record<string, unknown>,
      setHeader(name: string, value: unknown) {
        this.headers[name] = value;
      },
    });
    let responseBody = "";
    response.on("data", (chunk: Buffer) => { responseBody += chunk.toString(); });
    const responseFinished = once(response, "end");

    try {
      createBackendProxyHandler(mockedRequest)(incoming, response);
      await responseFinished;

      expect(requestOptions).toMatchObject({
        hostname: "isolated-preview.onrender.com",
        method: "POST",
        path: "/api/blogs?draft=1",
      });
      expect(requestOptions?.headers).toMatchObject({
        cookie: "session=redacted",
        "content-type": "text/plain",
      });
      expect(requestBody).toBe("request body");
      expect(response.statusCode).toBe(202);
      expect(response.headers["set-cookie"]).toEqual([
        "session=redacted; HttpOnly",
        "preference=redacted; Path=/",
      ]);
      expect(responseBody).toBe("upstream response");
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("refuses to route preview deployments to the production backend", () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("PREVIEW_BACKEND_API_ORIGIN", "https://fly-star-aviation-private-limited.onrender.com");
    vi.stubEnv("PRODUCTION_BACKEND_API_ORIGIN", "https://fly-star-aviation-private-limited.onrender.com");
    const response = {
      statusCode: 0,
      status(status: number) {
        this.statusCode = status;
        return this;
      },
      json() {
        return this;
      },
    };
    const outboundRequest = vi.fn();

    try {
      createBackendProxyHandler(outboundRequest)(
        {
          method: "GET",
          query: { path: ["api", "blogs"] },
          headers: {},
          url: "/api/backend-api/api/blogs",
        },
        response,
      );

      expect(response.statusCode).toBe(503);
      expect(outboundRequest).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("requires distinct, explicit preview and production backend origins", () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("PREVIEW_BACKEND_API_ORIGIN", "https://preview.example");
    vi.stubEnv("PRODUCTION_BACKEND_API_ORIGIN", "https://preview.example");
    const response = {
      statusCode: 0,
      status(status: number) {
        this.statusCode = status;
        return this;
      },
      json() {
        return this;
      },
    };
    const outboundRequest = vi.fn();

    try {
      createBackendProxyHandler(outboundRequest)(
        {
          method: "GET",
          query: { path: ["api", "blogs"] },
          headers: {},
          url: "/api/backend-api/api/blogs",
        },
        response,
      );
      expect(response.statusCode).toBe(503);
      expect(outboundRequest).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("redirects the dead board-verification URL to the page that now answers it", () => {
    // Retargeted 2026-09-04: it pointed at the computer-number guide as the
    // nearest available answer. There is now a page on the query itself.
    const redirect = loadRoutes().find((r) => r && r.src === "/dgca/board-verification");
    expect(redirect?.status).toBe(301);
    expect(redirect?.dest).toBe("/blog/dgca-board-verification-certificate");
  });

  it("permanently redirects the 11 confirmed legacy URLs directly to canonical pages", () => {
    const legacyRedirects: Record<string, string> = {
      "/air-hostess-salary-india": "/blog/air-hostess-salary-in-india-2026",
      "/airline-cadet-pilot-programme": "/cadet-pilot-programme",
      "/airline-cadet-pilot-programme-fees": "/cadet-pilot-programme",
      "/aviation-courses-india": "/pilot-training",
      "/commercial-pilot-course": "/courses/cpl",
      "/dgca-class-1-class-2-medical": "/dgca/medical",
      "/dgca-exam-syllabus": "/blog/dgca-exam-subjects-by-licence",
      "/indigo-pilot-salary": "/pilot-salary-in-india",
      "/pilot-course-fees-india": "/courses/cpl/fees",
      "/pilot-duty-time-fdtl-india": "/glossary",
      "/top-pilot-training-institutes-india": "/dgca/fto-ranking",
    };
    const routes = loadRoutes();
    const redirects = loadRedirects();
    const filesystemIndex = routes.findIndex((route) => route?.handle === "filesystem");
    const notFoundIndex = routes.findIndex(
      (route) => route?.src === "/(.*)" && route.status === 404,
    );
    const routeRedirectSources = new Set(
      routes
        .filter((route) => route && route.status >= 300 && route.status < 400)
        .map((route) => route.src),
    );

    expect(Object.keys(legacyRedirects)).toHaveLength(11);
    expect(filesystemIndex).toBeGreaterThanOrEqual(0);
    expect(notFoundIndex).toBeGreaterThan(filesystemIndex);

    for (const [source, destination] of Object.entries(legacyRedirects)) {
      const sourceRules = routes.filter((route) => route?.src === source);
      expect(sourceRules, `${source} must have one exact rule`).toEqual([
        {
          src: source,
          status: 301,
          dest: `https://www.flystar.co.in${destination}`,
        },
      ]);
      expect(routes.indexOf(sourceRules[0]), `${source} must run before filesystem`).toBeLessThan(
        filesystemIndex,
      );
      expect(routes.indexOf(sourceRules[0]), `${source} must run before the terminal 404`).toBeLessThan(
        notFoundIndex,
      );
      expect(ALIAS_CANONICAL[source], `${source} alias map`).toBe(destination);
      expect(ALIAS_CANONICAL[destination], `${destination} must not be an alias`).toBeUndefined();
      expect(routeRedirectSources.has(destination), `${source} must not create a route chain`).toBe(
        false,
      );
      expect(redirects.some((redirect) => redirect?.source === source)).toBe(false);
      expect(new URL(getRouteMeta(destination).canonical).pathname).toBe(destination);
      expect(new URL(sourceRules[0].dest).origin).toBe("https://www.flystar.co.in");
      expect(new URL(sourceRules[0].dest).pathname).toBe(destination);
      expect(new URL(destination, "https://www.flystar.co.in").search).toBe("");
      expect(routes.some((route) => route?.src === `${source}-unrelated`)).toBe(false);
    }

    for (const workingPath of ["/", "/contact", "/courses/cpl", "/dgca/ground-classes", "/pilot-salary-in-india"]) {
      expect(routes.some((route) => route?.src === workingPath)).toBe(false);
    }
  });

  it("permanently redirects the newly audited aliases directly to canonical pages", () => {
    const aliases: Record<string, string> = {
      "/egca": "/blog/dgca-pariksha-portal-guide",
      "/egca-login": "/blog/dgca-pariksha-portal-guide",
      "/egca-dgca": "/blog/dgca-pariksha-portal-guide",
      "/dgca-pariksha": "/blog/dgca-pariksha-portal-guide",
      "/dgca-pariksha-portal": "/blog/dgca-pariksha-portal-guide",
      "/dgca-pariksha-login": "/blog/dgca-pariksha-portal-guide",
      "/pariksha-dgca-gov-in-login": "/blog/dgca-pariksha-portal-guide",
      "/dgca-exam-date-2026": "/dgca/exam-calendar",
      "/ppl-written-exam": "/pilot-training/ppl",
      "/ppl-test": "/pilot-training/ppl",
      "/private-pilot-exam": "/pilot-training/ppl",
      "/pilot-exam": "/pilot-training/ppl",
      "/dgca-medical-cell": "/dgca/medical",
      "/asa-class-1-medical": "/dgca/medical",
      "/easa-class-1-medical": "/dgca/medical",
      "/class-2-medical-certificate": "/dgca/medical",
      "/fdtl": "/glossary",
      "/fdtl-full-form": "/glossary",
    };
    const routes = loadRoutes();
    const filesystemIndex = routes.findIndex((route) => route?.handle === "filesystem");
    const redirectSources = new Set(
      routes
        .filter((route) => route && route.status >= 300 && route.status < 400)
        .map((route) => route.src),
    );

    for (const [source, destination] of Object.entries(aliases)) {
      const sourceRules = routes.filter((route) => route?.src === source);
      expect(sourceRules, `${source} must have one exact rule`).toHaveLength(1);
      expect(sourceRules[0]).toMatchObject({
        status: 301,
        dest: `https://www.flystar.co.in${destination}`,
      });
      expect(routes.indexOf(sourceRules[0]), `${source} must run before filesystem`).toBeLessThan(
        filesystemIndex,
      );
      expect(ALIAS_CANONICAL[source], `${source} alias map`).toBe(destination);
      const destinationPath = new URL(`https://www.flystar.co.in${destination}`).pathname;
      expect(
        redirectSources.has(destinationPath),
        `${source} must not create a redirect chain`,
      ).toBe(false);
    }

    expect(redirectSources.has("/egca")).toBe(true);
    expect(redirectSources.has("/ppl-written-exam")).toBe(true);
    expect(redirectSources.has("/fdtl-full-form")).toBe(true);
  });

  it("permanently redirects the legacy salary URL before host normalization", () => {
    const routes = loadRoutes();
    const redirectRules = loadRedirects();
    const aliasRedirects = redirectRules.filter(
      (redirect) => redirect && redirect.source === "/pilot-salary-india",
    );
    const [redirect] = aliasRedirects;
    const hostRedirectIndex = redirectRules.findIndex(
      (rule) =>
        rule?.source === "/:path*" &&
        rule.has?.some(
          (condition) => condition.type === "host" && condition.value === "flystar.co.in",
        ),
    );

    expect(aliasRedirects).toHaveLength(1);
    expect(redirectRules.indexOf(redirect)).toBeLessThan(hostRedirectIndex);
    expect(redirect?.permanent).toBe(true);
    expect(new URL(redirect?.destination).pathname).toBe("/pilot-salary-in-india");
    expect(new URL(redirect?.destination).origin).toBe("https://www.flystar.co.in");
    const legacyRoute = routes.find((route) => route?.src === "/pilot-salary-india");
    const filesystemIndex = routes.findIndex((route) => route?.handle === "filesystem");
    expect(legacyRoute).toEqual({
      src: "/pilot-salary-india",
      status: 308,
      dest: "/pilot-salary-in-india",
    });
    expect(routes.indexOf(legacyRoute)).toBeLessThan(filesystemIndex);
    expect(routes.some((route) => route?.src === "/pilot-salary-in-india")).toBe(false);
    expect(
      redirectRules.some((rule) => rule?.source === "/pilot-salary-in-india"),
    ).toBe(false);
    expect(new URL(getRouteMeta("/pilot-salary-in-india").canonical).pathname).toBe(
      new URL(redirect?.destination).pathname,
    );
    expect(ALIAS_CANONICAL["/pilot-salary-india"]).toBe(
      new URL(redirect?.destination).pathname,
    );
    expect(getRouteMeta("/pilot-salary-india").canonical).toBe(
      "https://www.flystar.co.in/pilot-salary-in-india",
    );
    expect(getRouteMeta("/pilot-salary-india").ogUrl).toBe(
      "https://www.flystar.co.in/pilot-salary-in-india",
    );
    expect(
      loadRedirects().some(
        (rule) =>
          rule &&
          rule.source === "/pilot-salary-in-india" &&
          new URL(rule.destination).pathname === new URL(redirect.destination).pathname,
      ),
    ).toBe(false);
    expect(matchesSpa("/pilot-salary-india")).toBe(false);

    const routeMeta = readFileSync(resolve(__dirname, "../lib/routeMeta.ts"), "utf8");
    const sitemap = readFileSync(resolve(__dirname, "../../public/sitemap.xml"), "utf8");
    const llms = readFileSync(resolve(__dirname, "../../public/llms.txt"), "utf8");
    expect(routeMeta).not.toMatch(/^\s*"\/pilot-salary-india":\s*\{/m);
    expect(sitemap).not.toContain("https://www.flystar.co.in/pilot-salary-india");
    expect(llms).not.toContain("https://www.flystar.co.in/pilot-salary-india");
    expect(sitemap).toContain("https://www.flystar.co.in/pilot-salary-in-india");
    expect(llms).toContain("https://www.flystar.co.in/pilot-salary-in-india");
    expect(routes.some((route) => route && route.src === "/(.*)" && route.status === 404)).toBe(
      true,
    );
  });

  it("permanently redirects apex requests to HTTPS www without creating a loop", () => {
    const apexRules = loadRedirects().filter(
      (redirect) =>
        redirect &&
        redirect.has?.some(
          (condition) =>
            condition.type === "host" && condition.value === "flystar.co.in",
        ),
    );

    expect(apexRules).toHaveLength(1);
    expect(apexRules[0].source).toBe("/:path*");
    expect(apexRules[0].destination).toBe(
      "https://www.flystar.co.in/:path*",
    );
    expect(apexRules[0].permanent).toBe(true);
    expect(
      loadRedirects().some(
        (redirect) =>
          redirect &&
          redirect.destination === apexRules[0].destination &&
          redirect.has?.some(
            (condition) =>
              condition.type === "host" && condition.value === "www.flystar.co.in",
          ) &&
          !redirect.has?.some(
            (condition) =>
              condition.type === "header" &&
              condition.key.toLowerCase() === "x-forwarded-proto" &&
              condition.value === "http",
          ),
      ),
    ).toBe(false);
  });

  it("permanently upgrades HTTP www requests without matching HTTPS www requests", () => {
    const httpWwwRules = loadRedirects().filter(
      (redirect) =>
        redirect &&
        redirect.has?.some(
          (condition) =>
            condition.type === "host" && condition.value === "www.flystar.co.in",
        ) &&
        redirect.has?.some(
          (condition) =>
            condition.type === "header" &&
            condition.key.toLowerCase() === "x-forwarded-proto" &&
            condition.value === "http",
        ),
    );

    expect(httpWwwRules).toHaveLength(1);
    expect(httpWwwRules[0].source).toBe("/:path*");
    expect(httpWwwRules[0].destination).toBe(
      "https://www.flystar.co.in/:path*",
    );
    expect(httpWwwRules[0].permanent).toBe(true);
    expect(httpWwwRules[0].has).toHaveLength(2);
  });
});
