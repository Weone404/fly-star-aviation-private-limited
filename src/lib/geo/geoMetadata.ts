import type { GeoLocationRecord } from "@/data/geo/locationRecords";
import { resolveGeoLocationPath } from "./geoRoutes";
import type { RouteMeta } from "@/lib/routeMeta";

export function getGeoLocationMetadata(pathname: string): RouteMeta | null {
  const record = resolveGeoLocationPath(pathname);
  if (!record || !record.seoTitle || !record.seoDescription || !record.canonical) {
    return null;
  }

  return {
    title: record.seoTitle,
    description: record.seoDescription,
    canonical: record.canonical,
  };
}

export function getGeoLocationFallbackTitle(record: GeoLocationRecord): string {
  if (record.seoTitle) return record.seoTitle;
  return record.locationType === "country"
    ? `Pilot Training in ${record.name} | Flying Star Aviator`
    : `Pilot Training for ${record.name} Candidates | Flying Star Aviator`;
}
