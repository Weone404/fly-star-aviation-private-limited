# GEO Phase 2.1 Verification Follow-up

**Verification date:** 2026-12-16
**Scope:** Diagnose the interrupted build/URL checks and complete read-only live URL verification.
**Verdict:** **PASS WITH BLOCKERS**
**Deployment/publication:** None.

## Summary

The prior isolated Vite build log was found and records a successful build (exit code `0`). The build produced an `index.html` in its separate temporary output directory; it did not target or clear the repository's existing `dist` directory.

The earlier candidate URL batch did not reach the network because PowerShell could not resolve `[System.Net.Http.HttpClient]`. A later recorded candidate-check command also contained a malformed XPath expression. With the sitemap parsed separately and each URL checked using `Invoke-WebRequest` inside its own `try/catch`, all 20 candidate URLs returned an observed HTTP status. Three are existing pages and are listed in the live sitemap; the other 17 returned actual HTTP 404 responses and are not listed.

The four configured internal-link destinations and `/locations` all returned HTTP 200 on direct GET requests. No source, existing report, or package-lock file was modified. Phase 3 location-page publication remains blocked by the architecture and business-verification issues documented below.

## 1. Build diagnosis

The previous build log was present at:

`C:\Users\Anurag\AppData\Local\Temp\flystar-geo-phase-2-1-build-072d31e7c14f483bbd1fec76a0f81f9e.log`

Recorded build details:

- `VITE_API_URL=https://fly-star-aviation-private-limited.onrender.com`
- Command: Vite production build with `--outDir C:\Users\Anurag\AppData\Local\Temp\flystar-geo-phase-2-1-vite-81e4d078bd9b46d7867d395cb5b1c1e7 --emptyOutDir`
- Vite: `6.4.5`
- Modules transformed: `2163`
- Build duration: `11.77s`
- Exit code: **0**
- Temporary output directory exists; its `index.html` exists.
- The repository `dist` directory also exists. The isolated build targeted only the temporary output path; it did not target or empty `dist`. The observed `dist/index.html` was 211,800 bytes, last modified at 20:41:35.

This was a direct Vite build, not `npm run build`; repository lifecycle hooks (`prebuild` and `postbuild`) were therefore not executed as part of this isolated build. The fresh temporary Vite output was not prerendered.

## 2. Previous PowerShell command failures

### Candidate batch

The recorded candidate-check command failed before making requests with:

`Unable to find type [System.Net.Http.HttpClient].`

The PowerShell host could not resolve that .NET type through the attempted syntax, so that invocation established no HTTP result. A later captured command also had a malformed XPath (`//*[local-name()='loc]`, missing the closing quote); the tool reported that execution was interrupted, so the transcript does not prove that XPath was the cause of that invocation's exit status. The sitemap was subsequently fetched and parsed separately using the valid XPath `//*[local-name()='loc']`.

### Internal routes

The later batch invocation was reported as interrupted by the tool and did not expose a PowerShell exception or per-route result. An earlier `HEAD` check showed HTTP 200 for the four configured destinations, and the location hub was also checked separately. This follow-up used individual GET requests with per-request exception handling; all five routes returned HTTP 200. No evidence indicates an application or HTTP failure caused by the routes themselves.

## 3. Live sitemap

`https://www.flystar.co.in/sitemap.xml` returned **200** and resolved to the same URL. Its XML parsed successfully and contained **79** `<loc>` URLs using the namespace-independent XPath `//*[local-name()='loc']`.

The live sitemap includes the current detail routes `/locations/delhi`, `/locations/mumbai`, `/locations/hyderabad`, and `/locations/bangalore` (as well as India and USA). Of the 20 candidate paths below, only Delhi, Mumbai, and Hyderabad are present. No draft candidate path is listed.

## 4. Candidate URL results

Each row is a direct GET result for `https://www.flystar.co.in` plus the listed path; the final URL is the same absolute URL because no redirects occurred. `REAL PAGE` means the response was HTTP 200 and its H1 identified the requested city. 404 rows are based on an actual HTTP response, not an exception or connectivity inference.

| Requested URL | HTTP | Final URL | Result | Live sitemap |
|---|---:|---|---|---|
| `/locations/delhi` | 200 | `/locations/delhi` | Real existing page | Yes |
| `/locations/mumbai` | 200 | `/locations/mumbai` | Real existing page | Yes |
| `/locations/bengaluru` | 404 | `/locations/bengaluru` | HTTP 404 | No |
| `/locations/hyderabad` | 200 | `/locations/hyderabad` | Real existing page | Yes |
| `/locations/chennai` | 404 | `/locations/chennai` | HTTP 404 | No |
| `/locations/pune` | 404 | `/locations/pune` | HTTP 404 | No |
| `/locations/kolkata` | 404 | `/locations/kolkata` | HTTP 404 | No |
| `/locations/jaipur` | 404 | `/locations/jaipur` | HTTP 404 | No |
| `/locations/lucknow` | 404 | `/locations/lucknow` | HTTP 404 | No |
| `/locations/chandigarh` | 404 | `/locations/chandigarh` | HTTP 404 | No |
| `/locations/ahmedabad` | 404 | `/locations/ahmedabad` | HTTP 404 | No |
| `/locations/bhopal` | 404 | `/locations/bhopal` | HTTP 404 | No |
| `/locations/indore` | 404 | `/locations/indore` | HTTP 404 | No |
| `/locations/dehradun` | 404 | `/locations/dehradun` | HTTP 404 | No |
| `/locations/kochi` | 404 | `/locations/kochi` | HTTP 404 | No |
| `/locations/patna` | 404 | `/locations/patna` | HTTP 404 | No |
| `/locations/guwahati` | 404 | `/locations/guwahati` | HTTP 404 | No |
| `/locations/ranchi` | 404 | `/locations/ranchi` | HTTP 404 | No |
| `/locations/bhubaneswar` | 404 | `/locations/bhubaneswar` | HTTP 404 | No |
| `/locations/nagpur` | 404 | `/locations/nagpur` | HTTP 404 | No |

