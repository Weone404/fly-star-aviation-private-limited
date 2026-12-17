import type { GeoLocationRecord, GeoPublicationStatus } from "@/data/geo/locationRecords";

export interface GeoValidationIssue {
  slug: string;
  message: string;
}

export function validateUniqueSlugs(records: GeoLocationRecord[]): GeoValidationIssue[] {
  const seen = new Set<string>();
  const issues: GeoValidationIssue[] = [];
  for (const record of records) {
    if (!record.slug) {
      issues.push({ slug: "(missing)", message: "Location slug is missing." });
    } else if (seen.has(record.slug)) {
      issues.push({ slug: record.slug, message: "Duplicate location slug." });
    } else {
      seen.add(record.slug);
    }
  }
  return issues;
}

export function validatePublishedLocation(
  record: GeoLocationRecord,
): GeoValidationIssue[] {
  if (record.publicationStatus !== "published") return [];

  const issues: GeoValidationIssue[] = [];
  const add = (message: string) => issues.push({ slug: record.slug, message });
  if (!record.name) add("Published location name is missing.");
  if (!record.h1) add("Published H1 is missing.");
  if (!record.seoTitle) add("Published SEO title is missing.");
  if (!record.seoDescription) add("Published SEO description is missing.");
  if (!record.introduction) add("Published introduction is missing.");
  if (!record.localCandidateInformation) add("Published local candidate information is missing.");
  if (!record.trainingDelivery) add("Published training delivery information is missing.");
  if (!record.whatWeDo) add("Published service description is missing.");
  if (!record.canonical) add("Published canonical URL is missing.");
  if (record.canonical && record.canonical !== `https://www.flystar.co.in/locations/${record.slug}`) {
    add("Published canonical URL does not match the location route.");
  }
  if (record.presence === "own-centre" && record.slug !== "delhi") {
    add("Own-centre presence requires explicit business verification.");
  }
  return issues;
}

export function validateGeoLocationData(records: GeoLocationRecord[]): GeoValidationIssue[] {
  return [
    ...validateUniqueSlugs(records),
    ...records.flatMap(validatePublishedLocation),
  ];
}

export function validateGeoInternalLinks(
  records: GeoLocationRecord[],
  availableRoutes: Set<string>,
): GeoValidationIssue[] {
  return records.flatMap((record) =>
    record.internalLinks
      .filter((link) => !availableRoutes.has(link))
      .map((link) => ({
        slug: record.slug,
        message: `Internal link does not resolve to an available route: ${link}`,
      })),
  );
}

export function isPublicationStatus(
  status: GeoPublicationStatus,
  allowed: GeoPublicationStatus[],
): boolean {
  return allowed.includes(status);
}
