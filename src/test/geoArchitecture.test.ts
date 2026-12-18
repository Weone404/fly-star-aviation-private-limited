import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import {
  GEO_FIRST_BATCH_CANDIDATES,
  PUBLISHED_GEO_LOCATION_RECORDS,
} from "@/data/geo/locationRecords";
import {
  buildGeoLocationPath,
  getPublishedGeoLocations,
  resolveGeoLocationPath,
} from "@/lib/geo/geoRoutes";
import {
  validateGeoLocationData,
  validateGeoInternalLinks,
  validateUniqueSlugs,
} from "@/lib/geo/geoValidation";
import { getGeoLocationMetadata } from "@/lib/geo/geoMetadata";
import { buildGeoLocationGraph } from "@/lib/geo/geoSchema";
import { buildGraph } from "@/lib/schema";
import { getRouteMeta } from "@/lib/routeMeta";
import { SEO_LINK_MAP } from "@/lib/seoKeywords";

const ROOT = resolve(__dirname, "../..");

describe("GEO architecture", () => {
  it("uses the existing /locations route structure", () => {
    expect(buildGeoLocationPath("delhi")).toBe("/locations/delhi");
    expect(resolveGeoLocationPath("/locations/delhi")?.slug).toBe("delhi");
    expect(resolveGeoLocationPath("/locations/chennai")).toBeNull();
    expect(resolveGeoLocationPath("/locations/delhi/extra")).toBeNull();
  });

  it("publishes only explicitly approved existing location records", () => {
    const published = getPublishedGeoLocations();
    expect(published).toHaveLength(6);
    expect(published.map((record) => record.slug).sort()).toEqual([
      "bangalore",
      "delhi",
      "hyderabad",
      "india",
      "mumbai",
      "usa",
    ]);
  });

  it("classifies Dwarka as the only local physical centre", () => {
    expect(
      PUBLISHED_GEO_LOCATION_RECORDS
        .filter((record) => record.presence === "own-centre")
        .map((record) => record.slug),
    ).toEqual(["delhi"]);

    expect(resolveGeoLocationPath("/locations/india")?.presence).toBe("service-area");
    expect(resolveGeoLocationPath("/locations/usa")?.presence).toBe("service-area");
    expect(validateGeoLocationData(PUBLISHED_GEO_LOCATION_RECORDS)).toEqual([]);
    expect(validateGeoLocationData([{
      ...resolveGeoLocationPath("/locations/india")!,
      presence: "own-centre",
    }])).toContainEqual({
      slug: "india",
      message: "Own-centre presence requires explicit business verification.",
    });
  });

  it("shows a review date only for pages with recorded review evidence", () => {
    for (const slug of ["delhi", "mumbai", "hyderabad"]) {
      expect(resolveGeoLocationPath(`/locations/${slug}`)?.lastUpdated).toBe("2026-12-17");
    }

    for (const slug of ["india", "bangalore", "usa"]) {
      expect(resolveGeoLocationPath(`/locations/${slug}`)?.lastUpdated).toBeUndefined();
    }
  });

  it("uses the owner-approved network-guidance wording across published locations", () => {
    const approvedWording = "FlyStar Aviation provides pilot career counselling and flying-school selection guidance, helping aspiring pilots explore aircraft flight-training opportunities through its flying-school network.";
    for (const record of PUBLISHED_GEO_LOCATION_RECORDS) {
      expect(record.whatWeDo).toContain(approvedWording);
    }

    const usa = resolveGeoLocationPath("/locations/usa");
    expect(usa?.introduction).not.toMatch(/we work with partner schools/i);
    expect(usa?.presence).not.toBe("partner");
  });

  it("provides 20 classified Indian first-batch candidates without registering routes", () => {
    expect(GEO_FIRST_BATCH_CANDIDATES).toHaveLength(20);
    expect(validateUniqueSlugs(GEO_FIRST_BATCH_CANDIDATES)).toEqual([]);
    expect(GEO_FIRST_BATCH_CANDIDATES.every((record) => record.publicationStatus !== "published")).toBe(true);
    expect(GEO_FIRST_BATCH_CANDIDATES.some((record) => record.slug === "delhi")).toBe(true);
    expect(GEO_FIRST_BATCH_CANDIDATES.some((record) => record.slug === "bengaluru")).toBe(true);
  });

  it("rejects duplicate slugs and incomplete published records", () => {
    expect(validateGeoLocationData(PUBLISHED_GEO_LOCATION_RECORDS)).toEqual([]);

    const duplicate = [
      PUBLISHED_GEO_LOCATION_RECORDS[0],
      { ...PUBLISHED_GEO_LOCATION_RECORDS[0] },
    ];
    expect(validateUniqueSlugs(duplicate)).toEqual([
      { slug: "india", message: "Duplicate location slug." },
    ]);

    const incomplete = [
      {
        ...PUBLISHED_GEO_LOCATION_RECORDS[0],
        slug: "test-city",
        h1: null,
        seoTitle: null,
        seoDescription: null,
        canonical: null,
      },
    ];
    expect(validateGeoLocationData(incomplete).length).toBeGreaterThan(0);
  });

  it("generates self-referencing metadata for published location routes", () => {
    for (const record of PUBLISHED_GEO_LOCATION_RECORDS) {
      const path = `/locations/${record.slug}`;
      const metadata = getGeoLocationMetadata(path);
      expect(metadata?.canonical).toBe(`https://www.flystar.co.in${path}`);
      expect(getRouteMeta(path).canonical).toBe(`https://www.flystar.co.in${path}`);
      expect(metadata?.title).toBe(record.seoTitle);
      expect(metadata?.description).toBe(record.seoDescription);
    }
  });

  it("keeps static location metadata fallbacks aligned with published records", () => {
    const routeMeta = readFileSync(resolve(ROOT, "src/lib/routeMeta.ts"), "utf8");
    for (const record of PUBLISHED_GEO_LOCATION_RECORDS) {
      const path = `/locations/${record.slug}`;
      const entry = routeMeta.split(`"${path}": {`)[1]?.split(/\n\s{2}\},/)[0];
      expect(entry, `${path} must have static route metadata`).toBeDefined();
      expect(entry).toContain(`title: "${record.seoTitle}"`);
      expect(entry).toContain(`description: "${record.seoDescription}"`);
      expect(entry).toContain(`canonical: \`\${BASE_URL}${path}\``);
    }
  });

  it("emits visible FAQs as FAQPage schema for Bangalore and USA", () => {
    for (const slug of ["bangalore", "usa"]) {
      const record = resolveGeoLocationPath(`/locations/${slug}`);
      expect(record?.faqs.length).toBeGreaterThan(0);
      const graph = buildGraph(`/locations/${slug}`) as
        | { "@graph": Array<Record<string, unknown>> }
        | null;
      expect(graph?.["@graph"].some((node) => node["@type"] === "FAQPage")).toBe(true);
    }
  });

  it("does not publish unsupported fixed ATPL fees, salary or duration claims", () => {
    const atpl = readFileSync(
      resolve(ROOT, "src/pages/Courses/Atpl.tsx"),
      "utf8",
    );
    expect(atpl).not.toMatch(/1,500|500 hrs|500 hours|21 years|21\+|70 Wks|70 weeks|₹1,50,000|₹ 15,000|47,50,000|1,80,000|3,50,000|18 months/i);
  });

  it("confirms enrolment access without implying a local Mumbai or Hyderabad centre", () => {
    for (const slug of ["mumbai", "hyderabad"]) {
      const record = resolveGeoLocationPath(`/locations/${slug}`);
      expect(record?.presence).toBe("no-local-centre");
      expect(record?.seoDescription).toMatch(/students can enrol/i);
      expect(record?.introduction).toMatch(/no physical training centre/i);
      expect(record?.localCandidateInformation).toMatch(/can enrol/i);
      expect(record?.relevantServices).toContain("CPL ground classes");
      expect(record?.relevantServices).toContain("ATPL ground classes");
      expect(record?.relevantServices).toContain("Online classes for students outside Delhi");
      expect(record?.relevantServices).toContain("Flight simulator training");
      expect(record?.faqs.some((faq) => faq.answer.includes("flying-school network"))).toBe(true);
    }
  });

  it("keeps the three candidate page descriptions distinct and within 155 characters", () => {
    const records = ["delhi", "mumbai", "hyderabad"].map(
      (slug) => resolveGeoLocationPath(`/locations/${slug}`)!,
    );
    const descriptions = records.map((record) => record.seoDescription || "");

    expect(new Set(descriptions).size).toBe(3);
    expect(descriptions.every((description) => description.length <= 155)).toBe(true);
    expect(records.every((record) => (record.seoTitle || "").length <= 60)).toBe(true);
  });

  it("keeps all six rendered page titles and descriptions distinct and within limits", () => {
    const titles = PUBLISHED_GEO_LOCATION_RECORDS.map((record) => record.seoTitle || "");
    const descriptions = PUBLISHED_GEO_LOCATION_RECORDS.map((record) => record.seoDescription || "");

    expect(new Set(titles).size).toBe(6);
    expect(new Set(descriptions).size).toBe(6);
    expect(titles.every((title) => title.length <= 60)).toBe(true);
    expect(descriptions.every((description) => description.length <= 155)).toBe(true);
  });

  it("creates page and breadcrumb schema for all six pages and matches optional FAQs", () => {
    for (const record of PUBLISHED_GEO_LOCATION_RECORDS) {
      const slug = record.slug;
      const graph = buildGeoLocationGraph(record);
      expect(graph).toMatchObject({ "@context": "https://schema.org" });
      expect(() => JSON.parse(JSON.stringify(graph))).not.toThrow();
      expect(JSON.stringify(graph)).not.toMatch(/LocalBusiness|Place|AggregateRating/);

      const nodes = graph["@graph"] as Array<Record<string, unknown>>;
      const faqSchema = nodes.find((node) => node["@type"] === "FAQPage");
      const breadcrumb = nodes.find((node) => node["@type"] === "BreadcrumbList");
      expect(breadcrumb?.itemListElement).toEqual([
        expect.objectContaining({ name: "Home", position: 1 }),
        expect.objectContaining({ name: "Locations", position: 2 }),
        expect.objectContaining({ name: record.name, position: 3 }),
      ]);
      if (record.faqs.length) {
        expect(faqSchema).toBeDefined();
        expect(faqSchema?.mainEntity).toEqual(record.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })));
      } else {
        expect(faqSchema).toBeUndefined();
      }
      expect(buildGraph(`/locations/${slug}`)).toEqual(graph);
    }
  });

  it("maps location keyword clusters to existing canonical pages", () => {
    expect(SEO_LINK_MAP["DGCA ground classes in Delhi"]).toBe("/locations/delhi");
    expect(SEO_LINK_MAP["DGCA ground classes Mumbai"]).toBe("/locations/mumbai");
    expect(SEO_LINK_MAP["DGCA ground classes Bangalore"]).toBe("/locations/bangalore");
    expect(SEO_LINK_MAP["DGCA ground classes Hyderabad"]).toBe("/locations/hyderabad");
    expect(SEO_LINK_MAP["DGCA ground classes online for international students"]).toBe("/locations/usa");
    expect(SEO_LINK_MAP["DGCA ground classes in India"]).toBe("/locations/india");
  });

  it("keeps unapproved candidates out of routeMeta and the sitemap", () => {
    const routeMeta = readFileSync(resolve(ROOT, "src/lib/routeMeta.ts"), "utf8");
    const sitemap = readFileSync(resolve(ROOT, "public/sitemap.xml"), "utf8");
    const publishedSlugs = new Set(PUBLISHED_GEO_LOCATION_RECORDS.map((record) => record.slug));

    for (const record of GEO_FIRST_BATCH_CANDIDATES) {
      if (publishedSlugs.has(record.slug)) continue;
      expect(routeMeta).not.toContain(`"/locations/${record.slug}":`);
      expect(sitemap).not.toContain(`https://www.flystar.co.in/locations/${record.slug}`);
    }
  });

  it("keeps existing location routes compatible with App and metadata", () => {
    const app = readFileSync(resolve(ROOT, "src/App.tsx"), "utf8");
    expect(app).toContain('<Route path="/locations"');
    expect(app).toContain('<Route path="/locations/:location"');

    for (const record of PUBLISHED_GEO_LOCATION_RECORDS) {
      const routeMeta = getRouteMeta(`/locations/${record.slug}`);
      expect(routeMeta.canonical).toBe(`https://www.flystar.co.in/locations/${record.slug}`);
    }
  });

  it("rejects internal GEO links that do not resolve to known routes", () => {
    const available = new Set([
      "/courses/cpl",
      "/courses/atpl",
      "/dgca/ground-classes",
      "/dgca/computer-number",
      "/blog/how-to-choose-a-flying-school-in-india",
      "/pilot-training/guide-to-conversion",
      "/contact",
    ]);
    expect(validateGeoInternalLinks(PUBLISHED_GEO_LOCATION_RECORDS, available)).toEqual([]);

    const broken = [{
      ...PUBLISHED_GEO_LOCATION_RECORDS[0],
      internalLinks: ["/locations/not-published"],
    }];
    expect(validateGeoInternalLinks(broken, available)).toEqual([
      {
        slug: "india",
        message: "Internal link does not resolve to an available route: /locations/not-published",
      },
    ]);
  });
});
