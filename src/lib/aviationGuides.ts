export type GuideStep = { title: string; text: string };
export type GuideTable = { columns: string[]; rows: string[][] };

export type GuideSection = {
  id: string;
  heading: string;
  kind: "prose" | "steps" | "checklist" | "table";
  lead: string;
  paragraphs?: string[];
  steps?: GuideStep[];
  items?: string[];
  table?: GuideTable;
};

export type GuideFaq = { q: string; a: string };
export type GuideSource = { label: string; url: string; note: string };
export type GuideLink = { label: string; to: string };

export type AviationGuide = {
  path: string;
  title: string;
  intro: string;
  layout: "selection" | "role" | "advisory" | "transaction" | "technical";
  publication: "index" | "noindex";
  publicationReason?: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  sources: GuideSource[];
  related: GuideLink[];
};

export const GUIDE_PUBLISHED_ON = "2026-12-09";
export const GUIDE_AUTHOR = "Flying Star Aviator Academics Team";
export const GUIDE_AUTHOR_URL = "https://www.flystar.co.in/editorial-policy";
export const AVIATION_GUIDE_DISCLOSURE =
  "This page is an aviation information guide. It does not imply an airline affiliation, regulatory approval, or that FlyStar directly provides every service discussed.";

export const GUIDE_SOURCES = {
  airIndiaCareers: {
    label: "Air India Careers: current openings and recruitment caution",
    url: "https://careers.airindia.com/",
    note:
      "Checked 9 December 2026. The page lists role families including Pilots, Cabin Crew, Cadet Pilot Program and Ground Services & Security, and warns candidates that Air India does not charge fees for job applications or interviews. It does not publish a universal selection sequence.",
  },
  dgcaParikshaFaq: {
    label: "DGCA Pariksha Flight Crew FAQ",
    url: "https://pariksha.dgca.gov.in/Form/PLT_FAQs",
    note:
      "Checked 9 December 2026. The portal says its FAQ is general guidance and must be read with current user manuals, notices, instructions and guidelines; those current documents control where there is a difference.",
  },
  dgcaPortal: {
    label: "Directorate General of Civil Aviation portal",
    url: "https://www.dgca.gov.in/digigov-portal/",
    note:
      "Checked 9 December 2026. The portal's AI-assistant disclaimer says its responses are informational, not official communication or legal interpretation, and directs users to verify critical information through official DGCA sources.",
  },
  faaRegistry: {
    label: "FAA Aircraft Registration",
    url: "https://www.faa.gov/licenses_certificates/aircraft_certification/aircraft_registry/register_aircraft",
    note:
      "Checked 9 December 2026. This is a United States source: it describes U.S. registration eligibility, registration applications and evidence of ownership such as bills of sale. It is not an Indian registration rule.",
  },
  faaCertification: {
    label: "FAA: How Does the FAA Certify Aircraft?",
    url: "https://www.faa.gov/aircraft/air_cert/airworthiness_certification",
    note:
      "Checked 9 December 2026; page marked last updated 22 July 2025. It describes the FAA's U.S. aircraft-certification oversight. It is included only as a jurisdiction-specific example, not as an Indian approval requirement.",
  },
} satisfies Record<string, GuideSource>;

const AIR_INDIA = GUIDE_SOURCES.airIndiaCareers;
const DGCA_FAQ = GUIDE_SOURCES.dgcaParikshaFaq;
const DGCA_PORTAL = GUIDE_SOURCES.dgcaPortal;
const FAA_REGISTRY = GUIDE_SOURCES.faaRegistry;
const FAA_CERT = GUIDE_SOURCES.faaCertification;

