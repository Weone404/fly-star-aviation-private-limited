# GEO Phase 1.5 Remediation Report

**Site:** https://www.flystar.co.in
**Audit date:** 2026-12-16
**Scope:** Remediation of unsupported internal location links found in the GEO Phase 1 audit.

## 1. Broken URL inventory

Phase 1 identified 22 unsupported location URLs. A full source audit found one additional unsupported URL, `/locations/kolkata`, in both link maps. The live production website returned 404 for all 23 paths.

| Broken URL | Source file | Intended location | Root cause | Action |
|---|---|---|---|---|
| `/locations/chennai` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Chennai | Unsupported location keyword mapped to no routeMeta entry | Removed |
| `/locations/kerala` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Kerala | Unsupported state keyword mapped to no routeMeta entry | Removed |
| `/locations/pune` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Pune | Unsupported location keyword mapped to no routeMeta entry | Removed |
| `/locations/kolkata` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Kolkata | Unsupported city keyword mapped to no routeMeta entry; additional issue found beyond the original 22 | Removed |
| `/locations/coimbatore` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Coimbatore | Unsupported location keyword mapped to no routeMeta entry | Removed |
| `/locations/gujarat` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Gujarat | Unsupported state keyword mapped to no routeMeta entry | Removed |
| `/locations/goa` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Goa | Unsupported state keyword mapped to no routeMeta entry | Removed |
| `/locations/gurgaon` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Gurugram/Gurgaon | Unsupported location keyword mapped to no routeMeta entry | Removed |
| `/locations/tamil-nadu` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Tamil Nadu | Unsupported state keyword mapped to no routeMeta entry | Removed |
| `/locations/rajasthan` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Rajasthan | Unsupported state keyword mapped to no routeMeta entry | Removed |
| `/locations/haryana` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Haryana | Unsupported state keyword mapped to no routeMeta entry | Removed |
| `/locations/punjab` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Punjab | Unsupported state keyword mapped to no routeMeta entry | Removed |
| `/locations/andhra-pradesh` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Andhra Pradesh | Unsupported state keyword mapped to no routeMeta entry | Removed |
| `/locations/arunachal-pradesh` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Arunachal Pradesh | Unsupported state keyword mapped to no routeMeta entry | Removed |
| `/locations/assam` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Assam | Unsupported state keyword mapped to no routeMeta entry | Removed |
| `/locations/bihar` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Bihar | Unsupported state keyword mapped to no routeMeta entry | Removed |
| `/locations/chhattisgarh` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Chhattisgarh | Unsupported state keyword mapped to no routeMeta entry | Removed |
| `/locations/himachal-pradesh` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Himachal Pradesh | Unsupported state keyword mapped to no routeMeta entry | Removed |
| `/locations/noida` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Noida | Unsupported location keyword mapped to no routeMeta entry | Removed |
| `/locations/ghaziabad` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Ghaziabad | Unsupported location keyword mapped to no routeMeta entry | Removed |
| `/locations/nagpur` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Nagpur | Unsupported location keyword mapped to no routeMeta entry | Removed |
| `/locations/maharashtra` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Maharashtra | Unsupported state keyword mapped to no routeMeta entry | Removed |
| `/locations/jaipur` | `src/lib/seoKeywords.ts`, `src/components/layout/Footer.tsx` | Jaipur | Unsupported location keyword mapped to no routeMeta entry | Removed |

## 2. Root cause

The broken links were generated from data rather than route configuration:

- `src/lib/seoKeywords.ts` contained unsupported city/state entries in `GLOBAL_KEYWORDS` and `SEO_LINK_MAP`.
- `src/components/layout/Footer.tsx` contained a duplicate local `seoLinkMap` with the unsupported entries.
- The footer rendered `KEYWORD_LINKS`, exported from `src/lib/seoKeywords.ts`, so removing entries from the shared map is the controlling fix.
- `src/components/layout/KeywordLinkify.tsx` consumed `KEYWORD_LINKS`; unsupported keywords remained candidates for automatic internal linking until they were removed.
- `src/lib/routeMeta.ts` does not contain the 23 broken routes, and `src/App.tsx` has only the generic `/locations/:location` route plus the dedicated location component. The generic React route does not create a prerendered or live HTTP 200 page for unknown slugs.
- No broken route was present in `routeMeta.ts`, sitemap generation, or the approved location dataset.

## 3. Files changed

- `src/lib/seoKeywords.ts`
  - Removed unsupported city/state keywords.
  - Removed unsupported location mappings.
  - Added `VERIFIED_LOCATION_ROUTES`.
  - Filtered `KEYWORD_LINKS` so any `/locations/*` destination must be in the verified allowlist.
