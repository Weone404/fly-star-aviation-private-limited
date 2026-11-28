/**
 * Shared route helpers used by useMeta (canonical + metadata) and useSchema
 * (structured data). Single source of truth for the canonical origin and the
 * keyword-alias → primary-path map so the two hooks never drift.
 */
export const SITE_ORIGIN = "https://www.flystar.co.in";

export function httpsImageUrl(value?: string): string {
  const fallback = `${SITE_ORIGIN}/assets/hero-aircraft-1600w.jpg`;
  if (!value) return fallback;
  try {
    const url = new URL(value, SITE_ORIGIN);
    if (url.protocol === "https:") return url.href;
  } catch {
    console.warn(`[metadata] Invalid image URL: ${value}`);
    return fallback;
  }
  console.warn(`[metadata] Image URL must use HTTPS: ${value}`);
  return fallback;
}

// Legacy keyword URLs are redirected at the edge. Keep this map for metadata
// normalization and sitemap exclusion so those URLs cannot become new pages.
export const ALIAS_CANONICAL: Record<string, string> = {
  "/contact-us": "/contact",
  "/air-hostess-salary-india": "/blog/air-hostess-salary-in-india-2026",
  "/airline-cadet-pilot-programme": "/cadet-pilot-programme",
  "/airline-cadet-pilot-programme-fees": "/cadet-pilot-programme",
  "/aviation-courses-india": "/pilot-training",
  "/commercial-pilot-course": "/courses/cpl",
  "/air-transport-pilots-license-atpl": "/courses/atpl",
  "/best-atpl-classes-in-india": "/courses/atpl",
  "/commercial-pilot-training": "/courses/cpl",
  "/best-cpl-ground-classes": "/courses/cpl",
  "/commercial-pilot-training-in-dwarka": "/courses/cpl",
  "/courses-and-careers": "/courses/cpl",
  "/commercial-pilot-training-cpl": "/courses/cpl",
  "/pilot-course": "/courses/airline-preparation",
  "/top-aviation-courses-and-careers-after-12th": "/courses/airline-preparation",
  "/careers": "/courses/airline-preparation",
  "/dgca-ground-classes-training-classes": "/dgca/ground-classes",
  "/cpl-atpl-ground-classes-2": "/dgca/ground-classes",
  "/training-in-australia": "/pilot-training/australia",
  "/training-in-south-africa": "/pilot-training/south-africa",
  "/training-in-india": "/pilot-training/india",
  "/how-to-become-a-pilot": "/become-a-pilot/become-pilot",
  "/how-to-become-a-pilot-in-india": "/become-a-pilot/become-pilot",
  "/how-to-become-a-pilot-in-india-after-12th": "/become-a-pilot/become-pilot",
  "/guide-on-how-to-become-a-pilot": "/become-a-pilot/become-pilot",
  "/dgca-class-1-class-2-medical": "/dgca/medical",
  "/dgca-exam-syllabus": "/blog/dgca-exam-subjects-by-licence",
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
  "/indigo-pilot-salary": "/pilot-salary-in-india",
  "/pilot-course-fees-india": "/courses/cpl/fees",
  "/pilot-duty-time-fdtl-india": "/glossary",
  "/pilot-salary-india": "/pilot-salary-in-india",
  "/top-pilot-training-institutes-india": "/dgca/fto-ranking",
};

/** Resolve a raw pathname to its canonical path (trailing slash + alias normalized). */
export function resolvePath(pathname: string): string {
  const stripped = pathname.replace(/\/+$/, "") || "/";
  return ALIAS_CANONICAL[stripped] || stripped;
}

/** Absolute canonical URL for a resolved path. */
export function canonicalUrl(path: string): string {
  return path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
}
