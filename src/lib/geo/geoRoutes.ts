import {
  PUBLISHED_GEO_LOCATION_RECORDS,
  type GeoLocationRecord,
} from "@/data/geo/locationRecords";

export const GEO_LOCATION_PATH_PREFIX = "/locations";

export function buildGeoLocationPath(slug: string): string {
  return `${GEO_LOCATION_PATH_PREFIX}/${slug}`;
}

export function resolveGeoLocationPath(pathname: string): GeoLocationRecord | null {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (!normalized.startsWith(`${GEO_LOCATION_PATH_PREFIX}/`)) return null;
  const slug = normalized.slice(`${GEO_LOCATION_PATH_PREFIX}/`.length);
  if (!slug || slug.includes("/")) return null;
  return PUBLISHED_GEO_LOCATION_RECORDS.find((record) => record.slug === slug) || null;
}

export function getPublishedGeoLocations(): GeoLocationRecord[] {
  return PUBLISHED_GEO_LOCATION_RECORDS.filter(
    (record) => record.publicationStatus === "published",
  );
}

export function getPublishedGeoLocationPaths(): string[] {
  return getPublishedGeoLocations().map((record) => buildGeoLocationPath(record.slug));
}

export function getGeoLocationBySlug(slug: string): GeoLocationRecord | null {
  return PUBLISHED_GEO_LOCATION_RECORDS.find((record) => record.slug === slug) || null;
}