- `src/components/layout/Footer.tsx`
  - Removed unsupported location entries from its duplicate local keyword map.
- `src/test/internalNavigation.test.tsx`
  - Added a test for verified location destinations.
  - Added a test that unsupported location keywords are not linked automatically.
- `GEO_PHASE_1_5_REMEDIATION_REPORT.md`
  - Added this final remediation report.

No route, metadata, sitemap, robots, package configuration or deployment file was changed for this remediation.

## 4. Links removed or corrected

All 23 unsupported location destinations were removed from the shared keyword dataset and the footer duplicate map.

The following valid location destinations remain:

- `/locations`
- `/locations/india`
- `/locations/delhi`
- `/locations/mumbai`
- `/locations/bangalore`
- `/locations/hyderabad`
- `/locations/usa`

No missing city was redirected to Delhi or another existing city. Unsupported location mentions may remain as ordinary text but are no longer converted into nonexistent links.

## 5. Existing location pages preserved

The following live location pages were preserved unchanged:

- `/locations`
- `/locations/india`
- `/locations/delhi`
- `/locations/mumbai`
- `/locations/bangalore`
- `/locations/hyderabad`
- `/locations/usa`

The existing Air India pilot interview link to `/locations/delhi` was also preserved and verified in source.

The `/locations` hub already:

- Explains that FlyStar's own centre is in Dwarka, New Delhi.
- Distinguishes the one centre from partner flying schools.
- Links only to valid locations in the curated location dataset.

No redesign of the location hub was needed.

## 6. KeywordLinkify improvements

`KeywordLinkify.tsx` already avoided headings, existing links, self-links and repeated destinations. The remediation hardened the source data:

- Unsupported location keywords were removed rather than redirected.
- A verified location allowlist was added in `seoKeywords.ts`.
- `KEYWORD_LINKS` filters location URLs against that allowlist.
- Existing valid routes remain linkable.
- Unsupported location text remains ordinary text.
- No duplicate keyword is added.

## 7. Test results

### Focused navigation test

- `src/test/internalNavigation.test.tsx`
- **10/10 tests passed**

The focused suite verifies:

- Existing homepage and course destinations.
- Header navigation.
- Footer heading structure.
- Verified location-link filtering.
- Unsupported Chennai and Kolkata location keywords are not linked.
- Valid Mumbai keyword linking.
- Existing route behavior on other pages.

### Full test suite

- `npm test`
- **42 test files passed**
- **297 tests passed**

### TypeScript

- `npx tsc -b --pretty false`
- Passed with no TypeScript diagnostics.

### Lint

- `npm run lint`
- No errors.
- 9 existing `react-refresh/only-export-components` warnings.

## 8. Build results

The production build was run with `VITE_API_URL=https://fly-star-aviation-private-limited.onrender.com`, using the repository's configured production API origin.

Results:

- Prebuild blog fetch completed.
- Sitemap generator reported 79 URLs.
- Vite production build completed successfully.
- Admin-client postbuild verification passed across 44 JavaScript bundles.
- Local Windows prerender was skipped because no local Chromium executable was supplied.

Build-only generated side effects were restored after validation:

- `public/feed.xml`
- `public/sitemap.xml`
- `src/lib/blogData.remote.js`
- TypeScript build metadata

## 9. Production URL verification

Live verification after implementation:

| URL group | Result |
|---|---|
| `/locations` | 200 |
| `/locations/india` | 200 |
| `/locations/delhi` | 200 |
| `/locations/mumbai` | 200 |
| `/locations/bangalore` | 200 |
| `/locations/hyderabad` | 200 |
| `/locations/usa` | 200 |
| All 23 unsupported city/state URLs | 404 |

The live 404 status for unsupported locations confirms that they remain intentionally uncreated rather than being falsely redirected or replaced with thin pages.

## 10. Remaining issues

- The 23 unsupported locations still have no dedicated destination, by design.
- Local route and sitemap validation would benefit from a shared allowlist test that compares every `/locations/*` link against `routeMeta.ts` and the production location dataset.
- Search Console and GA4 were not used for this remediation, so indexing and organic-impact monitoring remain outside scope.
- The location hub and location pages should not be expanded until each future page has verified, unique content and physical-service boundaries.

## 11. Readiness for GEO Phase 2

The broken-internal-link P0 issue is remediated.

Readiness gates met:

- Unsupported location links removed.
- Valid location links preserved.
- Automatic keyword linking now derives from a controlled allowlist.
- Focused and full test suites pass.
- TypeScript and lint pass.
- Production build passes.
- Existing location URLs remain live.

No GEO Phase 2 route expansion should begin until it has explicit approval.