All final URLs matched their requested URLs; no redirects or unexpected 200 fallbacks were observed. The server returned the explicit message `(404) Not Found` for each of the 17 unpublished candidate paths.

**Bangalore/Bengaluru distinction:** `/locations/bangalore` is an existing published route and is in the sitemap. The candidate slug `/locations/bengaluru` is distinct, returns 404, and is not in the sitemap. These spellings represent the same city, so the candidate remains a semantic duplicate risk and should not become a second page.

## 5. Existing routes and request-body capture

The initial individual GET checks captured response bodies separately in temporary files outside the repository:

| Requested URL | HTTP | Final URL | Response body | Evidence |
|---|---:|---|---:|---|
| `/locations` | 200 | `/locations` | 52,792 characters | Title “Our Locations \| Flying Star Aviator”; expected location-hub H1 present |
| `/locations/delhi` | 200 | `/locations/delhi` | 47,671 characters | Title “Pilot Training in Delhi \| Flying Star Aviator”; H1 present |

Additional configured internal routes, individually fetched with GET:

| Requested URL | HTTP | Final URL | Page identified |
|---|---:|---|---|
| `/dgca/ground-classes` | 200 | Same as requested | Yes |
| `/dgca/computer-number` | 200 | Same as requested | Yes |
| `/blog/how-to-choose-a-flying-school-in-india` | 200 | Same as requested | Yes |
| `/pilot-training/guide-to-conversion` | 200 | Same as requested | Yes |
| `/locations` | 200 | Same as requested | Yes |

## 6. Existing GEO page HTML and schema findings

The six published location pages were previously fetched and their local prerendered HTML was parsed. The repository prerender script was run with local Chrome and completed for 79 configured routes, including all six detail pages. The HTML files contain rendered page text, metadata, H1, breadcrumb navigation, and JSON-LD before client-side hydration. This validates the existing `dist` prerender output; it does not establish that the isolated temporary Vite build was prerendered.

The six pages have pairwise unique titles, descriptions, canonicals, and H1s. Each canonical is self-referencing. No explicit robots meta tag was found, so no page-level `noindex` directive is present. The page HTML contains the main content without requiring JavaScript to construct it.

Parsed JSON-LD types on each location page:

- Site-wide: `EducationalOrganization`, `WebSite`, and `Place`.
- Page-specific: `BreadcrumbList` and `WebPage`.
- All parsed JSON-LD blocks were syntactically valid.
- No location-page `LocalBusiness` node was emitted.
- `Service` and `FAQPage` nodes are absent; all six GEO records currently have empty FAQ arrays. No visible FAQ content is being omitted from FAQ schema.

The site-wide `Place` node identifies the Dwarka, New Delhi address. It is not a city-level business node for Mumbai, Bangalore, Hyderabad, or another service area. The existing location prose does make partner-school/FTO and regulatory statements; their current business accuracy was not independently established by this technical check. No third-party rich-results validator or primary-source DGCA fact audit was run.

## 7. Unresolved findings and Phase 3 readiness

Phase 3 location-page publication is **not safe to begin** until:

1. Partner-school relationships, services described outside Delhi, and date-sensitive DGCA statements are confirmed by the business and relevant primary sources.
2. The unused `localCandidateInformation` record field is rendered or removed from the required-content validation contract.
3. Published-record, `routeMeta`, prerender, and sitemap registration are linked or protected by a build-time consistency gate.
4. The three already-published cities are no longer classified as queued `ready-for-publication` candidates.
5. Bengaluru is kept from becoming a duplicate of the existing Bangalore page.
6. Delhi and Chandigarh are represented with appropriate administrative-area semantics, and the India hub card does not imply a country-wide physical centre.

The local Vite build and HTTP verification succeeded. The remaining blockers concern content accuracy and the location publication pipeline, not the diagnosed shell command errors.

## 8. Git safety

Final repository state at verification:

- Branch: `main` (`## main...origin/main`).
- Existing tracked modifications remain in `Footer.tsx`, `routeMeta.ts`, `schema.ts`, `seoKeywords.ts`, `Locations.tsx`, and `internalNavigation.test.tsx`.
- Existing untracked Phase 1, Phase 1.5, Phase 2, and Phase 2.1 reports and GEO implementation files remain present.
- `package-lock.json` has no diff.
- The earlier `git diff --check` was clean; `git diff --stat` showed the existing six modified tracked files (112 insertions, 396 deletions).
- No existing report or implementation file was overwritten or deleted. No source change, stage, commit, push, deploy, or new location page was made.
- This follow-up is a separate report; the existing `GEO_PHASE_2_1_VERIFICATION_REPORT.md` remains unchanged.

## Verdict

**PASS WITH BLOCKERS.** The isolated Vite build succeeded, all requested live URLs now have actual HTTP outcomes, and the candidate status/sitemap checks confirm that no draft city page is live or advertised. The earlier failures were command/tooling issues, not website route failures. However, business claims remain unverified and the publication pipeline has unresolved safeguards. **Do not begin Phase 3 page publication until the six readiness conditions above are addressed and rechecked.**
