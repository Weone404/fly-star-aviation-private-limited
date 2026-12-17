# GEO Phase 2.1 — Independent Architecture Verification

**Verification date:** 2026-12-16
**Scope:** Independent review of the Phase 2 GEO implementation, existing location pages, live routes, local prerender output, candidate data, and repository safety.
**Deployment status:** No changes were deployed. This phase added this report only.

## Executive summary

The existing location architecture is connected to the React rendering, metadata, and schema hooks. All six current production location routes return HTTP 200, have distinct titles and descriptions, self-referencing canonicals, one H1, breadcrumbs, and valid JSON-LD. The Vite output was also prerendered locally with Chrome; the generated HTML includes readable page content and metadata before client-side hydration.

The 20-city candidate dataset remains unpublished: three candidate slugs match existing pages and return 200; the other 17 candidate routes return 404. No candidate route was added to the sitemap.

**Phase 3 publishing is not yet safe.** The current renderer omits the model's `localCandidateInformation`; new published records are not automatically registered with the prerender/sitemap gate; Bengaluru overlaps the existing Bangalore page; three already-published cities are labelled `ready-for-publication`; and partner-school claims need business verification. These issues do not invalidate the six existing routes, but they should be resolved before expanding location publishing.

## 1. Architecture and component connectivity

| Area | Verification |
|---|---|
| Data model | `GeoLocationRecord` holds country/state/city, page type, presence, publication status, metadata, content, FAQs, internal links, canonical, and uniqueness notes in `src/data/geo/locationRecords.ts`. Six published records and 20 separate candidate records are defined. |
| Route rendering | `src/App.tsx` routes `/locations/:location` to `LocationsPage`; `src/pages/Locations.tsx` resolves only published records and renders `GeoLandingPage`, otherwise `NotFound`. |
| Breadcrumbs | `GeoBreadcrumbs` is rendered by `GeoLandingPage`; production and prerendered HTML include breadcrumbs. |
| Internal links | `GeoInternalLinks` is rendered by `GeoLandingPage`. The four distinct configured destination paths were checked live and returned 200. |
| FAQ | `GeoFAQ` is called by the page and renders only when a record has FAQs. All six published records currently have empty FAQ arrays, so no FAQ section or `FAQPage` schema is emitted. |
| Metadata | `getRouteMeta` consults `getGeoLocationMetadata`; the six live pages have matching unique titles, descriptions, and canonicals. |
| Schema | `buildGraph` calls `buildGeoLocationGraph` for resolved GEO routes. This emits per-page `BreadcrumbList` and `WebPage`, and conditional `FAQPage`. |
| Validation | `geoValidation` provides uniqueness, required-field, canonical, presence, and internal-link checks. It is exercised by tests but is not wired into the production build or publication gate. |

### Gaps and risks

1. **Candidate-specific content is not fully rendered.** `GeoLandingPage` does not reference `record.localCandidateInformation`, although the field is populated for all six existing pages and is required by the validation helper. The introduction and other sections render, but this specific model field is currently dead content.
2. **Prerender and sitemap registration remains manual.** `scripts/prerender.js` derives routes from `src/lib/routeMeta.ts`; `public/sitemap.xml` lists the same six location paths. `getPublishedGeoLocationPaths` is not used to generate either. Marking a record `published` alone will not make it discoverable or prerendered; it must also be registered in the existing route metadata/sitemap pipeline.
3. **Metadata is duplicated.** Each published page has metadata in its record and a static entry in `routeMeta.ts`. Runtime lookup uses the record, while the static entries continue to serve as the route gate. The two sources can drift.
4. **Validation is not a build gate.** Tests call validation helpers, but builds do not reject duplicate/invalid published records or missing prerender registrations. Exact-slug checks also do not identify semantic aliases such as Bangalore/Bengaluru.
5. **Service schema is absent.** The six page graphs contain `BreadcrumbList` and `WebPage`, but no `Service` node. Site-wide `EducationalOrganization`, `WebSite`, and `Place` nodes are present. No city-level `LocalBusiness` node was emitted, which correctly avoids suggesting local offices. Add service markup only if it can accurately describe actual service availability without implying a local facility.
6. **Business claims need owner confirmation.** Existing page content and metadata refer to partner flying schools. This verification did not independently establish those business relationships. Confirm the current relationships before relying on or expanding those claims.
7. **Administrative-area labels need clearer semantics.** Delhi and Chandigarh are stored in the `state` field as if they were states, though they are NCT/Union Territory-level jurisdictions. Consider a neutral administrative-area field/type before expanding the dataset.
8. **Country-level presence is ambiguous in the hub.** The India record uses `own-centre`, which causes the hub card badge to read “Our centre.” The page and hub correctly state the only centre is in Dwarka, but a country page should not visually imply a country-wide centre.

