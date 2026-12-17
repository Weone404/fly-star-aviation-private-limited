# GEO Phase 1 Audit Report

**Site:** https://www.flystar.co.in
**Repository:** Weone404/fly-star-aviation-private-limited
**Audit date:** 2026-12-15
**Scope:** Repository structure, existing location architecture, live technical signals, sitemap and robots, metadata, schema, datasets, internal linking, keyword research, competitors and implementation roadmap.
**Audit type:** Read-only except for this report. No website source files, routes, metadata, schema, sitemap, robots, package configuration or deployment settings were changed.

## 1. Executive summary

The repository already contains a location-page system at `/locations` and a safer presentation of FlyStar's actual operating model: one physical ground-training centre in Dwarka, New Delhi, and partner flying schools for the separate flying phase. The implementation is not a set of fully generated city pages; it is a small curated six-entry dataset.

The live technical baseline is materially better than the 2026-07-30 baseline:

- All 79 URLs in the local live sitemap returned HTTP 200 in a live sweep.
- The live sitemap and the render gate are connected through `scripts/generate-sitemap.mjs`; the sitemap excludes noindex routes and aliases.
- `robots.txt` allows the checked AI crawlers and allows public site access.
- All 61 unique HTTP(S) URLs extracted from live `llms.txt` returned HTTP 200.
- A static location dataset is present in `src/pages/Locations.tsx`.
- The live Organization, Place and per-page metadata/schema implementation distinguishes ground training from FTO flight training in the location model.

The highest-priority GEO risk is internal-link integrity. The footer and `KeywordLinkify` keyword map advertise 22 location URLs that do not exist and return HTTP 404. This creates repeated crawl/dead-end signals and must be fixed before any GEO expansion.

The first rollout should be phased and content-led. The existing `/locations/{location}` architecture is the safest fit for the current application. It should not be replaced by a second, parallel `/city/pilot-training` architecture unless an existing page is consolidated. No new GEO route is recommended in this Phase 1 report.

## 2. Existing website architecture

- Framework: Vite + React 18 + TypeScript.
- Routing: React Router in `src/App.tsx`.
- Dynamic location route: `/locations/:location`.
- Location components: `src/pages/Locations.tsx`.
- Metadata source: `src/lib/routeMeta.ts`.
- Canonical and alias source: `src/lib/routes.ts`.
- Schema source: `src/lib/schema.ts`.
- Static site-wide Organization/EducationalOrganization, WebSite and Place graph: `index.html`.
- Render gate: `scripts/prerender.js` and `scripts/prerender.mjs`, driven primarily by `src/lib/routeMeta.ts` plus blog routes.
- Sitemap: `scripts/generate-sitemap.mjs` generates `public/sitemap.xml` from route metadata and published blog content.
- Production routing: `vercel.json`.
- Content layout: `src/components/layout/Layout.tsx`.
- Linkification: `src/lib/seoKeywords.ts` + `src/components/layout/KeywordLinkify.tsx`.

The repository's current architecture is suitable for a controlled location section, provided the location route guard and route metadata cover the same allowlisted locations.

## 3. Existing GEO page inventory

The location dataset contains six entries. There is no separate state or country dataset beyond these entries.

| URL | Location | Page type | HTTP status | Canonical | Indexability | Content quality | Internal links | Recommendation |
|---|---|---|---|---|---|---|---|---|
| `/locations` | National location hub | Hub | 200 | `/locations` | Index, follow | Useful operational overview | Links to six curated locations | Keep; improve as a hub and remove weak/unsuitable internal targets |
| `/locations/india` | India | Country/national | 200 | `/locations/india` | Index, follow | Substantive; explains ground vs flying phases | Ground school, computer number, flying-school guides | Keep; consider aligning with `/pilot-training/india` to avoid intent overlap |
| `/locations/delhi` | Delhi | City | 200 | `/locations/delhi` | Index, follow | Strongest local page; own-centre facts and address | Computer number, ground classes, flying-school guide | Keep; strongest GEO page |
| `/locations/mumbai` | Mumbai | City | 200 | `/locations/mumbai` | Index, follow | Substantive and honest; no local centre claimed | Flying-school and DGCA guidance | Keep |
| `/locations/bangalore` | Bangalore | City | 200 | `/locations/bangalore` | Index, follow | Substantive and honest; no local centre claimed | Flying-school and DGCA guidance | Keep |
| `/locations/hyderabad` | Hyderabad | City | 200 | `/locations/hyderabad` | Index, follow | Substantive and honest; no local centre claimed | Flying-school and DGCA guidance | Keep |
| `/locations/usa` | United States | Country/international | 200 | `/locations/usa` | Index, follow | Substantive; conversion and partner-school framing | Flying-school and conversion guidance | Keep, while monitoring whether the operational facts remain current |