export const AVIATION_GUIDES: Record<string, AviationGuide> = {
  "/courses/Air-india-pilot-interview": {
    path: "/courses/Air-india-pilot-interview",
    title: "Air India Pilot Interview Preparation: Candidate Guide",
    intro:
      "Air India pilot recruitment criteria and selection details must be checked against the notice for the specific role and intake. This guide gives candidates a source-first way to prepare, assess practice materials and avoid treating coaching as airline access, endorsement or a hiring guarantee.",
    layout: "selection",
    publication: "index",
    sections: [
      {
        id: "official-notice",
        heading: "Start with the exact Air India vacancy",
        kind: "prose",
        lead:
          "Use the official vacancy for the role you intend to apply for; a general interview article cannot establish current eligibility or interview stages.",
        paragraphs: [
          "The Air India Careers page checked for this guide lists a Pilots category and links to a dedicated pilot-careers channel. The page we reviewed does not set out a universal interview sequence, and a category link is not proof that a particular vacancy is open. Check the dated vacancy notice itself, its application window and any amendments before making plans.",
          "Capture the notice URL and date, then make a short checklist of each requirement in the employer's own wording. Keep eligibility, documents, assessment stages and contact instructions separate. If a third-party page conflicts with the notice, pause and ask the recruiting employer through a verified channel rather than assuming either version is current.",
        ],
      },
      {
        id: "prepare-evidence",
        heading: "Build an evidence-based interview file",
        kind: "steps",
        lead:
          "Preparation is strongest when each answer can be connected to a genuine experience, record or decision rather than a memorised script.",
        steps: [
          {
            title: "Map the notice to your own record",
            text:
              "List the exact documents and qualifications the notice requests. Mark each item as ready, needs renewal or needs clarification; do not add requirements based only on an old forum post.",
          },
          {
            title: "Prepare concise examples",
            text:
              "For each experience-based question, note the situation, your responsibility, the action you personally took and what you learned. Do not inflate hours, responsibilities, ratings or outcomes.",
          },
          {
            title: "Review role-specific material",
            text:
              "Revisit the technical and operational subjects named by the employer, if any. This guide does not prescribe an airline syllabus or speculate about a panel's questions.",
          },
          {
            title: "Rehearse follow-up questions",
            text:
              "Practise explaining your reasoning and limits clearly. A useful mock interview identifies gaps for further study; it cannot predict the panel or determine the employer's decision.",
          },
        ],
      },
      {
        id: "evaluate-preparation",
        heading: "Compare interview-preparation resources",
        kind: "table",
        lead:
          "Before paying for preparation, compare what is actually delivered with the role notice and the provider's written terms.",
        table: {
          columns: ["Check", "Useful evidence", "Warning sign"],
          rows: [
            [
              "Airline-specific claims",
              "Current notice URL, publication date and clear limits",
              "Undated claims that a provider knows the current panel or has inside access",
            ],
            [
              "Practice format",
              "Written description of sessions, feedback and materials",
              "A vague promise of an interview slot or guaranteed selection",
            ],
            [
              "Commercial terms",
              "Itemised price, cancellation and refund conditions",
              "Pressure to pay before the provider identifies the service",
            ],
            [
              "Candidate evidence",
              "Practice using the candidate's actual experience and records",
              "Scripts that encourage invented qualifications or operational experience",
            ],
          ],
        },
      },
      {
        id: "recruitment-safety",
        heading: "Check recruitment messages and payment requests",
        kind: "checklist",
        lead:
          "Recruitment communication should be authenticated independently before a candidate shares documents or money.",
        items: [
          "Open the vacancy from Air India's official careers site rather than relying on a forwarded link.",
          "Compare the sender, role title, application reference and contact details with the official notice.",
          "Air India's careers page warns that it does not charge fees for job applications or interviews; treat a request for such a fee as a reason to stop and verify directly.",
          "Do not send identity or licence documents to an unverified personal email or messaging account.",
          "Keep copies of the notice, messages, receipts and any service agreement.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Air India publish one standard pilot interview process?",
        a:
          "The Air India Careers page checked for this guide lists a Pilots category and directs candidates to a dedicated careers channel, but the page does not describe one standard interview sequence. Use the current vacancy notice for the role and intake you are applying to, and verify any later instructions through the employer's official channel.",
      },
      {
        q: "Where should I check Air India pilot eligibility?",
        a:
          "Check the dated official vacancy notice for the specific pilot role. The careers landing page is a starting point, not a substitute for the role's criteria. Save the notice and confirm whether a later update changes its qualifications, documents, application window or selection instructions before relying on an older summary.",
      },
      {
        q: "Can interview coaching guarantee selection?",
        a:
          "No preparation provider can decide an airline's selection outcome. Coaching may provide practice or feedback if those activities are clearly described, but it does not establish airline access, endorsement, a recruitment connection or a job offer. Treat a guaranteed selection claim as unsupported unless the employer itself confirms it in writing.",
      },
      {
        q: "Does the Air India Careers page describe interview stages?",
        a:
          "The Air India Careers page reviewed for this guide lists job families and links to role-specific recruitment channels, but it does not provide a universal interview-stage list. Do not infer the stages from another intake or an old third-party account; check the current notice and its candidate instructions.",
      },
      {
        q: "Does Air India charge a fee for pilot applications or interviews?",
        a:
          "The Air India Careers page checked on 9 December 2026 warns that the company does not charge fees for job applications or interviews and cautions candidates about recruitment scams. Reopen the current official page before acting, and independently verify any message that asks for money or documents.",
      },
      {
        q: "What should I ask an interview-preparation provider before paying?",
        a:
          "Ask for the exact sessions, materials, feedback method, instructor identity, schedule, total price and cancellation terms in writing. Ask the provider to separate practice from airline recruitment and to disclose any relationship it claims. Do not rely on an oral promise of access, endorsement, selection or employment.",
      },
      {
        q: "Is this an Air India course or an airline partnership?",
        a:
          "No. This is an independent information guide and makes no claim that FlyStar provides Air India interview coaching or has an Air India affiliation, endorsement or recruitment arrangement. Confirm any provider's actual course and relationship claims directly with the provider and the airline.",
      },
      {
        q: "Should I rely on interview questions posted online?",
        a:
          "Treat remembered questions as individual accounts, not an official question bank or a promise about a future interview. Use them only to identify topics for honest practice, then return to the current vacancy notice and your own verified experience. Do not share confidential recruitment material or misrepresent another candidate's account as official.",
      },
    ],
    sources: [AIR_INDIA],
    related: [
      { label: "Compare airline pilot interview preparation", to: "/courses/airline-preparation" },
      { label: "Read about cadet pilot programmes", to: "/cadet-pilot-programme" },
    ],
  },
  "/courses/airline-preparation": {
    path: "/courses/airline-preparation",
    title: "Airline Pilot Interview Preparation: A Practical Guide",
    intro:
      "Airline pilot recruitment is employer-specific, while pilot licensing is governed by the relevant aviation authority. This guide helps candidates separate those decisions, check source dates and evaluate interview practice without assuming a standard airline process or promising a hiring result.",
    layout: "selection",
    publication: "index",
    sections: [
      {
        id: "separate-licensing-hiring",
        heading: "Separate a licence pathway from an employer's selection",
        kind: "table",
        lead:
          "A licensing authority and an airline answer different questions; do not use one body's information as proof of the other's criteria.",
        table: {
          columns: ["Question", "Where to verify", "What it does not prove"],
          rows: [
            [
              "What rules apply to a licence or examination?",
              "The current licensing authority manual, rule or notice",
              "That an airline has a vacancy or will select a licence holder",
            ],
            [
              "What qualifications does this employer request?",
              "The dated vacancy notice for the named role",
              "That another airline or intake uses the same criteria",
            ],
            [
              "What is the selection sequence?",
              "The employer's current candidate instructions",
              "That a third-party summary reflects the present intake",
            ],
            [
              "What does a preparation course include?",
              "The provider's written syllabus and commercial terms",
              "That the course is endorsed by an airline",
            ],
          ],
        },
      },
      {
        id: "source-check",
        heading: "Use a source log for every airline-specific claim",
        kind: "steps",
        lead:
          "A short source log prevents an old recruitment claim from quietly becoming a current requirement.",
        steps: [
          {
            title: "Name the employer and role",
            text:
              "Write down the airline, pilot position, intake or vacancy reference and notice date. If any of those are missing, the claim may not match your application.",
          },
          {
            title: "Open the employer's own notice",
            text:
              "Reach it from the official careers site. Record the live URL and check whether an amendment, closing notice or updated document is linked.",
          },
          {
            title: "Keep requirements separate",
            text:
              "Use one list for licensing or examination conditions and another for employer selection criteria. Mark who issued each item and when it was checked.",
          },
          {
            title: "Resolve contradictions before acting",
            text:
              "Ask the employer's published contact to clarify a conflict. Do not spend money, travel or submit sensitive records based only on a social post or an undated coaching page.",
          },
        ],
      },
      {
        id: "choose-practice",
        heading: "Choose practice that improves communication, not claims",
        kind: "prose",
        lead:
          "A useful preparation plan is transparent about its limits and works from the candidate's real record.",
        paragraphs: [
          "Candidates can practise giving concise explanations of their training decisions, responsibilities, learning and limitations. They can also review role-relevant technical material identified in the vacancy, organize requested records and prepare questions about the job. None of these steps predicts a specific panel or substitutes for an employer's criteria.",
          "A provider should identify what it does: for example, mock conversations, written feedback or study planning. It should also state what it does not do, such as issue a licence, change an employer requirement, arrange an interview or guarantee an offer. Check fees, schedule, cancellation terms and the identity of anyone delivering a paid service before enrolling.",
        ],
      },
      {
        id: "example-source",
        heading: "What an official careers page can and cannot tell you",
        kind: "checklist",
        lead:
          "An employer careers landing page is useful for finding official role channels, but the detailed vacancy remains the controlling source for a particular application.",
        items: [
          "The Air India Careers page checked for this guide lists Pilots, Cadet Pilot Program and other job families.",
          "That page does not establish a common interview sequence across all roles or intakes.",
          "It warns candidates that Air India does not charge fees for job applications or interviews; this statement is specific to Air India and should not be generalized to every employer.",
          "For Indian Flight Crew examination information, DGCA's Pariksha FAQ says its general guidance must be read with current manuals and notices.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are airline pilot interviews the same as DGCA examinations?",
        a:
          "No. An aviation authority's licensing or examination rules and an employer's recruitment decisions are separate processes. Check the current authority material for licensing questions and the specific airline vacancy for selection criteria. A candidate's progress in one process does not establish a hiring decision in the other.",
      },
      {
        q: "Do all airlines use the same pilot interview stages?",
        a:
          "This guide does not assume a common sequence. An employer may describe steps for a particular role or intake, and those instructions can change. Use the dated vacancy notice and later official messages for the application you are making; do not transfer a process from another airline or an earlier recruitment round.",
      },
      {
        q: "How do I check whether airline recruitment criteria are current?",
        a:
          "Find the role from the airline's official careers website, note the notice date and reference, and check for amendments or closure notices. If a qualification or stage is unclear, contact the recruiting employer using the published channel before paying for preparation or sending sensitive documents.",
      },
      {
        q: "Can interview coaching secure an airline job?",
        a:
          "No. Interview practice may help a candidate organize answers or receive feedback, but selection remains with the employer. A course cannot itself grant an aviation licence, create a vacancy or guarantee a job. Ask providers to describe their service and terms without implying access, endorsement or guaranteed placement.",
      },
      {
        q: "What should an airline interview-preparation course disclose?",
        a:
          "Request a written scope, schedule, practice format, materials, fee, cancellation policy and the identity or qualifications of the people delivering it. Ask whether airline-specific material is dated and sourced. The provider should distinguish preparation from recruitment and make no unsupported promise about selection outcomes.",
      },
      {
        q: "Can I use a social-media post to confirm a vacancy?",
        a:
          "Use social-media posts only as a lead to the employer's official vacancy page. Confirm the role, reference, application deadline and contact details from the official notice. A forwarded graphic or private message does not verify that a vacancy is live or that a payment request is genuine.",
      },
      {
        q: "Does FlyStar offer airline interview coaching?",
        a:
          "FlyStar's current confirmed scope in this guide is not extended to airline interview coaching. This page is informational and does not claim that FlyStar offers the course, has airline affiliation or can arrange recruitment access. Confirm any provider's present service scope directly before making a decision.",
      },
      {
        q: "What is the safest source for DGCA examination information?",
        a:
          "Use the current DGCA and Pariksha manuals, notices and instructions for the relevant application route. The Flight Crew FAQ itself says it is general guidance and that current official manuals and notices control where information differs. Recheck the live source before relying on a procedural detail.",
      },
    ],
    sources: [AIR_INDIA, DGCA_FAQ],
    related: [
      { label: "Prepare for an Air India pilot interview", to: "/courses/Air-india-pilot-interview" },
      { label: "Review the pilot licensing pathway", to: "/become-a-pilot/become-pilot" },
    ],
  },
  "/courses/cabin-crew": {
    path: "/courses/cabin-crew",
    title: "Cabin Crew Careers: Candidate Research and Preparation",
    intro:
      "Cabin-crew vacancies are employer-specific. This guide explains how to verify the role notice, compare preparation services and keep recruitment claims separate from training claims. It does not state universal eligibility criteria or imply that FlyStar offers cabin-crew training or airline recruitment.",
    layout: "role",
    publication: "index",
    sections: [
      {
        id: "role-notice",
        heading: "Read the vacancy for the exact cabin-crew role",
        kind: "prose",
        lead:
          "Use the airline's own role notice for current eligibility, documents, work location and selection instructions.",
        paragraphs: [
          "The Air India Careers page checked on 9 December 2026 lists Cabin Crew as a job family and links to a dedicated careers channel. That landing page does not provide a universal cabin-crew qualification list or selection process. Read the notice for the specific vacancy, including its publication date, application window and any updates.",
          "Separate employer requirements from advice offered by a training provider. A provider may recommend practice, communication exercises or interview preparation, but that recommendation is not automatically an airline requirement. If the vacancy does not state a condition, ask the employer through its official contact rather than treating a course brochure as a substitute.",
        ],
      },
      {
        id: "compare-claims",
        heading: "Separate three different claims",
        kind: "table",
        lead:
          "Course availability, a certificate and recruitment access are different propositions and need different evidence.",
        table: {
          columns: ["Claim", "Evidence to request", "Do not infer"],
          rows: [
            [
              "A training course exists",
              "Current syllabus, schedule, location and written terms",
              "That an airline accepts or requires it",
            ],
            [
              "A certificate is issued",
              "Issuer, assessment method and what the certificate represents",
              "That the certificate is a licence or job qualification",
            ],
            [
              "Recruitment or placement connection",
              "Current written authorization from the named employer",
              "That a logo, past event or trainer biography proves a partnership",
            ],
          ],
        },
      },
      {
        id: "prepare",
        heading: "Prepare without memorising unsupported criteria",
        kind: "checklist",
        lead:
          "Preparation can focus on accurate communication and the employer's published instructions without guessing what a future panel will ask.",
        items: [
          "Keep the current vacancy notice and make a checklist using its exact wording.",
          "Prepare clear examples from your own study, work or service experience; do not claim duties you did not perform.",
          "Practise listening, concise answers and follow-up questions without presenting a script as an official answer key.",
          "Confirm required documents, interview arrangements and contact methods from the employer.",
          "Keep a copy of the training provider's schedule, fees, cancellation and refund terms before enrolling.",
        ],
      },
      {
        id: "recruitment-safety",
        heading: "Avoid recruitment-fee and placement confusion",
        kind: "steps",
        lead:
          "Before paying or sharing personal information, verify who is asking, what service is being purchased and whether an airline actually authorized the claim.",
        steps: [
          {
            title: "Verify the employer channel",
            text:
              "Navigate from the airline's official careers website and check the role notice directly.",
          },
          {
            title: "Check each payment separately",
            text:
              "A course fee, where a genuine course exists, is not the same as an airline application fee. Ask the provider and employer what a requested payment is for.",
          },
          {
            title: "Ask for relationship evidence",
            text:
              "Request current written authorization if a provider claims airline affiliation, recruitment access or guaranteed placement.",
          },
          {
            title: "Keep the record",
            text:
              "Save notices, contracts and receipts. Report suspicious messages through the employer's current official contact route.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does every airline use the same cabin-crew eligibility criteria?",
        a:
          "This guide does not publish a universal eligibility list. Criteria should be checked in the vacancy notice for the employer, role and intake being considered. A training provider's preferred entry conditions are not automatically an airline requirement; ask the employer to clarify any missing or conflicting condition.",
      },
      {
        q: "Where can I verify an Air India cabin-crew vacancy?",
        a:
          "Start at Air India's official Careers page, which lists a Cabin Crew category and links to its role-specific channel. Then open the notice for the actual vacancy and check its date, application window and instructions. The landing page alone does not establish that a specific position is open.",
      },
      {
        q: "Does completing a cabin-crew course guarantee employment?",
        a:
          "No. Completing a course does not establish an airline's selection decision or guarantee a job. Ask what the course teaches and what certificate, if any, is issued. Treat placement, recruitment access or airline endorsement as separate claims that require current written evidence from the named employer.",
      },
      {
        q: "Is cabin-crew training required before applying?",
        a:
          "Do not assume it is required. Check the current employer vacancy notice for stated qualifications and documents. A private course may offer preparation, but its existence does not make it an airline requirement. If the notice is unclear, ask the employer through the contact information it publishes.",
      },
      {
        q: "Does the Air India Careers page list cabin-crew roles?",
        a:
          "The Air India Careers page checked on 9 December 2026 lists Cabin Crew and provides a link to a dedicated recruitment channel. The page reviewed does not specify a universal set of qualifications or selection stages, so candidates should use the current notice for their target vacancy.",
      },
      {
        q: "Does Air India charge for job applications or interviews?",
        a:
          "Air India's Careers page warns that it does not charge fees for job applications or interviews and cautions candidates about recruitment scams. That statement is specific to Air India; do not apply it to a different employer without checking that employer's own current official information.",
      },
      {
        q: "Does FlyStar offer cabin-crew training?",
        a:
          "This guide does not claim that FlyStar currently offers cabin-crew training, recruitment or placement. The page is an independent candidate information resource. Confirm any provider's current course scope, fees and relationship claims directly with that provider before enrolling or sharing documents.",
      },
      {
        q: "What should I check before paying for cabin-crew interview preparation?",
        a:
          "Request a written description of the activities, materials, schedule, total price, cancellation terms and certificate issuer, if applicable. Ask whether any employer relationship is claimed and request current proof. Avoid treating a course completion certificate or practice session as evidence of airline selection or employment.",
      },
    ],
    sources: [AIR_INDIA],
    related: [
      { label: "Read the cabin-crew salary evidence guide", to: "/blog/air-hostess-salary-in-india-2026" },
      { label: "Compare airline pilot interview preparation", to: "/courses/airline-preparation" },
    ],
  },
  "/courses/ground-staff": {
    path: "/courses/ground-staff",
    title: "Airport Ground-Staff Careers: Role and Vacancy Guide",
    intro:
      "Airport ground-service jobs cover different functions and are recruited through employer-specific notices. This guide helps candidates identify the exact role, verify its requirements and evaluate training claims. It does not present one course as suitable for every position or imply FlyStar recruitment services.",
    layout: "role",
    publication: "index",
    sections: [
      {
        id: "identify-role",
        heading: "Identify the job title before choosing training",
        kind: "table",
        lead:
          "A broad label such as airport ground staff is not a single job description; compare the exact duties and criteria in the vacancy.",
        table: {
          columns: ["What to identify", "Why it matters", "Where to check"],
          rows: [
            [
              "Employer and contracting entity",
              "The airline, airport or service company may publish different roles",
              "The employer's official vacancy and application portal",
            ],
            [
              "Role title and work scope",
              "A candidate needs to know which function the notice covers",
              "The job description and any linked role profile",
            ],
            [
              "Location and schedule",
              "The notice, not a generic course page, controls the offered position",
              "The current vacancy and employer clarification",
            ],
            [
              "Eligibility and selection",
              "Requirements can be specific to the vacancy and employer",
              "The dated vacancy notice and later updates",
            ],
          ],
        },
      },
      {
        id: "official-category",
        heading: "Use employer career pages as the source of truth",
        kind: "prose",
        lead:
          "A careers page can help find job families, but detailed criteria must come from the vacancy for the role you want.",
        paragraphs: [
          "Air India's Careers page checked on 9 December 2026 lists Ground Services & Security among its job families. That label does not provide a complete list of duties, qualifications or current openings. Use it as a route to the employer's recruitment channel, then read the specific notice before deciding whether a course or credential is relevant.",
          "Do not assume that airport access, an airline uniform, or a job title shown in an advertisement proves a genuine vacancy. Confirm the employer, role reference, location, application method and contact channel independently. If the information is incomplete, ask the hiring entity rather than relying on a provider's summary.",
        ],
      },
      {
        id: "training-claim",
        heading: "Evaluate training claims against the actual role",
        kind: "checklist",
        lead:
          "Training is worth considering only after the target job and the provider's deliverables are clear.",
        items: [
          "Ask the provider to identify the roles its syllabus is intended to prepare for.",
          "Request the current course outline, teaching format, assessment method and certificate details in writing.",
          "Check whether the employer's vacancy actually requires the course or certificate; do not infer acceptance from a provider's marketing.",
          "Separate course tuition from recruitment, application or placement claims.",
          "Confirm the total cost, schedule, cancellation rules and refund terms before payment.",
        ],
      },
      {
        id: "application-process",
        heading: "A careful application workflow",
        kind: "steps",
        lead:
          "Keep the application tied to the employer's current process, and do not send sensitive records to an unverified contact.",
        steps: [
          {
            title: "Save the vacancy",
            text:
              "Record the source URL, role, location, notice date and closing date. Recheck for updates before applying.",
          },
          {
            title: "Match each criterion",
            text:
              "Create a requirement-by-requirement checklist. Ask the employer about unclear terms rather than guessing what a credential means.",
          },
          {
            title: "Submit through the stated channel",
            text:
              "Use the application route in the official notice and retain the confirmation or reference provided.",
          },
          {
            title: "Verify messages and charges",
            text:
              "Air India's page warns candidates that it does not charge job-application or interview fees. Treat this as Air India-specific guidance and verify other employers separately.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What jobs are included in airport ground staff?",
        a:
          "The phrase is broad and is not one universal job title. The Air India Careers page, for example, lists Ground Services & Security as a job family, but that label does not define every duty or vacancy. Read the employer's specific role description before comparing it with training.",
      },
      {
        q: "Where should I check airport ground-staff eligibility?",
        a:
          "Use the current vacancy notice from the actual hiring employer. It should identify the role and the criteria for that application. A training brochure or general career article is not a substitute; contact the employer through its published recruitment channel if a qualification or document requirement is unclear.",
      },
      {
        q: "Does a ground-staff course guarantee an airport job?",
        a:
          "No. A course cannot establish that an employer has a vacancy or will select a candidate. Ask for the course syllabus and commercial terms, then check whether the target employer asks for that preparation. Treat a placement guarantee or recruitment connection as a separate claim requiring written evidence.",
      },
      {
        q: "Does an airport ground-staff role have the same requirements everywhere?",
        a:
          "Do not assume so. Requirements depend on the employer and the specific position, and a job family can include different functions. Compare the published notice for each application instead of applying an old eligibility list or a course provider's preferred criteria to every airport role.",
      },
      {
        q: "Does Air India recruit for Ground Services & Security?",
        a:
          "The Air India Careers page checked on 9 December 2026 lists Ground Services & Security as a job family and links to vacancy information. This does not confirm that a particular position is currently open. Candidates should check the live notice, role title, location and application window.",
      },
      {
        q: "Does FlyStar offer airport ground-staff training?",
        a:
          "This guide does not state that FlyStar offers airport ground-staff training or recruitment. The content is for candidates evaluating roles and course claims. Confirm any provider's present scope, certificate details, fees and employer relationships directly before enrolling or supplying personal documents.",
      },
      {
        q: "How can I verify a ground-staff recruitment message?",
        a:
          "Navigate to the employer's official careers site yourself and compare the vacancy reference, role and contact details. Do not use a payment link or upload identity documents through an unverified message. Keep the notice and correspondence, and ask the employer to confirm any discrepancy.",
      },
      {
        q: "Should I take a course before applying?",
        a:
          "First read the target employer's vacancy and identify whether it requires or recommends a particular preparation. If it does not, compare the cost and content of any optional course with your own needs. Do not treat a provider's recommendation as an employer requirement or a guarantee of selection.",
      },
    ],
    sources: [AIR_INDIA],
    related: [
      { label: "Compare cabin-crew candidate guidance", to: "/courses/cabin-crew" },
      { label: "Review FlyStar's confirmed ground-training scope", to: "/services" },
    ],
  },
  "/courses/Indigo-pilot-interview": {
    path: "/courses/Indigo-pilot-interview",
    title: "IndiGo Pilot Interview Preparation: Candidate Guide",
    intro:
      "This guide provides a neutral method for preparing for a pilot recruitment conversation without publishing unverified IndiGo criteria or selection stages. The official IndiGo careers pages could not be retrieved during this review, so current airline-specific requirements are intentionally not stated.",
    layout: "selection",
    publication: "noindex",
    publicationReason:
      "The official IndiGo careers page timed out during source verification. No current airline-specific criteria or interview stages can be supported yet.",
    sections: [
      {
        id: "source-limit",
        heading: "What is and is not verified",
        kind: "prose",
        lead:
          "No current IndiGo role notice or interview-stage document was available to verify for this guide.",
        paragraphs: [
          "The official careers address did not respond to the research fetch on 9 December 2026. That failure does not show that the careers page is unavailable to candidates, and it does not establish that a particular vacancy exists. It means this page cannot responsibly state present eligibility, required records, assessment sequence or application dates for IndiGo.",
          "Use the official IndiGo careers channel directly when applying. Confirm that the role is a pilot position, note the notice date and reference, and check any candidate instructions or updates. Do not rely on an old third-party article to fill gaps in the current employer notice.",
        ],
      },
      {
        id: "candidate-record",
        heading: "Prepare your own training and experience record",
        kind: "checklist",
        lead:
          "A candidate can prepare accurately without assuming which documents or answers an employer will request.",
        items: [
          "Keep a private checklist of training, licence, examination and experience items that are actually documented.",
          "Separate verified facts from items that need renewal, explanation or confirmation.",
          "Use the employer's notice to decide which documents to submit; do not send extra sensitive records to unverified contacts.",
          "Prepare examples from real decisions and learning, and be clear about your personal responsibility.",
          "Do not invent flight hours, aircraft experience, qualifications, endorsements or selection outcomes.",
        ],
      },
      {
        id: "course-claims",
        heading: "Assess pilot-interview preparation claims",
        kind: "table",
        lead:
          "Ask a provider to distinguish practice from airline recruitment, and to document the service before payment.",
        table: {
          columns: ["Ask", "Evidence to request", "Decision rule"],
          rows: [
            [
              "What activities are included?",
              "Written session plan, feedback format and materials",
              "Do not buy a service described only as access",
            ],
            [
              "Is the content IndiGo-specific?",
              "Current official notice and review date",
              "Treat unsupported interview-stage claims as unverified",
            ],
            [
              "What does the fee cover?",
              "Itemised price, cancellation terms and refund conditions",
              "Do not conflate course fees with employer charges",
            ],
            [
              "Is an airline relationship claimed?",
              "Current written authorization from the airline",
              "A logo, anecdote or past visit is not proof of endorsement",
            ],
          ],
        },
      },
      {
        id: "ready-workflow",
        heading: "Use a source-first preparation sequence",
        kind: "steps",
        lead:
          "Keep research, practice and application decisions separate so a preparation resource does not become an unofficial recruitment source.",
        steps: [
          {
            title: "Find the official vacancy",
            text:
              "Open the current IndiGo careers channel directly and save the exact pilot role notice.",
          },
          {
            title: "Extract requirements verbatim",
            text:
              "Record the notice's own eligibility, document and application statements without adding criteria from memory.",
          },
          {
            title: "Prepare honest examples",
            text:
              "Practise communicating your real background and decisions; avoid memorised claims or answers that overstate your record.",
          },
          {
            title: "Recheck before applying",
            text:
              "Confirm that the role remains open and that no official update changed the instructions.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What are IndiGo's current pilot interview stages?",
        a:
          "This guide does not list current stages because the official IndiGo careers pages could not be retrieved during the source check on 9 December 2026. Check the live notice and candidate instructions directly. Do not treat another airline's process or an old account as IndiGo's current process.",
      },
      {
        q: "What eligibility does IndiGo require for a pilot vacancy?",
        a:
          "No current role notice was available to verify for this guide, so it does not state IndiGo eligibility criteria. Use the official vacancy for the specific position and intake, and confirm any later amendments directly with the employer before relying on an older summary.",
      },
      {
        q: "Does this page confirm an IndiGo pilot vacancy is open?",
        a:
          "No. The research fetch did not retrieve the official careers content, and this page does not infer a live vacancy from that failure. Check the official IndiGo careers channel for a current role, application window and instructions before preparing an application.",
      },
      {
        q: "Can a pilot interview-preparation course guarantee selection?",
        a:
          "No preparation course can establish an employer's hiring decision. A provider can describe practice and feedback if those activities are real and documented, but it cannot promise airline access, endorsement or a job without substantiated employer authorization. Ask for written scope and terms before paying.",
      },
      {
        q: "How should I prepare before the current vacancy is available?",
        a:
          "Organize your own training and experience records, identify items that need verification, and practise explaining real decisions and lessons. Avoid claiming airline-specific criteria before the employer publishes them. Recheck the official careers channel when you are ready to apply.",
      },
      {
        q: "Does FlyStar have an IndiGo recruitment relationship?",
        a:
          "This guide makes no claim that FlyStar has an IndiGo affiliation, endorsement or recruitment relationship. It also does not claim that FlyStar offers IndiGo interview coaching. Verify any such claim with both the provider and the airline using current written evidence.",
      },
      {
        q: "Should I pay a person who promises an IndiGo interview?",
        a:
          "Do not pay based only on a private message or verbal promise. Verify the vacancy and any recruitment instruction through IndiGo's official channel, and request a written agreement identifying any genuine preparation service. Keep payment terms separate from a claimed interview slot, selection result or job offer.",
      },
      {
        q: "Why is this page marked noindex?",
        a:
          "The official IndiGo careers page timed out during this review, leaving no verified current airline-specific source for eligibility or selection details. The page is retained as a cautious candidate guide, but it should not be promoted in search discovery until the official material can be checked and the guide updated.",
      },
    ],
    sources: [],
    related: [
      { label: "Read the general airline interview preparation guide", to: "/courses/airline-preparation" },
      { label: "Review the pilot licensing pathway", to: "/become-a-pilot/become-pilot" },
    ],
  },
  "/services/aircraft-management": {
    path: "/services/aircraft-management",
    title: "Aircraft Management: Owner Due-Diligence Guide",
    intro:
      "Aircraft management can refer to a range of administrative, technical or operational tasks. This guide is a contract-planning checklist, not an offer from FlyStar and not legal advice. Define the mandate, identify each responsible party and verify any authority-dependent claim in the aircraft's jurisdiction.",
    layout: "transaction",
    publication: "noindex",
    publicationReason:
      "No India-specific primary source for aircraft-management responsibilities was retrieved; keep noindex until applicable authority and contract sources are added.",
    sections: [
      {
        id: "define-mandate",
        heading: "Write down what the owner is delegating",
        kind: "table",
        lead:
          "A service label does not describe who will perform work, make decisions or accept liability; the agreement needs to do that.",
        table: {
          columns: ["Possible workstream", "Questions for the proposal", "Evidence to retain"],
          rows: [
            [
              "Administration",
              "What records, renewals or reporting tasks are included?",
              "Task list, reporting format and named contact",
            ],
            [
              "Maintenance coordination",
              "Who selects the maintainer and approves the work?",
              "Work-order process, approval limits and record access",
            ],
            [
              "Operations or scheduling",
              "Who makes each operational decision and under what authority?",
              "Written delegation and escalation route",
            ],
            [
              "Commercial management",
              "Who approves expenditure, contracts and third-party suppliers?",
              "Budget limits, fee schedule and conflict disclosures",
            ],
          ],
        },
      },
      {
        id: "responsibility-map",
        heading: "Create a responsibility map before signing",
        kind: "steps",
        lead:
          "A short responsibility map helps prevent an owner, manager and contractor from assuming someone else is handling a critical task.",
        steps: [
          {
            title: "Name the contracting entities",
            text:
              "Record the legal names of the owner, manager and each subcontractor. Verify signing authority and avoid relying on a trading name alone.",
          },
          {
            title: "Assign decisions",
            text:
              "For each task, identify who prepares a recommendation, who approves it, who performs it and who receives the record.",
          },
          {
            title: "Set limits and escalation",
            text:
              "Write down spending thresholds, urgent-contact arrangements, approval timeframes and what happens when the owner cannot be reached.",
          },
          {
            title: "Define reporting and exit",
            text:
              "Specify reporting frequency, access to records, notice periods, handover obligations and the method for returning owner property or data.",
          },
        ],
      },
      {
        id: "check-claims",
        heading: "Verify capability claims at the right level",
        kind: "checklist",
        lead:
          "Ask for evidence that matches the actual aircraft, work and jurisdiction rather than a general company profile.",
        items: [
          "Request the named personnel, qualifications and role boundaries for each technical task.",
          "Confirm which work is performed by the manager and which is subcontracted.",
          "For a claimed approval, verify its current status and exact scope with the issuing authority.",
          "Identify who controls the aircraft and who holds the relevant insurance; obtain qualified legal advice where the agreement affects liability.",
          "Review fees, commissions, conflicts, related-party suppliers and owner audit rights.",
        ],
      },
      {
        id: "records",
        heading: "Keep ownership records separate from management authority",
        kind: "prose",
        lead:
          "An aircraft record or registration check does not, by itself, explain the commercial scope of a management contract.",
        paragraphs: [
          "The FAA Aircraft Registration page is a United States example of a regulator publishing registration steps and evidence-of-ownership information. It is not an Indian registration rule and does not establish that a particular manager has operational, maintenance or commercial authority. For an aircraft in another jurisdiction, identify the local register and applicable rules.",
          "A manager's proposal should therefore be checked against the owner's title documents, aircraft records, contract authority and any required local permission. Treat those as separate questions and have suitable local professionals review matters outside your expertise.",
        ],
      },
    ],
    faqs: [
      {
        q: "What does aircraft management include?",
        a:
          "The term can describe different administrative, maintenance-coordination, operational or commercial tasks. It does not identify a fixed scope on its own. Ask the provider for a written task list, decision rights, subcontractors, fees, reporting duties and limits before comparing proposals.",
      },
      {
        q: "Does an aircraft manager become the aircraft owner?",
        a:
          "A management contract and ownership records address different questions. Do not infer a transfer of title or ownership from a manager's role. Review the title documents, register information and contract with qualified advisers in the aircraft's jurisdiction before relying on a claimed ownership or authority position.",
      },
      {
        q: "How can I verify an aircraft manager's authority?",
        a:
          "Start with the written mandate and identify which decisions it permits the manager to make. Check any claimed regulatory approval directly with the issuing authority and match its scope to the aircraft and task. A company profile or broad service label is not sufficient evidence of a specific authorization.",
      },
      {
        q: "Does aircraft management include maintenance?",
        a:
          "Not necessarily. A proposal may include maintenance coordination, direct maintenance, or neither. Ask which organization performs each task, who approves the work and where records are kept. Verify technical scope and any required permissions with the relevant authority and qualified maintenance professionals.",
      },
      {
        q: "What should an aircraft-management agreement specify?",
        a:
          "The agreement should identify the parties, scope, decision rights, spending limits, fees, subcontractors, reporting, records access, insurance responsibilities, liability, conflicts, termination and handover. The right terms depend on the aircraft and jurisdiction; obtain legal review rather than relying on a generic checklist.",
      },
      {
        q: "Can a United States aircraft registry be used for an Indian aircraft?",
        a:
          "The FAA registry information is specific to U.S.-registered aircraft and is not an Indian registration rule. For an aircraft registered elsewhere, identify the relevant national authority and local records. The FAA page is included here only to illustrate why jurisdiction must be identified before relying on a registry process.",
      },
      {
        q: "Does FlyStar manage or operate aircraft?",
        a:
          "This guide does not claim that FlyStar owns, operates or manages aircraft. FlyStar's confirmed published scope is ground training and examination preparation. Treat any aircraft-management claim as unconfirmed unless the business supplies current, verifiable evidence and written service details.",
      },
      {
        q: "What should I do before appointing an aircraft manager?",
        a:
          "Define the work, compare written proposals, verify the legal entities and any approval claims, identify conflicts and agree how records and decisions will be handled. Ask independent legal and technical professionals to review matters outside your experience, especially where authority or liability is unclear.",
      },
    ],
    sources: [FAA_REGISTRY],
    related: [
      { label: "Review aircraft maintenance and work-order checks", to: "/services/mro" },
      { label: "Understand CAMO scope questions", to: "/services/camo" },
    ],
  },
  "/services/aircraft-sourcing-sale": {
    path: "/services/aircraft-sourcing-sale",
    title: "Aircraft Purchase and Sale: Due-Diligence Guide",
    intro:
      "An aircraft transaction involves distinct questions about the parties, authority to sell, records, technical condition and contract terms. This guide outlines a due-diligence sequence; it does not claim that FlyStar brokers, sources, sells or owns aircraft. Rules and registries vary by jurisdiction.",
    layout: "transaction",
    publication: "noindex",
    publicationReason:
      "The available primary registry source is U.S.-specific, while no current India-specific aircraft transaction source was verified.",
    sections: [
      {
        id: "transaction-sequence",
        heading: "Move through the transaction in verifiable stages",
        kind: "steps",
        lead:
          "Do not treat a listing, inspection or deposit as proof that the seller can transfer the aircraft on the proposed terms.",
        steps: [
          {
            title: "Identify the parties and mandate",
            text:
              "Confirm the legal buyer, seller and any intermediary. Record who the intermediary represents, how it is paid and whether any conflict has been disclosed.",
          },
          {
            title: "Confirm identity and authority",
            text:
              "Match the aircraft identifiers and seller's authority to current records. Obtain local legal advice on ownership, liens, security interests and transfer requirements.",
          },
          {
            title: "Commission an independent technical review",
            text:
              "Agree the inspection scope with a qualified aircraft professional who represents the buyer's interests. Decide how findings, discrepancies and access will be handled before the inspection.",
          },
          {
            title: "Write the purchase conditions",
            text:
              "Document price, currency, deposit handling, conditions, delivery, taxes, acceptance, remedies, governing law and the circumstances in which funds are returned.",
          },
          {
            title: "Close and hand over records",
            text:
              "Use the local registry and legal process. Record what documents, keys, equipment, maintenance records and other items are delivered at closing.",
          },
        ],
      },
      {
        id: "records-v-condition",
        heading: "Separate registry evidence from technical condition",
        kind: "table",
        lead:
          "A registry or ownership document cannot replace a condition inspection, and an inspection report cannot establish title by itself.",
        table: {
          columns: ["Question", "Evidence to request", "Independent review"],
          rows: [
            [
              "Who can sell the aircraft?",
              "Current registry extracts, ownership documents and signed authority",
              "Local aviation transaction counsel",
            ],
            [
              "What aircraft is being sold?",
              "Serial and registration identifiers, configuration and included equipment",
              "Qualified technical inspector",
            ],
            [
              "What is its recorded history?",
              "Available aircraft and maintenance records, logbooks and modification history",
              "Independent records review",
            ],
            [
              "What happens if a discrepancy is found?",
              "Inspection conditions, acceptance criteria and remedies in the contract",
              "Buyer and seller's legal advisers",
            ],
          ],
        },
      },
      {
        id: "faa-example",
        heading: "Use registry sources only for their own jurisdiction",
        kind: "prose",
        lead:
          "The FAA's published process is useful as a U.S. example, not as a substitute for the register that governs the aircraft being purchased.",
        paragraphs: [
          "The FAA's Aircraft Registration page says that a U.S. registration application is made by the legal owner and identifies evidence such as bills of sale among the submitted documents. Those details are specific to U.S. registration. A buyer evaluating an aircraft in India or another country must identify the applicable local registry, forms, ownership rules and transfer process.",
          "A sale can also involve contractual, tax, import, export, financing and insurance questions. This guide does not resolve those questions or provide legal or engineering advice. Ask local specialists to review the records and transaction documents before transferring funds or accepting delivery.",
        ],
      },
      {
        id: "intermediary",
        heading: "Document an intermediary's role",
        kind: "checklist",
        lead:
          "If a broker, adviser or sourcing agent is involved, put its role and compensation on the record.",
        items: [
          "Identify the client the intermediary represents and any dual-representation arrangement.",
          "State whether the intermediary can negotiate, receive money, sign documents or merely introduce parties.",
          "Disclose commissions, referral payments, related parties and conflicts before engagement.",
          "Keep the mandate separate from the aircraft purchase agreement.",
          "Have qualified local counsel verify the authority to transfer the aircraft and the chosen closing process.",
        ],
      },
    ],
    faqs: [
      {
        q: "What should I verify before buying an aircraft?",
        a:
          "Identify the parties, aircraft, seller authority, registry position, available records, technical condition, included equipment and contract conditions. Use independent legal and technical reviewers. The exact checks depend on the aircraft and jurisdiction, so do not treat a generic checklist as a substitute for local advice.",
      },
      {
        q: "Does an aircraft listing prove that the seller owns it?",
        a:
          "No. A listing is not proof of title or authority to sell. Verify the seller and aircraft identifiers against applicable records, request current ownership evidence and have local counsel review liens or other interests. Confirm the transfer process with the relevant registry before transferring funds.",
      },
      {
        q: "Can a pre-purchase inspection confirm legal ownership?",
        a:
          "A technical inspection and ownership due diligence answer different questions. An inspection can assess the agreed technical scope; it does not establish who can transfer title. Arrange independent technical and legal reviews, and specify in the contract what findings permit a buyer to proceed or withdraw.",
      },
      {
        q: "What does the FAA say about U.S. aircraft registration?",
        a:
          "The FAA's registration page describes U.S. eligibility and says an aircraft is registered in the legal owner's name, with an application and evidence of ownership such as a bill of sale. These are U.S. procedures only; they should not be applied to an aircraft governed by another country's registry.",
      },
      {
        q: "Should I pay a deposit before the inspection?",
        a:
          "That is a contract and risk decision, not a universal rule. If a deposit is considered, have the agreement identify who holds the funds, release conditions, inspection rights, deadlines, cancellation terms and refund process. Obtain local legal advice before sending funds to a seller or intermediary.",
      },
      {
        q: "What records should be reviewed in an aircraft sale?",
        a:
          "Request the records relevant to the specific aircraft and transaction, then have qualified professionals assess completeness and consistency. The required documents depend on jurisdiction, aircraft history and the deal terms. Do not infer airworthiness, title or compliance from a single record or a seller's summary.",
      },
      {
        q: "Does FlyStar source or sell aircraft?",
        a:
          "This guide makes no claim that FlyStar owns, brokers, sources or sells aircraft. The business's verified published scope is ground-training and examination preparation. Any aircraft transaction service claim should be treated as unconfirmed until supported by current written evidence and an explicit service description.",
      },
      {
        q: "Who should review an aircraft purchase agreement?",
        a:
          "Use aviation transaction counsel familiar with the applicable jurisdiction and an independent aircraft technical specialist for the inspection and records review. A broker or seller may not represent the buyer's interests. Define each reviewer's role, independence, scope and deliverables in writing.",
      },
    ],
    sources: [FAA_REGISTRY],
    related: [
      { label: "Review aircraft-management contract questions", to: "/services/aircraft-management" },
      { label: "Check aircraft parts and records questions", to: "/services/components-spares" },
    ],
  },
  "/services/aviation-consultancy": {
    path: "/services/aviation-consultancy",
    title: "Aviation Consultancy: Scope and Due-Diligence Guide",
    intro:
      "Aviation consultancy is a broad label, not evidence of a particular qualification, approval or regulatory authority. This guide helps a client define a project, verify the proposed adviser and separate professional advice from an official regulator decision. It does not claim FlyStar provides consultancy.",
    layout: "advisory",
    publication: "index",
    sections: [
      {
        id: "statement-of-work",
        heading: "Turn a broad request into a defined scope",
        kind: "steps",
        lead:
          "A useful consultancy engagement starts with a written question and a deliverable that can be reviewed.",
        steps: [
          {
            title: "Describe the decision you need to make",
            text:
              "State the business or technical question, the aircraft or operation in scope and the decision-maker who will use the work.",
          },
          {
            title: "Specify the deliverable",
            text:
              "Name the report, analysis, meeting or other output, its format, assumptions, source material and acceptance criteria.",
          },
          {
            title: "Set boundaries",
            text:
              "List exclusions, dependencies, work requiring legal or engineering advice, and any step that must be completed by an authority or separately approved organization.",
          },
          {
            title: "Agree price and changes",
            text:
              "Document fees, expenses, milestones, schedule, change control, cancellation and payment conditions before work begins.",
          },
        ],
      },
      {
        id: "verify-adviser",
        heading: "Verify the person and capability for the assignment",
        kind: "checklist",
        lead:
          "Relevant expertise should be supported by evidence tied to the task, not inferred from a broad aviation title.",
        items: [
          "Ask who will perform and review the work, and what parts will be subcontracted.",
          "Request verifiable qualifications and project examples that are directly relevant to the requested deliverable.",
          "Confirm whether the adviser is acting for you, another party or multiple parties.",
          "Check professional indemnity, confidentiality, data handling and liability terms where relevant.",
          "Ask how recommendations will identify assumptions, source dates, uncertainty and required regulator confirmation.",
        ],
      },
      {
        id: "authority-v-advice",
        heading: "Keep advice separate from regulatory decisions",
        kind: "prose",
        lead:
          "An adviser can explain or prepare information, but a client should not treat a consultant's interpretation as an authority's approval.",
        paragraphs: [
          "DGCA's portal disclaimer says its own AI assistant provides informational guidance rather than official communication or legal interpretation, and directs users to verify critical information through official sources. The same practical caution applies when reviewing any intermediary's explanation: identify the controlling authority document and confirm an approval, licence or permission through the authority's official channel.",
          "Ask a consultant to identify the source version and date behind each rule-dependent conclusion. The proposal should say which decisions remain with the client, the authority or another qualified professional. This guide does not determine whether an individual adviser is authorized for a particular regulated task.",
        ],
      },
      {
        id: "engagement-review",
        heading: "Review the proposal before accepting it",
        kind: "table",
        lead:
          "Use a proposal review to catch gaps before they become disagreements about cost, responsibility or reliance.",
        table: {
          columns: ["Proposal section", "What to confirm", "Why it matters"],
          rows: [
            [
              "Scope and assumptions",
              "Included tasks, exclusions, source dates and dependencies",
              "Prevents a broad label from hiding different expectations",
            ],
            [
              "People and conflicts",
              "Named contributors, subcontractors and disclosed interests",
              "Lets the client assess independence and relevant capability",
            ],
            [
              "Deliverables and reliance",
              "Format, review, intended users and limits on reuse",
              "Clarifies what the client receives and may rely on",
            ],
            [
              "Commercial terms",
              "Fees, expenses, variations, cancellation and liability",
              "Makes the engagement measurable and reviewable",
            ],
          ],
        },
      },
    ],
    faqs: [
      {
        q: "What should an aviation consultancy proposal include?",
        a:
          "It should identify the client, project question, scope, deliverables, assumptions, exclusions, contributors, schedule, fees, change control, confidentiality, liability and acceptance process. If the work depends on a regulatory decision, state which authority makes that decision and how the client will verify it.",
      },
      {
        q: "Does an aviation consultant's advice count as regulatory approval?",
        a:
          "No. A consultant's analysis is not the same as a decision by the relevant authority. Ask the adviser to cite the current official source and identify any approval or permission that must be confirmed directly. This guide does not provide a legal interpretation or determine any specific authorization.",
      },
      {
        q: "How can I check an aviation consultant's qualifications?",
        a:
          "Ask for verifiable qualifications, relevant project experience and the names of people who will perform and review the work. Match the evidence to the specific assignment, and independently confirm any claimed licence or approval with its issuer. A general profile or company name alone does not establish suitability.",
      },
      {
        q: "Why does the DGCA portal say its AI assistant is not official communication?",
        a:
          "The DGCA portal's disclaimer says its AI assistant provides informational guidance and does not constitute official communication or legal interpretation. It advises users to verify critical information through official DGCA sources. The guide cites this disclaimer to distinguish informational explanations from formal regulator decisions.",
      },
      {
        q: "Should an aviation consultant guarantee an approval?",
        a:
          "A consultant may describe work it will perform, but an authority's decision is not controlled by an adviser. Ask what evidence supports any claimed approval outcome, what remains outside the consultant's control and how the contract handles an adverse decision. Avoid relying on a guarantee without clear, enforceable written terms.",
      },
      {
        q: "How do I compare consultancy fees?",
        a:
          "Compare the same defined scope, named contributors, deliverables, assumptions, review rounds, expenses and change terms. A lower headline price may omit tasks that another proposal includes. Ask for an itemized written fee and a process for approving additional work before it is performed.",
      },
      {
        q: "Does FlyStar provide aviation consultancy?",
        a:
          "This guide does not claim that FlyStar provides aviation consultancy, regulatory advisory services or approval assistance. It is a general client-side checklist. The business's confirmed published scope is ground training and examination preparation; other service availability requires current confirmation.",
      },
      {
        q: "What if a consultant's explanation conflicts with a regulator notice?",
        a:
          "Pause the decision and identify the current official document that applies to the specific activity. Ask the consultant to explain the source and resolve the discrepancy, then confirm with the authority or qualified counsel if needed. Do not treat an informal summary as overriding a current official instruction.",
      },
    ],
    sources: [DGCA_PORTAL],
    related: [
      { label: "Review FlyStar's confirmed service scope", to: "/services" },
      { label: "Read the general airline preparation guide", to: "/courses/airline-preparation" },
    ],
  },
  "/services/camo": {
    path: "/services/camo",
    title: "CAMO: Approval and Scope Verification Checklist",
    intro:
      "CAMO is an aviation term used in continuing-airworthiness contexts, but the applicable approval, responsibilities and terminology depend on the regulator and aircraft. This guide is limited to questions a client can ask; it does not establish FlyStar approval or provide regulatory advice.",
    layout: "technical",
    publication: "noindex",
    publicationReason:
      "No current primary-source CAMO rule or approval directory was retrieved for the relevant jurisdiction; do not index until the specific regulatory references are verified.",
    sections: [
      {
        id: "identify-jurisdiction",
        heading: "Identify the authority and aircraft context first",
        kind: "prose",
        lead:
          "An approval statement cannot be evaluated without knowing which authority, aircraft and work scope it refers to.",
        paragraphs: [
          "Before comparing a proposal, record the aircraft registration, operating context, proposed work and authority the provider says governs it. Regulatory terminology and accepted approval documents are not universal. A foreign approval should not automatically be treated as valid for an Indian aircraft or as covering every aircraft type and task.",
          "The DGCA portal directs users to verify critical information through official DGCA sources. For a CAMO-related question, locate the current rule, manual or approval directory published by the relevant authority and confirm the provider's status directly. This guide does not identify a current CAMO approval list or assert that any named organization holds one.",
        ],
      },
      {
        id: "scope-evidence",
        heading: "Match documentary evidence to the proposed work",
        kind: "table",
        lead:
          "Ask the provider to show the current approval and explain, in writing, how its scope fits the aircraft and proposed tasks.",
        table: {
          columns: ["Evidence to request", "Check", "Question to resolve"],
          rows: [
            [
              "Approval certificate or listing",
              "Issuing authority, validity and exact legal entity",
              "Does the issuing authority show this organization as current?",
            ],
            [
              "Scope or limitations",
              "Aircraft types, activities and any conditions shown",
              "Does the documented scope cover this aircraft and task?",
            ],
            [
              "Contract and responsibility map",
              "Who accepts each duty and what is excluded",
              "Which party makes decisions and maintains records?",
            ],
            [
              "Subcontractor evidence",
              "Identity, role and any separate approval claimed",
              "Does each third party's scope match the assigned work?",
            ],
          ],
        },
      },
      {
        id: "responsibilities",
        heading: "Set responsibilities and escalation before work starts",
        kind: "checklist",
        lead:
          "The agreement should make clear how recommendations, records, maintenance coordination and unresolved findings are handled.",
        items: [
          "Name the responsible legal entities and the individuals authorized to communicate decisions.",
          "Specify the records each party maintains and how the owner can access them.",
          "Set a process for reporting a discrepancy, requesting a decision and recording closure.",
          "Identify subcontracting, limits, fees and the party responsible for each deliverable.",
          "Ask a qualified local adviser to review any interpretation of the governing rules.",
        ],
      },
      {
        id: "no-approval-inference",
        heading: "Do not infer approval from a service label",
        kind: "steps",
        lead:
          "A web page, brochure or proposal can describe a service but cannot independently verify a regulated approval.",
        steps: [
          {
            title: "Record the exact claim",
            text:
              "Copy the claimed approval name, number, holder and scope without paraphrasing it.",
          },
          {
            title: "Locate the issuing authority",
            text:
              "Use the authority's official source and verify that the entity and scope match the claim.",
          },
          {
            title: "Compare against the aircraft and task",
            text:
              "Check limitations, aircraft applicability, conditions and subcontracted work.",
          },
          {
            title: "Retain the evidence",
            text:
              "Keep the official record, date checked, contract and any clarification received.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What does CAMO mean?",
        a:
          "CAMO is commonly used for a continuing-airworthiness management organization in some aviation regulatory frameworks. Exact legal terminology and responsibilities depend on the applicable authority and current rules. This page does not define a universal approval or confirm that any particular business holds one.",
      },
      {
        q: "How do I verify a CAMO approval?",
        a:
          "Identify the authority that issued the approval, then check the current official certificate or listing for the exact legal entity, status, scope and limitations. Match those details to the aircraft and work proposed. If no authoritative current record can be found, ask the authority or a qualified local adviser.",
      },
      {
        q: "Does every CAMO approval cover every aircraft?",
        a:
          "Do not assume that an approval covers every aircraft or task. The actual scope and limitations must be checked in the current authority record and matched to the proposed work. This guide does not state a universal scope rule or interpret a particular approval.",
      },
      {
        q: "Is CAMO the same as aircraft maintenance?",
        a:
          "This guide does not treat the terms as interchangeable. A proposal should identify which organization performs each task, who coordinates it and which approval or authority applies. Verify the specific responsibilities from current regulations and contracts rather than relying on a service label.",
      },
      {
        q: "What should a CAMO agreement identify?",
        a:
          "It should name the parties, aircraft, scope, records, reporting, escalation process, subcontractors, fees, exclusions and termination or handover arrangements. The required content depends on the jurisdiction and activity. Obtain advice from a qualified professional familiar with the applicable rules before signing.",
      },
      {
        q: "Can a foreign approval be assumed valid in India?",
        a:
          "No such conclusion should be made from the approval name alone. Check the applicable Indian requirements and the relevant authority's current recognition or acceptance position for the aircraft and task. This page does not verify a foreign approval or provide an Indian regulatory interpretation.",
      },
      {
        q: "Does FlyStar hold CAMO approval?",
        a:
          "This guide does not claim that FlyStar holds CAMO approval or performs continuing-airworthiness management. The company's verified published scope is ground training and examination preparation. Treat any separate CAMO service or approval claim as unconfirmed unless current official evidence is provided.",
      },
      {
        q: "Why is this CAMO page noindex?",
        a:
          "The current relevant CAMO rule and authority directory were not retrieved during this review. The page therefore stays out of search and sitemap discovery until its regulatory references can be verified for the intended jurisdiction. It deliberately avoids naming approval requirements or asserting a provider's status.",
      },
    ],
    sources: [DGCA_PORTAL],
    related: [
      { label: "Review aircraft maintenance work-order checks", to: "/services/mro" },
      { label: "Read aircraft parts traceability questions", to: "/services/components-spares" },
    ],
  },
  "/services/charter-services": {
    path: "/services/charter-services",
    title: "Aircraft Charter: Operator and Quote Due Diligence",
    intro:
      "A charter quotation may involve an operating company, broker or other contracting party. This guide helps a customer identify who will provide the flight and what the written offer covers. It does not claim that FlyStar operates, arranges or has access to charter aircraft.",
    layout: "transaction",
    publication: "noindex",
    publicationReason:
      "No current official Indian source for charter-operator verification was retrieved; keep noindex until a regulator reference is verified.",
    sections: [
      {
        id: "identify-parties",
        heading: "Identify the operator, broker and contracting party",
        kind: "table",
        lead:
          "A quote should make clear which entity is responsible for each part of the proposed trip.",
        table: {
          columns: ["Party", "What to establish", "Evidence to request"],
          rows: [
            [
              "Operating entity",
              "Who will actually conduct the flight",
              "Legal name and current authority evidence for the relevant jurisdiction",
            ],
            [
              "Contracting party",
              "Who accepts the booking and owes the customer performance",
              "Written contract, payment recipient and cancellation terms",
            ],
            [
              "Intermediary",
              "Whether it is an agent, broker or principal",
              "Written role, commission and any disclosed relationship",
            ],
            [
              "Customer",
              "Who is authorized to approve itinerary changes",
              "Named contact and documented approval process",
            ],
          ],
        },
      },
      {
        id: "quote-review",
        heading: "Compare quotes line by line",
        kind: "checklist",
        lead:
          "A headline price is difficult to compare unless inclusions, exclusions and change conditions are visible.",
        items: [
          "Confirm the route, dates, passenger count and any requested schedule flexibility.",
          "Ask which aircraft information is confirmed and what substitutions are permitted.",
          "Check taxes, handling, waiting, repositioning or other charges only as they are stated in the actual quote.",
          "Read cancellation, refund, delay and force-majeure terms before paying.",
          "Confirm who can approve a change and how the revised cost is documented.",
        ],
      },
      {
        id: "verify-permissions",
        heading: "Verify authority and operating statements",
        kind: "steps",
        lead:
          "A commercial quote does not itself prove that the named entity is authorized to perform the proposed operation.",
        steps: [
          {
            title: "Record the exact entity names",
            text:
              "Compare the operator, contract party, invoice issuer and payment recipient. Ask for an explanation if they differ.",
          },
          {
            title: "Identify the relevant regulator",
            text:
              "The authority and evidence depend on the aircraft, route and jurisdiction. Ask the relevant regulator how to verify the specific claim.",
          },
          {
            title: "Match evidence to the trip",
            text:
              "Confirm that any approval or permission presented is current and relevant to the service being quoted; do not infer coverage from a logo or generic certificate.",
          },
          {
            title: "Keep a written record",
            text:
              "Save the quote, contract, verified authority record and approved changes with the booking documents.",
          },
        ],
      },
      {
        id: "payment",
        heading: "Use payment protections appropriate to the transaction",
        kind: "prose",
        lead:
          "The payment process should follow the written contract and identify the party responsible for refunding funds.",
        paragraphs: [
          "Before paying, confirm the legal recipient, payment schedule, cancellation conditions and refund method. Do not send funds to a personal account or a new account supplied only through an informal message without independently verifying the change with the contracting party.",
          "This page does not set out Indian charter licensing or consumer law. Those rules can be specific to the route and operating model. Obtain current authority guidance and qualified legal advice where the operator's status, passenger rights or payment protections are uncertain.",
        ],
      },
    ],
    faqs: [
      {
        q: "How can I tell who will operate a charter flight?",
        a:
          "Ask the quote and contract to name the operating entity, contracting party and any intermediary separately. Confirm who is responsible for the flight and who receives payment. Verify any authority claim with the relevant regulator for the route and jurisdiction rather than relying on a broker's description.",
      },
      {
        q: "Is a charter broker the same as an aircraft operator?",
        a:
          "Do not assume they are the same. Ask the intermediary to state in writing whether it acts as agent, broker or contracting principal, and identify the entity that will actually conduct the flight. The agreement should explain responsibility, payment, changes and cancellation for each party.",
      },
      {
        q: "What should an aircraft charter quote include?",
        a:
          "The written quote should identify the contracting parties, proposed itinerary, confirmed aircraft details, inclusions, exclusions, taxes or other charges, payment timing, cancellation terms and change process. The exact items depend on the trip. Ask the provider to explain any unspecified cost before accepting or paying.",
      },
      {
        q: "How do I verify a charter operator's authorization in India?",
        a:
          "Identify the exact legal operating entity and ask DGCA or the relevant authority how to verify its current status for the proposed operation. This guide does not name a current operator list or interpret a particular approval. Confirm the scope directly rather than relying on a quotation or website claim.",
      },
      {
        q: "Can an aircraft substitution change the charter contract?",
        a:
          "It can affect what the customer receives, so read the contract's substitution and approval terms before booking. Ask who can authorize a change, what equivalent conditions apply and whether a price adjustment or cancellation right is available. The agreement, not a verbal assurance, should describe the process.",
      },
      {
        q: "Should a charter payment go to the broker or operator?",
        a:
          "Follow the written contract and verify the legal recipient, invoice issuer and refund responsibility. If the parties differ, ask why and document the explanation. Confirm any bank-detail change through a previously verified contact, and seek local legal advice if the contract does not identify who holds or returns the funds.",
      },
      {
        q: "Does FlyStar provide charter flights?",
        a:
          "This guide makes no claim that FlyStar operates, arranges, brokers or has access to charter aircraft. Charter-service availability and any operating permissions are unconfirmed. A customer should verify the actual operator and contracting party independently for each proposed trip.",
      },
      {
        q: "Why is the charter guide noindex?",
        a:
          "A current official Indian source for verifying charter-operator status was not retrieved for this review. The page avoids naming approval rules or providers and remains noindex until a relevant regulator reference can be verified. Do not treat this general checklist as confirmation of an operator's authorization.",
      },
    ],
    sources: [DGCA_PORTAL],
    related: [
      { label: "Review aircraft-management contract questions", to: "/services/aircraft-management" },
      { label: "Read aircraft purchase due diligence", to: "/services/aircraft-sourcing-sale" },
    ],
  },
  "/services/components-spares": {
    path: "/services/components-spares",
    title: "Aircraft Parts: Traceability and Purchase Checklist",
    intro:
      "Aircraft part identity, condition and documentation need to be reviewed for the intended aircraft and jurisdiction. This guide is a purchasing checklist, not a technical release decision. It does not claim that FlyStar stocks, supplies, certifies or exports components or spares.",
    layout: "technical",
    publication: "noindex",
    publicationReason:
      "No current India-specific primary source for part eligibility and release documentation was retrieved; technical details must be verified before indexing.",
    sections: [
      {
        id: "identify-part",
        heading: "Identify the exact item before comparing offers",
        kind: "checklist",
        lead:
          "An aircraft part should not be evaluated from a generic description or photograph alone.",
        items: [
          "Record the part number, serial number where applicable, manufacturer and the exact description used in the offer.",
          "Ask the seller to state the part's condition and explain any term used to describe its status.",
          "Confirm the intended aircraft, configuration and proposed use with the organization responsible for the installation decision.",
          "Request the available source, custody and maintenance or release records for independent review.",
          "Do not decide that a part is eligible for installation based only on the seller's statement or this guide.",
        ],
      },
      {
        id: "records-matrix",
        heading: "Match records to the item and its claimed condition",
        kind: "table",
        lead:
          "Ask the supplier for a consistent evidence trail and have an appropriately qualified person decide whether it is acceptable.",
        table: {
          columns: ["Record area", "Compare", "Who should resolve a gap"],
          rows: [
            [
              "Identity",
              "Part and serial identifiers across offer, label and records",
              "The intended aircraft's qualified maintenance organization",
            ],
            [
              "Source",
              "Seller, previous custody and supporting transaction documents",
              "Purchaser's legal or procurement adviser",
            ],
            [
              "Condition",
              "The stated condition and any inspection or storage history",
              "An appropriately qualified technical reviewer",
            ],
            [
              "Use and acceptance",
              "Whether the documentation matches the aircraft and jurisdiction",
              "The responsible approval holder or relevant authority",
            ],
          ],
        },
      },
      {
        id: "commercial-terms",
        heading: "Agree inspection, delivery and remedies",
        kind: "steps",
        lead:
          "Commercial terms should anticipate a documentation mismatch or an item that does not match the order.",
        steps: [
          {
            title: "Set a review period",
            text:
              "Agree when records and the item can be inspected, who pays for inspection and how a discrepancy is reported.",
          },
          {
            title: "Specify shipping and custody",
            text:
              "Identify packaging, delivery, insurance, customs responsibilities and the point at which risk transfers.",
          },
          {
            title: "Document acceptance",
            text:
              "State what evidence and condition must be present for acceptance, and who may make the technical decision.",
          },
          {
            title: "Define a remedy",
            text:
              "Write down return, replacement, refund or dispute terms for a wrong item or unacceptable documentation.",
          },
        ],
      },
      {
        id: "authority-scope",
        heading: "Use aviation authority material for the right jurisdiction",
        kind: "prose",
        lead:
          "Aircraft certification references are not interchangeable across countries and do not replace a part-specific acceptance decision.",
        paragraphs: [
          "The FAA describes its oversight of design, production, airworthiness certification and continued-airworthiness programs for U.S. civil aviation products. That page is an example of a regulator's role, not an Indian parts-approval rule and not proof that an individual component is eligible for installation.",
          "For a purchase, identify the authority and technical organization responsible for the intended aircraft. Ask them which current documents apply to the specific part and use. If a supplier cannot explain a record gap, pause the purchase and obtain independent technical advice.",
        ],
      },
    ],
    faqs: [
      {
        q: "What should I verify before buying an aircraft component?",
        a:
          "Confirm the part identity, seller, stated condition, records, intended aircraft and delivery terms. Have a qualified technical organization assess whether the documentation is acceptable for the intended use and jurisdiction. This guide does not decide airworthiness or installation eligibility for any component.",
      },
      {
        q: "Does a part label prove that a component is eligible for installation?",
        a:
          "A label alone does not establish that a component is suitable for a particular aircraft or operation. Compare identifiers and records, then have the organization responsible for the aircraft make the technical acceptance decision under the applicable rules. Do not rely only on a supplier's listing or description.",
      },
      {
        q: "Which records should accompany an aircraft part?",
        a:
          "The required records depend on the item, its history, intended use and governing jurisdiction. Ask the supplier for identity, source and condition records, then have an appropriately qualified reviewer identify any missing evidence. This page intentionally does not prescribe a universal document package.",
      },
      {
        q: "Can an FAA certification page determine an Indian part's eligibility?",
        a:
          "No. The FAA page describes U.S. aircraft-certification oversight and is included only as a jurisdiction-specific example. For an aircraft operating under another authority, identify the current local requirements and ask the responsible technical organization or regulator about the exact part and use.",
      },
      {
        q: "What does 'serviceable' mean in a parts listing?",
        a:
          "Do not rely on a condition term without the supporting records and a technical review. Ask the supplier to explain the term and provide evidence that matches the serial or part number. The organization responsible for the aircraft should determine whether the part and its documents are acceptable.",
      },
      {
        q: "What should a parts purchase contract cover?",
        a:
          "Specify the part identifiers, claimed condition, records to be supplied, inspection rights, delivery, insurance, customs responsibility, acceptance criteria and remedies for mismatch or incomplete documentation. Agree who makes the technical decision and who pays for return or replacement before sending funds.",
      },
      {
        q: "Does FlyStar supply aircraft parts or spares?",
        a:
          "This guide does not claim that FlyStar supplies, stocks, certifies or exports aircraft components or spares. The business's verified published scope is ground training and examination preparation. Treat a parts-supply claim as unconfirmed unless current evidence and written terms are provided.",
      },
      {
        q: "Why is this parts guide noindex?",
        a:
          "A current India-specific primary source for component eligibility and release documentation was not retrieved during this review. The page therefore avoids prescribing regulatory documents or making technical decisions and remains noindex until authoritative sources are checked for the intended aircraft and jurisdiction.",
      },
    ],
    sources: [FAA_CERT, DGCA_PORTAL],
    related: [
      { label: "Review aircraft maintenance work-order checks", to: "/services/mro" },
      { label: "Read aircraft purchase due diligence", to: "/services/aircraft-sourcing-sale" },
    ],
  },
  "/services/livery-painting": {
    path: "/services/livery-painting",
    title: "Aircraft Livery Planning: Scope and Handover Guide",
    intro:
      "An aircraft livery project combines a design brief, facility work, customer acceptance and aircraft records. This guide helps an owner define the project and ask who is responsible for technical decisions. It does not claim that FlyStar paints aircraft, operates a facility or holds an aviation approval.",
    layout: "technical",
    publication: "noindex",
    publicationReason:
      "No authoritative source specific to aircraft livery work and applicable Indian approval or maintenance requirements was retrieved.",
    sections: [
      {
        id: "project-brief",
        heading: "Create a project brief before selecting a facility",
        kind: "steps",
        lead:
          "A clear brief lets a customer compare proposals without assuming that every shop can perform every aircraft task.",
        steps: [
          {
            title: "Describe the aircraft and intended work",
            text:
              "Identify the aircraft, current finish, proposed design and the work requested. Have a qualified aircraft professional determine which technical details must be considered.",
          },
          {
            title: "Define the deliverable",
            text:
              "Specify drawings, color references, sample approval, surface preparation, application, inspection and final acceptance criteria as applicable to the project.",
          },
          {
            title: "Confirm facility and access",
            text:
              "Ask where work will take place, how the aircraft will be accessed and what safety, environmental and scheduling arrangements the facility will provide.",
          },
          {
            title: "Assign decision authority",
            text:
              "Name who approves design changes, technical decisions, additional work and release or record entries, and verify any authority-dependent task independently.",
          },
        ],
      },
      {
        id: "proposal-check",
        heading: "Compare a livery proposal",
        kind: "table",
        lead:
          "Compare the same scope and assumptions, not just the headline price or a gallery of completed aircraft.",
        table: {
          columns: ["Proposal item", "Question to ask", "Written record"],
          rows: [
            [
              "Work scope",
              "What is included, excluded or conditional?",
              "Detailed work order and change process",
            ],
            [
              "Materials and finish",
              "What specifications and approvals are relevant?",
              "Material data and agreed design references",
            ],
            [
              "Inspection and acceptance",
              "Who inspects the work and defines acceptance?",
              "Inspection points and sign-off responsibilities",
            ],
            [
              "Schedule and cost",
              "How are delay, extra work and storage handled?",
              "Milestones, itemized price and remedies",
            ],
          ],
        },
      },
      {
        id: "handover",
        heading: "Plan inspection and handover",
        kind: "checklist",
        lead:
          "Before work begins, decide what evidence the owner will receive and how open findings are closed.",
        items: [
          "Agree customer access and inspection windows in writing.",
          "Document samples, color references and approval of design revisions.",
          "Identify the person who can accept or reject completed work on the owner's behalf.",
          "Specify the completion records, warranties, photographs and material details to be delivered.",
          "Have the responsible aircraft technical authority determine any required regulatory or maintenance records.",
        ],
      },
      {
        id: "technical-authority",
        heading: "Keep design work separate from aircraft approval",
        kind: "prose",
        lead:
          "A design approval, a paint contract and an aircraft's regulatory status are different matters.",
        paragraphs: [
          "The FAA's aircraft-certification page describes the agency's U.S. role in design, production and airworthiness certification. It is not a livery specification and does not establish Indian requirements for a paint project. Identify the aircraft's jurisdiction and ask the responsible technical organization or authority which rules apply to the exact proposed work.",
          "A facility's past project photographs or a broad capability statement do not prove that it is authorized for every technical task. Verify the entity, facility, personnel and scope that apply to the work, and retain the written evidence with the contract.",
        ],
      },
    ],
    faqs: [
      {
        q: "What should an aircraft livery proposal include?",
        a:
          "Ask for the aircraft and work scope, design references, materials, facility, schedule, inspection and acceptance method, price, change control and handover records. The exact technical requirements depend on the aircraft and jurisdiction, so have a qualified aircraft professional identify applicable approvals and records.",
      },
      {
        q: "Does a paint facility automatically have authority to release an aircraft?",
        a:
          "Do not infer release authority from a facility's ability to perform paint work. Ask which entity performs each task and who is authorized for any inspection, maintenance or record entry that may apply. Verify the scope directly with the relevant authority and a qualified technical adviser.",
      },
      {
        q: "Can I use another aircraft's paint design as a specification?",
        a:
          "A photograph can be a visual reference but does not define the complete work scope, materials, tolerances or acceptance criteria for another aircraft. Document design and technical requirements separately, and ask the facility and responsible aircraft professionals to confirm what information is needed for the specific project.",
      },
      {
        q: "What should I inspect at handover?",
        a:
          "Use the written acceptance criteria agreed before work began. Record visible discrepancies, unresolved items, completion documents, warranty terms and any records required by the responsible aircraft organization. This guide does not provide technical inspection criteria; use a qualified person for the aircraft and work involved.",
      },
      {
        q: "Does FAA aircraft-certification information define Indian livery rules?",
        a:
          "No. The FAA page is specific to U.S. aircraft-certification oversight and is not a livery rule. For an aircraft in India or another jurisdiction, identify the responsible authority and obtain current guidance for the proposed modification or finish before authorizing work.",
      },
      {
        q: "Are completed aircraft photographs enough to verify a facility?",
        a:
          "Photographs may illustrate past work but do not verify the facility's current legal identity, technical scope, personnel, approvals, insurance or contract terms. Request current documentary evidence matched to the aircraft and job, and verify authority-dependent claims directly with the issuing body.",
      },
      {
        q: "Does FlyStar provide aircraft livery painting?",
        a:
          "This guide does not claim that FlyStar paints aircraft or operates a hangar, paint facility or maintenance organization. Such capabilities and any related approval remain unconfirmed. Verify a proposed provider's current scope, facility and authority directly before commissioning work.",
      },
      {
        q: "Why is this livery guide noindex?",
        a:
          "No current authoritative source specific to aircraft livery work and applicable Indian approval or maintenance requirements was retrieved during this review. The page remains noindex until those technical references can be verified. Its checklist does not determine whether a particular paint project needs an approval.",
      },
    ],
    sources: [FAA_CERT, DGCA_PORTAL],
    related: [
      { label: "Review aircraft maintenance work-order checks", to: "/services/mro" },
      { label: "Read aircraft parts traceability questions", to: "/services/components-spares" },
    ],
  },
  "/services/mro": {
    path: "/services/mro",
    title: "Aircraft MRO: Scope, Work-Order and Records Guide",
    intro:
      "Maintenance, repair and overhaul work must be evaluated against the aircraft, task, organization and applicable jurisdiction. This guide outlines questions for a customer commissioning work; it does not claim that FlyStar holds an MRO approval, operates a facility or can release aircraft to service.",
    layout: "technical",
    publication: "noindex",
    publicationReason:
      "A current India-specific primary source for maintenance-organization approval and scope was not retrieved; technical claims remain intentionally limited.",
    sections: [
      {
        id: "scope-check",
        heading: "Match the work order to the organization's scope",
        kind: "table",
        lead:
          "Verify the entity and capability for the exact task rather than accepting a broad maintenance label.",
        table: {
          columns: ["Work-order detail", "What to confirm", "Evidence"],
          rows: [
            [
              "Aircraft and task",
              "Aircraft identity, requested work and exclusions",
              "Customer work order and engineering description",
            ],
            [
              "Performing organization",
              "Legal entity, location and subcontractors",
              "Current authority record and contract entity",
            ],
            [
              "Approval scope",
              "Whether the documented scope covers this aircraft and task",
              "Certificate or authority listing verified directly",
            ],
            [
              "Release and records",
              "Who signs, closes findings and updates records",
              "Named signatories and agreed record package",
            ],
          ],
        },
      },
      {
        id: "work-order-process",
        heading: "Agree how findings and changes will be handled",
        kind: "steps",
        lead:
          "A work order should control changes from initial inspection through final customer acceptance.",
        steps: [
          {
            title: "Define the initial task",
            text:
              "Write down the requested inspection, repair or overhaul work, the aircraft identifiers and the documents the customer will provide.",
          },
          {
            title: "Set approval for additional work",
            text:
              "Agree how the organization reports findings, obtains customer authorization and records cost or schedule changes.",
          },
          {
            title: "Track parts and subcontractors",
            text:
              "Identify how parts, external work, inspection points and supporting evidence will be documented.",
          },
          {
            title: "Close and hand over",
            text:
              "Specify final records, unresolved items, warranties and the person responsible for any authority-required sign-off.",
          },
        ],
      },
      {
        id: "verify-approval",
        heading: "Verify approvals and technical claims independently",
        kind: "checklist",
        lead:
          "A document's existence is not enough; its issuing authority, current status and limitations must fit the job.",
        items: [
          "Record the organization name and approval identifier exactly as presented.",
          "Verify the approval through the authority's current official source.",
          "Compare its scope, limitations, aircraft and task to the proposed work.",
          "Identify outsourced tasks and verify the responsible subcontractor separately.",
          "Ask a qualified local adviser to interpret any unclear rule, limitation or release document.",
        ],
      },
      {
        id: "regulatory-context",
        heading: "Understand the limits of general certification references",
        kind: "prose",
        lead:
          "Regulator material from one country cannot establish the approval scope for a maintenance organization in another.",
        paragraphs: [
          "The FAA describes its U.S. aircraft-certification oversight, including design, production, airworthiness and continued-airworthiness programs. This is a U.S. source and does not identify which Indian maintenance organization may perform a particular task. The relevant authority and current rules must be verified for the aircraft's jurisdiction.",
          "Do not use a website description, facility photograph or broad list of services as proof of approval. Ask for the current authority record and technical scope, then have a qualified person compare it with the work order and aircraft records.",
        ],
      },
    ],
    faqs: [
      {
        q: "What does MRO mean in aviation?",
        a:
          "MRO is commonly expanded as maintenance, repair and overhaul. The label alone does not establish which work an organization performs or what approvals it holds. Ask for the exact task, aircraft, facility and authority scope, and verify the relevant evidence for the applicable jurisdiction.",
      },
      {
        q: "How do I verify an MRO approval?",
        a:
          "Identify the issuing authority and exact legal entity, then verify the current approval and its scope through the authority's official source. Match limitations and aircraft applicability to the proposed task. A certificate image or provider statement should not replace a current authority check.",
      },
      {
        q: "Does an MRO approval cover every type of maintenance?",
        a:
          "Do not assume a general approval covers every aircraft, task or facility. The current scope and limitations must be checked against the work being commissioned. This guide does not define a universal approval scheme or determine whether a specific organization may perform a particular task.",
      },
      {
        q: "What should an aircraft maintenance work order include?",
        a:
          "Identify the aircraft, requested work, exclusions, inspection and reporting process, approval for additional work, parts and subcontractors, cost changes, records and handover responsibilities. The exact work package depends on the aircraft and rules. Have a qualified technical professional define the task and required records.",
      },
      {
        q: "Who should approve additional repair work?",
        a:
          "The contract should name who may authorize scope, price and schedule changes, and how the customer is notified. Technical decisions and regulatory sign-offs may have separate requirements. Confirm responsibilities with the organization and relevant authority instead of assuming that a commercial contact can approve every task.",
      },
      {
        q: "Can an FAA approval be used as proof of Indian MRO approval?",
        a:
          "No. FAA information describes U.S. oversight and cannot by itself establish an Indian approval or permission. Verify the organization and exact scope with the authority governing the aircraft and work. This guide does not assess foreign approval recognition or any particular maintenance provider.",
      },
      {
        q: "Does FlyStar provide aircraft maintenance or MRO?",
        a:
          "This guide does not claim that FlyStar performs maintenance, operates an MRO facility or holds a maintenance approval. The company's confirmed scope is ground training and examination preparation. Any separate maintenance capability or approval claim remains unconfirmed without current documentary evidence.",
      },
      {
        q: "Why is this MRO guide noindex?",
        a:
          "A current India-specific primary source for maintenance-organization approval and scope was not retrieved for this review. The page therefore stays noindex and avoids prescribing a particular Indian approval. It should be reconsidered only after authoritative references are checked against the claims and intended audience.",
      },
    ],
    sources: [FAA_CERT, DGCA_PORTAL],
    related: [
      { label: "Understand CAMO scope questions", to: "/services/camo" },
      { label: "Read aircraft parts traceability questions", to: "/services/components-spares" },
    ],
  },
};

export const AVIATION_GUIDE_PATHS = Object.keys(AVIATION_GUIDES);

export function getAviationGuide(path: string): AviationGuide | undefined {
  return AVIATION_GUIDES[path];
}

export function isAviationGuidePath(path: string): boolean {
  return Object.prototype.hasOwnProperty.call(AVIATION_GUIDES, path);
}
