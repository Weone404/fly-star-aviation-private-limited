# FlyStar Keyword-to-URL Mapping

## Canonical course and licence pages

| URL | Primary keyword | Supporting keyword cluster | Status |
|---|---|---|---|
| `/courses/cpl` | CPL ground classes | CPL course in India, CPL ground school, CPL syllabus, CPL eligibility, CPL exam preparation | Existing; protected, not rewritten in this pass |
| `/courses/atpl` | ATPL ground classes | ATPL coaching in India, airline transport pilot licence, ATPL syllabus, ATPL exam preparation | Existing; not rewritten in this pass |
| `/dgca/ground-classes` | DGCA ground classes | DGCA exam preparation, DGCA coaching, CPL/ATPL theory, subject preparation | Existing; protected, not rewritten in this pass |
| `/pilot-training/india` | commercial pilot training in India | pilot process, eligibility, licence requirements, pilot training after 12th | Existing; no duplicate page added |
| `/become-a-pilot/become-pilot` | how to become a pilot in India | pilot career, eligibility after 12th, CPL route | Existing |
| `/dgca/computer-number` | DGCA computer number | application, documents, Pariksha registration, exam application | Existing |
| `/rtr` | RTR(A) preparation | radio telephony licence, RTR(A) exam | Existing |
| `/contact` | pilot career counselling | CPL/ATPL/DGCA ground-class enquiry | Existing |

## Published location pages

| URL | Primary keyword | Secondary keywords | Content boundary |
|---|---|---|---|
| `/locations/india` | pilot training in India | commercial pilot training in India, pilot training after 12th in India, DGCA ground classes in India | National service area; one physical Dwarka centre |
| `/locations/delhi` | DGCA ground classes in Delhi | pilot training in Delhi, CPL ground classes in Delhi, DGCA classes in Dwarka | Own-centre page |
| `/locations/mumbai` | DGCA ground classes Mumbai | CPL ground classes Mumbai, online DGCA ground classes Mumbai, pilot career counselling Mumbai | Online/service access; no Mumbai centre |
| `/locations/hyderabad` | DGCA ground classes Hyderabad | CPL ground classes Hyderabad, online DGCA ground classes Hyderabad, pilot career counselling Hyderabad | Online/service access; no Hyderabad centre |
| `/locations/bangalore` | DGCA ground classes Bangalore | CPL ground classes Bangalore, online DGCA ground classes Bangalore, pilot career counselling Bangalore | Online/service access; no Bangalore centre |
| `/locations/usa` | DGCA ground classes online for international students | pilot career counselling for Indian students in USA, DGCA licence conversion, NRI pilot guidance | No USA office or local partner claim |

## Cluster routing rules

- Send course and licence queries to `/courses/cpl`, `/courses/atpl`, `/pilot-training/india`, or `/dgca/ground-classes`.
- Send DGCA examination and application queries to `/dgca/ground-classes`, `/dgca/computer-number`, or `/rtr`.
- Send Delhi and Dwarka intent to `/locations/delhi`.
- Send Mumbai, Hyderabad and Bangalore intent to the corresponding existing location page; describe online access and explicitly state that no local centre exists.
- Send India or NRI/foreign-licence-conversion intent to `/locations/india` or `/locations/usa`.
- Keep `/pilot-training/cpl` as the practical flying-stage guide; do not duplicate the CPL ground-course page.
- Do not create unverified pages for unconfirmed cities or flying-school claims.

## Maintenance

Update this mapping and `src/data/geo/locationRecords.ts` together. `src/lib/routeMeta.ts` must remain synchronized with location metadata and is the prerender/render gate.