Terminal summary classification:

- Existing location pages discovered: **6 dedicated location pages plus 1 location hub**
- Valid and indexable location pages: **6**
- Duplicate or low-quality location pages: **0 confirmed**
- Existing location datasets: **1**
- Existing location route: `/locations/:location`

The generic dynamic route may appear to handle arbitrary slugs in local React code, but unknown paths are not prerendered and live HTTP checks returned 404. It therefore does not create an indexable page for an unknown location.

## 4. Technical SEO findings

### 4.1 P0: Broken internal location links

Twenty-two paths in `src/components/layout/Footer.tsx` and `src/lib/seoKeywords.ts` currently link to location routes that do not exist:

- Chennai
- Kerala
- Pune
- Coimbatore
- Gujarat
- Goa
- Gurgaon
- Tamil Nadu
- Rajasthan
- Haryana
- Punjab
- Andhra Pradesh
- Arunachal Pradesh
- Assam
- Bihar
- Chhattisgarh
- Himachal Pradesh
- Noida
- Ghaziabad
- Nagpur
- Maharashtra
- Jaipur

All 22 live HTTP checks returned 404. Kolkata and 22 more entries in the link data should also be audited before publication because the dynamic route is not evidence that a slug has a real page.

**Required Phase 2 action:** replace all broken location targets with existing canonical pages or remove the targets until a real page is published and prerendered.

### 4.2 Metadata and canonicals

- `src/lib/routeMeta.ts` is the canonical metadata source and render gate.
- The six location entries have unique titles and descriptions.
- The existing location entries have matching canonical URLs.
- The location hub has matching `/locations` metadata.
- Alias routes are normalized in `src/lib/routes.ts`.

No per-location Open Graph or robots override is currently required; the page-level defaults should be reviewed for a future template.

### 4.3 Render gate and sitemap

- Local sitemap count: **79 URLs**.
- Static `routeMeta.ts` keys: **64**.
- The remaining sitemap entries are blog routes generated from `blogData.js`.
- Live sitemap sweep: **79/79 HTTP 200**.
- The sitemap generator excludes noindex route metadata and aliases.
- `vercel.json` has an explicit catch-all 404, so routes without prerendered output remain at risk.

The live 79/79 result demonstrates that the previous 404 render-gate failure has been closed for the current sitemap. The result does not justify creating new routes without matching `routeMeta.ts` entries.

### 4.4 Robots and AI crawler access

Live `robots.txt` explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, CCBot, Applebot-Extended, Amazonbot and meta-externalagent. No checked AI crawler is blocked.

### 4.5 llms.txt

The live `llms.txt` has 61 unique in-domain URLs, and all 61 returned HTTP 200. The file is accurate for URL availability, though `llms.txt` is not an indexing or ranking requirement.

### 4.6 Structured data

The static entity graph in `index.html` contains EducationalOrganization, WebSite and Place nodes. The organization is correctly described as a CPL/ATPL ground-training institute, not an owning FTO.

`src/lib/schema.ts` implements:

- BreadcrumbList
- Per-page WebPage
- Course nodes for a defined course route set
- Service nodes
- BlogPosting and Article nodes for relevant content
- FAQ markup for pages with a defined visible FAQ source

Location pages should use an appropriate WebPage and BreadcrumbList graph. A separate Organization, local presence or fake program schema must not imply a physical centre where none exists.

### 4.7 HTTP status, redirects and duplicate content

The live location pages returned 200. Existing alias routing is centralized and avoids many legacy keyword URLs becoming pages.

Key duplicate-content risk:

- `/locations/india` overlaps `/pilot-training/india` but serves an existing location context.
- `/locations/delhi` overlaps `/dgca/ground-classes` and `/courses/cpl` in intent.
- Proposed city pages may overlap both the location system and existing DGCA content.

Future location pages need explicit primary-intent separation rather than thin keyword variations.

## 5. Indexing and sitemap findings