## 2. Existing location routes

All six live routes returned HTTP 200 when checked on 2026-12-16. Each has a unique title, description, canonical, and H1. No explicit robots meta tag was found; therefore the pages are indexable by default.

| Route | Title | H1 | Canonical |
|---|---|---|---|
| `/locations/india` | Pilot Training in India: The Two Phases Explained | Pilot Training in India | `https://www.flystar.co.in/locations/india` |
| `/locations/delhi` | Pilot Training in Delhi \| Flying Star Aviator | Pilot Training in Delhi | `https://www.flystar.co.in/locations/delhi` |
| `/locations/mumbai` | Pilot Training for Mumbai Candidates \| Flying Star Aviator | Pilot Training for Candidates in Mumbai | `https://www.flystar.co.in/locations/mumbai` |
| `/locations/bangalore` | Pilot Training in Bangalore \| Flying Star Aviator | Pilot Training for Candidates in Bangalore | `https://www.flystar.co.in/locations/bangalore` |
| `/locations/hyderabad` | Pilot Training in Hyderabad \| Flying Star Aviator | Pilot Training for Candidates in Hyderabad | `https://www.flystar.co.in/locations/hyderabad` |
| `/locations/usa` | Flight Training in the USA for Indian Candidates | Flight Training in the USA for Indian Candidates | `https://www.flystar.co.in/locations/usa` |

The six descriptions were also checked and are pairwise unique. Their page-specific introduction, context, and `whatWeDo` content are present in the new records and rendered. The current component retains the address, related reading, and contact CTA. This source comparison did not find evidence that the prior page-specific content was dropped; the unrendered `localCandidateInformation` is a gap in the new data model's delivery, not a missing prior passage.

The live responses contained valid JSON-LD. The site-wide graph types were `EducationalOrganization`, `WebSite`, and `Place`; each location page also emitted `BreadcrumbList` and `WebPage`. No `FAQPage` was emitted because the current FAQs are empty. JSON syntax was parsed successfully. A third-party rich-results validator was not run.

Configured internal link destinations checked live:

- `/dgca/ground-classes` — 200
- `/dgca/computer-number` — 200
- `/blog/how-to-choose-a-flying-school-in-india` — 200
- `/pilot-training/guide-to-conversion` — 200

The `/locations` hub explicitly states that the only training centre is in Dwarka, New Delhi, explains the distinction between local facilities and services for candidates elsewhere, and links only to the six published records. The India-card badge noted above remains potentially ambiguous.

## 3. Prerender and Vercel behavior

- The normal Vite build's postbuild step did not find a configured Chromium executable in the earlier Phase 2 build. For this verification, Chrome was located at `C:\Program Files\Google\Chrome\Application\chrome.exe`, `PRERENDER_EXECUTABLE_PATH` was set, and `scripts/prerender.js` was run successfully.
- The prerender script generated HTML for 79 registered routes, including all six existing location routes under `dist/locations/<slug>/index.html`.
- Inspection of all six generated files confirmed page text, title, description, canonical, H1, breadcrumb navigation, and parseable JSON-LD in the generated HTML. The content is present before browser-side hydration; this is not a claim that the unprerendered Vite shell contains that content.
- `vercel.json` serves generated files through the filesystem route before its final catch-all 404. It does not turn the generic React route into an HTML page for unregistered locations.
- The production checks and local prerender checks are separate: no local changes were deployed, and live results are not evidence that the current worktree has been deployed.

## 4. Candidate location verification

The candidate array contains 20 records and 20 distinct slugs. The `state`/country relationships were checked against the data; Delhi and Chandigarh need the administrative-area distinction noted above. Current statuses and production route results:

| Candidate | State/region in data | Status | Candidate URL |
|---|---|---|---|
| Delhi | Delhi | Ready for publication* | 200 |
| Mumbai | Maharashtra | Ready for publication* | 200 |
| Bengaluru | Karnataka | Requires unique content | 404 |
| Hyderabad | Telangana | Ready for publication* | 200 |
| Chennai | Tamil Nadu | Requires unique content | 404 |
| Pune | Maharashtra | Requires unique content | 404 |
| Kolkata | West Bengal | Requires unique content | 404 |
| Jaipur | Rajasthan | Requires unique content | 404 |
| Lucknow | Uttar Pradesh | Requires unique content | 404 |
| Chandigarh | Chandigarh | Requires business verification | 404 |
| Ahmedabad | Gujarat | Requires unique content | 404 |
| Bhopal | Madhya Pradesh | Requires unique content | 404 |
| Indore | Madhya Pradesh | Requires unique content | 404 |
| Dehradun | Uttarakhand | Requires unique content | 404 |
| Kochi | Kerala | Requires unique content | 404 |
| Patna | Bihar | Requires unique content | 404 |
| Guwahati | Assam | Requires unique content | 404 |
| Ranchi | Jharkhand | Requires unique content | 404 |
| Bhubaneswar | Odisha | Requires unique content | 404 |
| Nagpur | Maharashtra | Requires unique content | 404 |

The route for the Bengaluru candidate is `/locations/bengaluru`, which currently returns 404; the already-published Bangalore page is `/locations/bangalore` and returns 200. The candidate record itself says not to duplicate the existing Bangalore page, but the paths remain a semantic collision to resolve before publication.

\* Delhi, Mumbai, and Hyderabad are already published routes, not new candidates. Their candidate records are nevertheless marked `ready-for-publication`, which is misleading; they should be treated as existing pages rather than queued for publication. The remaining 17 candidate URLs all returned 404, so no new candidate location is currently live. No candidate routes appear in the sitemap. No candidates use the `not-recommended` status.

## 5. Git safety and repository state

Verification commands:

- `git status --short --branch` — branch is `main`; existing Phase 1.5 and Phase 2 work remains unstaged.
- `git diff --check` — clean.
- `git diff --stat` — reported the existing tracked Phase 1.5/Phase 2 changes; the new report is untracked and therefore not included in the diff stat.
- `git diff -- package-lock.json` — no changes.
- Confirmed `GEO_PHASE_1_AUDIT_REPORT.md`, `GEO_PHASE_1_5_REMEDIATION_REPORT.md`, and `GEO_PHASE_2_IMPLEMENTATION_REPORT.md` are still present and untracked.
- No files were staged, committed, pushed, or deployed.

The TypeScript check created two untracked `*.tsbuildinfo` files; both generated validation artifacts were removed after the check.

## 6. Tests and validation results

- Full test suite: **43 test files passed; 306 tests passed**.
- TypeScript: `npx tsc -b --pretty false` — passed.
- Lint: `npm run lint` — 0 errors, 9 pre-existing Fast Refresh warnings in shared UI/blog files.
- Local prerender: Chrome-driven `scripts/prerender.js` — 79 routes generated; six location HTML files inspected.
- Production route checks: six existing pages 200; candidate-path results are listed above.
- JSON-LD: all six live page graphs parsed as JSON. No external schema/rich-results validator was used.

## 7. Remaining issues and Phase 3 readiness

Before publishing additional GEO pages:

1. Render `localCandidateInformation` or remove/replace it in the model and validation rules so required content cannot be silently ignored.
2. Make published records drive prerender and sitemap registration, or add a build-time consistency gate that fails if a published record is missing from either.
3. Eliminate or validate duplicated metadata between location records and `routeMeta.ts`.
4. Reconcile Bengaluru with the existing Bangalore URL and canonical strategy; do not create a second equivalent city page.
5. Correct the statuses for the already-published Delhi, Mumbai, and Hyderabad pages.
6. Confirm partner-school/business claims and the availability of any services described.
7. Clarify state/UT modeling and prevent the India hub card from suggesting a national physical centre.
8. Add Service schema only where the service relationship and area of delivery are accurately represented; add FAQs only when real, useful answers exist.

**Conclusion:** Existing pages are reachable and Google-renderable, and candidate routes remain unpublished. The foundation is useful but is not yet a safe publication pipeline. Hold Phase 3 page expansion until the route-generation, content-rendering, slug-collision, status, and business-verification items above are addressed and revalidated.