- Public sitemap URLs: **79**
- Live available sitemap URLs: **79/79**
- Live sitemap status: no failures observed
- No broken sitemap-listed location page was found.
- The sitemap already includes all six dedicated location pages and `/locations`.
- Sitemap aliases and noindex routes are excluded by the generator.

The 22 broken location links are not currently in the sitemap, but they are present in footer and linkification data. Their existence is still a P0 crawl-quality issue.

Search Console, indexing counts, ranking, impression and click data were not available. No claim is made about indexed counts or organic growth.

## 6. Keyword clusters

No search-volume or keyword-difficulty numbers are fabricated in this report. Existing repository research treats coverage separately from ranking.

### 6.1 Commercial location clusters

| Cluster | Primary intent | Existing best-fit page | GEO recommendation |
|---|---|---|---|
| DGCA ground classes / CPL ground classes | Commercial: local institute selection | `/dgca/ground-classes`, `/courses/cpl` | Prioritize Delhi/NCR; do not create a duplicate city page unless a unique local candidate need exists |
| ATPL ground classes | Commercial/procedural | `/courses/atpl`, `/become-a-pilot/airline-transport-pilot-licence` | No city-first pages initially |
| Pilot training / pilot course | Mixed | `/pilot-training`, `/pilot-training/india` | Keep broad pages separate from location pages |
| Pilot academy / pilot school | Ambiguous and potentially FTO misleading | `/locations/*`, `/pilot-training/*` | Avoid framing FlyStar as a flight school or FTO |
| Cadet pilot preparation | Commercial | `/cadet-pilot-programme` | Candidate-facing preparation, not location growth |
| Pilot career counselling | Commercial/informational | `/become-a-pilot/become-pilot` | Suitable for city pages with genuine candidate guidance |
| DGCA computer number | Informational/high intent | `/dgca/computer-number` | One national guide; do not duplicate by city |
| RTR(A) preparation | Commercial | `/rtr` | National or Delhi-focused only; no city duplication |

### 6.2 Location-specific candidates

Indian cities evaluated: Delhi, Mumbai, Bengaluru, Hyderabad, Chennai, Pune, Kolkata, Jaipur, Lucknow, Chandigarh, Ahmedabad, Bhopal, Indore, Dehradun, Kochi, Patna, Guwahati, Ranchi, Bhubaneswar and Nagpur.

The existing research does not establish search volume or SERP competition for every city. The list below is a rollout-priority estimate, not search-volume data.

International markets to evaluate after India:

- USA
- UK
- UAE
- Canada
- Australia
- New Zealand
- South Africa

Only the USA currently has a dedicated location page. International pages must explain foreign-authority licence systems, DGCA conversion requirements and the difference between ground guidance and flight training. They should not imply a FlyStar facility outside India.

## 7. Recommended location inventory

### Existing location inventory

Retain `/locations`, `/locations/india`, `/locations/delhi`, `/locations/mumbai`, `/locations/bangalore`, `/locations/hyderabad` and `/locations/usa` unless future evidence shows that a page's intent is better served by an existing canonical page.

### Add only after evidence and unique content are available

No location route should be added solely because a city name or state has search volume. A launchable location page must contain:

- Genuine audience-specific candidate guidance
- Clear physical-centre and partner-service boundaries
- Air-route or exam context that is relevant to the candidate
- National DGCA guidance without making local DGCA claims
- Real internal links to services the candidate can use
- Unique FAQs based on real candidate questions
- Verified primary sources for regulatory facts

## 8. Proposed URL structure

The existing `/locations/{location}` structure is the best fit. It avoids a second `/india/pilot-training`, `/delhi/pilot-training` and `/usa/pilot-training` naming system that would compete with existing course pages.

Recommended conventions:

- Hub: `/locations`
- Country/national: `/locations/india`
- City: `/locations/delhi`
- International: `/locations/usa`
- Service-specific location pages should only exist if they are commercially distinct and cannot be answered by an existing service page plus location context.

Do not create:

- `/india/pilot-training`
- `/delhi/pilot-training`
- `/mumbai/pilot-training`
- `/delhi/dgca-ground-classes`
- `/mumbai/dgca-ground-classes`

unless a Phase 2 architecture decision explicitly retires or redirects the existing location system and the new URLs avoid duplication.

## 9. Reusable GEO page template

Every future location page should include:

1. Unique title and meta description.
2. Canonical URL.
3. Location-specific H1.
4. 40–60 word answer-first introduction.
5. Candidate profile and likely starting point.
6. Exact FlyStar services available to that candidate.
7. Explicit physical-location statement.
8. Separate explanation of ground training and flying training.
9. Current DGCA guidance with primary links.
10. CPL and/or ATPL context only where relevant.
11. Computer Number guidance where relevant.
12. Flying-school selection guidance with no unsupported partner claims.
13. Location-specific FAQs grounded in visible page content.
14. Breadcrumb navigation.
15. Contextual internal links to course, DGCA and guide pages.
16. WebPage/BreadcrumbList schema; optional FAQPage only when visible and policy-eligible.
17. Responsive layout and accessible controls.
18. A single end-of-page CTA.

Content must be operationally honest. It must not imply a local office, fleet, flight school, DGCA approval or placement service unless verified.

## 10. Internal linking strategy

### Immediate fixes

- Remove or redirect 22 broken location targets.
- Align `src/lib/seoKeywords.ts` and Footer link lists.
- Prevent footer/keyword data from advertising routes that are not in `routeMeta.ts`.
- Add tests that validate every footer and keyword-link target against live routes or aliases.

### Future location-page linking

- Hub → curated location pages.
- Each location page → `/dgca/ground-classes`, `/dgca/computer-number`, a relevant flying-school guide and `/contact`.
- Delhi page → the most relevant local commercial pages.
- International page → conversion, medical and DGCA exam pages.
- Existing course pages → location hub only where a genuine local candidate context exists.
- Avoid creating circular location-link clusters with no unique landing-page content.

## 11. Structured data strategy

Site-wide:

- EducationalOrganization
- Organization
- WebSite
- Place

Per location:

- WebPage
- BreadcrumbList
- FAQPage only if the visible FAQ is current and policy-eligible

Do not add:

- AggregateRating or Review markup without a verified, policy-compliant source
- Course/Service markup to a location page unless the page genuinely describes that offering
- Physical LocalBusiness fields for cities where FlyStar has no centre
- Partner flying-school claims as FlyStar-owned branches or facilities

## 12. Content quality guidelines

- Answer-first sections near the top.
- Primary sources for regulatory facts.
- Last-updated and publication dates where maintained.
- Institutional author or named expert only in accordance with repository policy.
- No invented student counts, pass rates, fees, timelines, placements or partner lists.
- No "best", "leading", "world-class" or guarantee language.
- Separate candidate guidance from sales messaging.
- Treat DGCA and foreign-regulator information as change-sensitive.
- Reject duplicate city templates and replace place-holder text with genuinely local candidate value.

## 13. Competitor findings

Verified direct observations:

- Golden Epaulettes' live homepage markets DGCA ground classes, cadet preparation and counselling, and includes published course prices. It is a direct commercial competitor with a Delhi presence and strong ground-class messaging.
- VFTI's live homepage identifies itself as a DGCA-approved FTO in Gujarat, with aircraft and flight-training content. It is an FTO/flight-training competitor, not a like-for-like ground-institute comparison.

Repository prior research identifies Golden Epaulettes and VFTI as important SERP competitors, but does not provide exhaustive SERP rankings or search-volume data. The site should not copy either competitor's content or claims.

Search ranking, commercial model and location strategy require continued verification. No competitor's course claims, approvals or fees are adopted as FlyStar facts.

## 14. Risks and issues

| Priority | Issue | Evidence | Risk |
|---|---|---|---|
| P0 | 22 nonexistent location URLs exposed internally | Footer and seoKeywords link maps; live HTTP sweep all 404 | Crawl waste, broken UX, weak GEO architecture |
| P0 | Location expansion could imply false offices or partnerships | Existing custom-instruction restrictions and repository context | Brand and regulatory harm |
| P1 | Existing pages overlap broad CPL/pilot-training intent | `/locations/india`, `/locations/delhi`, course pages | Keyword cannibalization |
| P1 | Regulatory claims change | DGCA, medical, conversion, validity and fee areas | Stale or inaccurate advice |
| P1 | International pages require more operational review | USA page is the only international location page | Incorrect conversion advice or partner claims |
| P2 | Search Console and GA4 baselines unavailable | Previous audit limitation | No verified indexability or organic-impact measurement |
| P2 | Competitor SERPs not exhaustively verified | Direct homepage checks only | No fabricated ranking or demand assumptions |

## 15. Prioritized implementation roadmap

### Phase A: Repair and lock existing architecture

1. Remove or replace 22 broken location targets.
2. Add automated validation for route metadata, internal links and sitemap membership.
3. Keep existing six location pages.
4. Add explicit tests preventing a location link without a prerendered route.

### Phase B: Optimize existing pages before expansion

1. Improve `/locations/delhi` and `/locations/india` as distinct, high-value intent pages.
2. Improve `/locations/mumbai`, `/locations/bangalore` and `/locations/hyderabad` to answer candidate-specific questions.
3. Review `/locations/usa` for current conversion facts and partner terminology.
4. Reconcile location links with `/dgca/ground-classes`, `/courses/cpl`, `/dgca/computer-number` and relevant guides.

### Phase C: Controlled location rollout

Create no more than a few pages per batch. A page must meet a unique-content, factual and operational standard before route metadata, sitemap and internal-link changes are made.

## 16. Recommended first launch batch

Recommended batch: **20 Indian location pages**, subject to unique-content review.

1. Delhi
2. Mumbai
3. Bengaluru
4. Hyderabad
5. Chennai
6. Pune
7. Kolkata
8. Jaipur
9. Lucknow
10. Chandigarh
11. Ahmedabad
12. Bhopal
13. Indore
14. Dehradun
15. Kochi
16. Patna
17. Guwahati
18. Ranchi
19. Bhubaneswar
20. Nagpur

This list overlaps the repository's requested GEO location set. It does not imply a FlyStar centre in every city. For each city, the page must state that Delhi-based ground training is the available service and that flying training occurs separately through appropriately approved providers.

If unique content cannot be supplied for all 20, publish fewer pages. Priority of the first 20 should begin with Delhi NCR, Mumbai, Bengaluru, Hyderabad, Chennai and Pune, followed by the remaining cities.

International rollout:

- USA
- UAE
- UK
- Canada
- Australia
- New Zealand
- South Africa

International pages should follow after Indian location pages and only where FlyStar can clearly explain a candidate-specific service and conversion pathway.

## 17. Testing and validation checklist

Before any future location route is published:

- Page exists in `src/App.tsx`.
- Page key exists in `src/lib/routeMeta.ts`.
- Canonical is in `src/lib/routes.ts` as a canonical path, not only an alias.
- Prerender output exists for the route.
- Live route returns HTTP 200 without redirects.
- Route is included in `public/sitemap.xml`.
- Route is excluded if intentionally noindex.
- `robots.txt` does not disallow the route.
- Exactly one H1 is present.
- Location-specific title and description are unique.
- Canonical metadata matches the live URL.
- Breadcrumbs match visible hierarchy.
- Structured data uses the correct page type and no false local-presence node.
- Visible FAQs match FAQ JSON-LD.
- No unsupported office, aircraft, fleet or FTO claims exist.
- Every internal location link returns 200.
- Mobile layout has no horizontal overflow.
- `npm run lint` passes.
- `npm run build` or the repo's full build command passes.

## 18. Expected Phase 2 deliverables

If approved, Phase 2 should deliver only after the P0 broken-link repair:

- A fixed location-link allowlist.
- Route and sitemap tests.
- A reusable, fact-constrained location-page component.
- Optimized Delhi and India pages.
- A small first batch of new city pages.
- Per-page metadata and schema.
- Internal-link wiring.
- A sitemap regeneration and live sweep.
- Search Console and GA4 setup recommendations.
- Continued primary-source verification for every DGCA claim.

## Terminal summary

- Existing location pages discovered: **6**
- Valid and indexable location pages: **6**
- Duplicate or low-quality location pages identified: **0 confirmed**
- Existing location datasets: **1**
- Sitemap URLs: **79**
- Live sitemap URLs returning 200: **79**
- Live llms.txt URLs verified: **61**
- Recommended first-batch locations: **20 Indian cities**
- Critical technical problems:
  - 22 footer/keyword-link targets return 404
  - arbitrary location slugs do not have a corresponding prerendered route
- Recommended next steps:
  - Repair/remove broken location links
  - Enforce route allowlists and automated 404 checks
  - Optimize existing Delhi/India pages
  - Add a small, evidence-backed first batch only after those gates pass

## Verification limitations

- Search volume, keyword difficulty and ranking positions were not provided or independently exhaustively verified.
- Search Console indexing and query data were not available.
- GA4 and Core Web Vitals field data were not available.
- Competitor SERPs were not exhaustively crawled.
- Regulatory and operator facts remain subject to primary-source review.
- Third-party location, partnership and NAP claims require owner-controlled verification.
