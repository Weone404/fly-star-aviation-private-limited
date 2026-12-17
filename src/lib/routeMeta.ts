import { getBlogPost } from "./blogData.js";
import { httpsImageUrl, resolvePath } from "./routes";
import { getGeoLocationMetadata } from "./geo/geoMetadata";

export interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
  ogTitle?: string;
  ogDescription?: string;
  ogUrl?: string;
  ogImage?: string;
  twitterImage?: string;
  ogType?: "website" | "article";
  robots?: string;
}

const BASE_URL = "https://www.flystar.co.in";

const routeMeta: Record<string, RouteMeta> = {
  "/": {
    title: "DGCA Ground Classes in Delhi | CPL & ATPL – Flystar",
    description: "DGCA CPL and ATPL ground classes in Dwarka, Delhi. Explore aviation subjects, exam preparation, RTR(A) training and career guidance at Flying Star Aviator.",
    canonical: `${BASE_URL}/`,
  },
  "/about": {
    title: "About Us | Flying Star Aviator Private Limited",
    description: "Learn about Flying Star Aviator, a DGCA CPL and ATPL ground-training institute located in Dwarka, New Delhi.",
    canonical: `${BASE_URL}/about`,
  },
  "/contact": {
    title: "Contact Us | Flying Star Aviator",
    description: "Get in touch with Flying Star Aviator. Visit us in Dwarka, Delhi or call +91 9953536199.",
    canonical: `${BASE_URL}/contact`,
  },
  "/services": {
    title: "Aviation Services | Flying Star Aviator",
    description: "Flying Star Aviator offers charter services, aircraft management, MRO, CAMO and more.",
    canonical: `${BASE_URL}/services`,
  },
  "/services/charter-services": {
    title: "Aircraft Charter Operator Checklist | FlyStar",
    description: "A customer guide to checking the operator, contracting party, quote, and terms for an aircraft charter. FlyStar does not claim to provide charter flights.",
    canonical: `${BASE_URL}/services/charter-services`,
    robots: "noindex,follow",
  },
  "/services/aircraft-management": {
    title: "Aircraft Management Due-Diligence Guide | FlyStar",
    description: "A guide to defining an aircraft-management mandate, responsibilities, evidence, and contract terms. No FlyStar aircraft-management service is claimed.",
    canonical: `${BASE_URL}/services/aircraft-management`,
    robots: "noindex,follow",
  },
  "/services/aircraft-sourcing-sale": {
    title: "Aircraft Purchase & Sale Due Diligence | FlyStar",
    description: "A due-diligence guide to aircraft purchase parties, records, inspections, and contract terms. FlyStar does not claim to broker or sell aircraft.",
    canonical: `${BASE_URL}/services/aircraft-sourcing-sale`,
    robots: "noindex,follow",
  },
  "/services/aviation-consultancy": {
    title: "Aviation Consultancy Due-Diligence Guide | FlyStar",
    description: "A client guide to defining aviation consultancy scope, checking expertise, and separating advice from regulator decisions.",
    canonical: `${BASE_URL}/services/aviation-consultancy`,
    ogType: "article",
  },
  "/services/mro": {
    title: "Aircraft MRO Work-Order and Scope Guide | FlyStar",
    description: "A customer checklist for aircraft maintenance work orders, approval scope, parts, records, and handover. No FlyStar MRO approval is claimed.",
    canonical: `${BASE_URL}/services/mro`,
    robots: "noindex,follow",
  },
  "/services/livery-painting": {
    title: "Aircraft Livery Planning and Handover Guide | FlyStar",
    description: "A project guide to aircraft livery scope, facility questions, inspection, and handover. No FlyStar paint facility or approval is claimed.",
    canonical: `${BASE_URL}/services/livery-painting`,
    robots: "noindex,follow",
  },
  "/services/camo": {
    title: "CAMO Approval Scope Verification Guide | FlyStar",
    description: "A checklist for verifying the relevant authority, organization, approval scope, and responsibilities in a CAMO engagement.",
    canonical: `${BASE_URL}/services/camo`,
    robots: "noindex,follow",
  },
  "/services/components-spares": {
    title: "Aircraft Parts Traceability and Purchase Guide | FlyStar",
    description: "A buyer's guide to aircraft part identity, records, condition, supplier terms, and independent technical review. No FlyStar parts supply is claimed.",
    canonical: `${BASE_URL}/services/components-spares`,
    robots: "noindex,follow",
  },
  "/courses/cpl": {
    title: "CPL Ground Classes in Delhi | DGCA CPL | Flying Star Aviator",
    description:
      "DGCA CPL theory preparation at Flying Star Aviator, Dwarka, Delhi. Explore subjects, eligibility and fees, and how FTO flight training differs.",
    canonical: `${BASE_URL}/courses/cpl`,
    ogTitle: "CPL Ground Classes in Delhi | DGCA CPL | Flying Star Aviator",
    ogDescription:
      "DGCA CPL theory preparation at Flying Star Aviator, Dwarka, Delhi. Explore subjects, eligibility and fees, and how FTO flight training differs.",
    ogImage: "https://www.flystar.co.in/cpl-slider/slider1.webp",
    twitterImage: "https://www.flystar.co.in/cpl-slider/slider1.webp",
  },
  "/courses/atpl": {
    title: "ATPL Ground Classes in India | Flying Star Aviator",
    description: "ATPL ground classes and DGCA exam preparation at Flying Star Aviator in Dwarka, Delhi. See subjects and how ground school differs from flight training.",
    canonical: `${BASE_URL}/courses/atpl`,
  },
  "/courses/Air-india-pilot-interview": {
    title: "Air India Pilot Interview Prep Guide | FlyStar",
    description: "Independent guidance for checking Air India pilot vacancy criteria, preparing from your own record, and avoiding unsupported selection claims.",
    canonical: `${BASE_URL}/courses/Air-india-pilot-interview`,
    ogType: "article",
  },
  "/courses/Indigo-pilot-interview": {
    title: "IndiGo Pilot Interview Prep Guide | FlyStar",
    description: "A cautious candidate guide that omits current IndiGo criteria because the official careers source could not be verified in this review.",
    canonical: `${BASE_URL}/courses/Indigo-pilot-interview`,
    robots: "noindex,follow",
  },
  "/courses/airline-preparation": {
    title: "Airline Pilot Interview Preparation Guide | FlyStar",
    description: "Separate airline recruitment from pilot licensing and evaluate interview preparation using current employer notices, not selection guarantees.",
    canonical: `${BASE_URL}/courses/airline-preparation`,
    ogType: "article",
  },
  "/dgca": {
    title: "DGCA Computer Number Guide for Pilot Aspirants",
    description: "How to apply for a DGCA Computer Number, including registration steps, document preparation and Flight Crew exam access.",
    canonical: `${BASE_URL}/dgca`,
  },
  "/dgca/full-form": {
    title: "DGCA Full Form: Role & Functions | Flying Star Aviator",
    description: "Understand the full form of DGCA, its roles in aviation safety, licences, and aircraft operations.",
    canonical: `${BASE_URL}/dgca/full-form`,
  },
  "/dgca/medical": {
    title: "DGCA Class 1 & 2 Medical Guide | Flying Star Aviator",
    description: "Complete guide to DGCA medical requirements for pilot licenses, Class 1 and Class 2 certification.",
    canonical: `${BASE_URL}/dgca/medical`,
  },
  "/dgca/ground-classes": {
    title: "DGCA Ground Classes in Delhi | CPL & ATPL",
    description: "CPL and ATPL ground classes in Dwarka, Delhi, with DGCA exam preparation. Review subjects and the difference from FTO flight training.",
    canonical: `${BASE_URL}/dgca/ground-classes`,
  },
  "/pilot-training": {
    title: "Aviation Courses After 12th & Pilot Training | Flystar",
    description: "Explore CPL and PPL pathways, eligibility criteria, aviation theory subjects and country comparisons for pilot training after Class 12.",
    canonical: `${BASE_URL}/pilot-training`,
  },
  "/pilot-training/calculators": {
    title: "Pilot Training Cost & EMI Calculators | Flystar",
    description:
      "Estimate a pilot-training budget and loan EMI using your own inputs. No provider fees, lender rates or DGCA charges are assumed.",
    canonical: `${BASE_URL}/pilot-training/calculators`,
  },
  "/pilot-training/india": {
    title: "Pilot Training in India: DGCA Pathway",
    description: "Understand the pilot course and DGCA licensing pathway in India, including ground-school preparation and separate flight training at an FTO.",
    canonical: `${BASE_URL}/pilot-training/india`,
  },
  "/pilot-training/usa": {
    title: "Pilot Training USA | FAA-approved Commercial Pilot Training",
    description: "FAA-approved pilot training programs in the USA for aspiring commercial pilots.",
    canonical: `${BASE_URL}/pilot-training/usa`,
  },
  "/pilot-training/australia": {
    title: "Pilot Training in Australia | Flying Star Aviator",
    description: "CASA-approved pilot training in Australia with integrated flight and ground training.",
    canonical: `${BASE_URL}/pilot-training/australia`,
  },
  "/pilot-training/new-zealand": {
    title: "Pilot Training in New Zealand | Flying Star Aviator",
    description: "Pilot training options in New Zealand for Indian students seeking an international aviation career.",
    canonical: `${BASE_URL}/pilot-training/new-zealand`,
  },
  "/pilot-training/south-africa": {
    title: "Pilot Training in South Africa | Flying Star Aviator",
    description: "A guide to pilot training in South Africa for Indian candidates, including the training route, example flight schools and DGCA conversion considerations.",
    canonical: `${BASE_URL}/pilot-training/south-africa`,
  },
  "/become-a-pilot/become-pilot": {
    title: "How to Become a Pilot in India | Flying Star Aviator",
    description: "Step-by-step guide to becoming a commercial pilot in India after 12th. Eligibility, fees & process.",
    canonical: `${BASE_URL}/become-a-pilot/become-pilot`,
  },
  "/blogs/how-to-become-a-pilot-after-12th-in-india": {
    title: "How to Become a Pilot After 12th in India | Flystar",
    description:
      "Understand the DGCA pilot-training pathway after Class 12, including eligibility, exams, medicals, flying training, costs to verify and career options.",
    canonical: `${BASE_URL}/blogs/how-to-become-a-pilot-after-12th-in-india`,
    ogTitle: "How to Become a Pilot After 12th in India",
    ogDescription:
      "A practical guide to the DGCA licensing pathway after Class 12, with eligibility checks, training stages, costs to verify and career options.",
    ogImage: "/assets/hero-aircraft-1600w.jpg",
    twitterImage: "/assets/hero-aircraft-1600w.jpg",
    ogType: "article",
    robots: "index,follow",
  },
  "/locations": {
    title: "Our Locations | Flying Star Aviator",
    description: "Flying Star Aviator's ground-training centre is in Dwarka, New Delhi. The page explains ground classes and the separate FTO flying-training stage.",
    canonical: `${BASE_URL}/locations`,
  },
  "/pilot-training/ppl": {
    title: "PPL Training in India: Eligibility, Exams & Validity",
    description: "Review DGCA PPL eligibility, theory subjects, pass marks and exam validity for pilot candidates in India.",
    canonical: `${BASE_URL}/pilot-training/ppl`,
  },
  "/pilot-training/cpl": {
    title: "CPL Flight Training in India: The Flying Half of the Licence",
    description: "The DGCA CPL pathway separates theory exams from flight training. See how the two stages fit together and where current requirements apply.",
    canonical: `${BASE_URL}/pilot-training/cpl`,
  },
  "/pilot-training/guide-to-conversion": {
    title: "Convert a Foreign Pilot Licence to a DGCA Licence",
    description: "DGCA foreign-licence conversion involves current experience, written exams and a skill test with a DGCA examiner.",
    canonical: `${BASE_URL}/pilot-training/guide-to-conversion`,
  },
  "/pilot-training/maldives": {
    title: "Pilot Training in the Maldives: What to Check First",
    description: "Check Maldives CAA-approved flight training organisations and the DGCA licence-conversion process for India.",
    canonical: `${BASE_URL}/pilot-training/maldives`,
  },
  "/pilot-training/sri-lanka": {
    title: "Pilot Training in Sri Lanka: CAASL Requirements Explained",
    description: "Review CAASL training requirements, English proficiency and converting a Sri Lankan licence to a DGCA licence.",
    canonical: `${BASE_URL}/pilot-training/sri-lanka`,
  },
  "/locations/india": {
    title: "Pilot Training in India: The Two Phases Explained",
    description: "CPL and ATPL ground classes at FlyStar's Dwarka centre, online classes outside Delhi, and guidance for exploring flying-school opportunities.",
    canonical: `${BASE_URL}/locations/india`,
  },
  "/locations/delhi": {
    title: "Pilot Training in Delhi | Flying Star Aviator",
    description: "CPL and ATPL classroom training at FlyStar's Dwarka centre, plus online classes, counselling, school guidance and simulator training.",
    canonical: `${BASE_URL}/locations/delhi`,
  },
  "/locations/mumbai": {
    title: "Pilot Training for Mumbai Candidates | Flying Star",
    description: "Mumbai students can enrol with FlyStar for ground classes, online classes, counselling, school guidance and simulator training. No Mumbai centre.",
    canonical: `${BASE_URL}/locations/mumbai`,
  },
  "/locations/bangalore": {
    title: "Pilot Training in Bangalore | Flying Star Aviator",
    description: "No Bangalore centre. CPL and ATPL ground classes are held in Dwarka; online classes are available outside Delhi. Confirm current schedules with FlyStar.",
    canonical: `${BASE_URL}/locations/bangalore`,
  },
  "/locations/hyderabad": {
    title: "Pilot Training for Hyderabad Candidates | FlyStar",
    description: "Hyderabad students can enrol with FlyStar for ground classes, online classes, counselling, school guidance and simulator training. No local centre.",
    canonical: `${BASE_URL}/locations/hyderabad`,
  },
  "/locations/usa": {
    title: "DGCA Licence Conversion for Indian Pilots Trained in the USA",
    description: "FlyStar's ground classes are based in Dwarka. Online classes are available outside Delhi; verify current foreign-licence conversion requirements with DGCA.",
    canonical: `${BASE_URL}/locations/usa`,
  },
  "/sitemap": {
    title: "Sitemap | Flying Star Aviator",
    description: "Flying Star Aviator sitemap and navigation guide for pilot training, services, and aviation resources.",
    canonical: `${BASE_URL}/sitemap`,
  },
  "/blogs": {
    title: "DGCA & Pilot Training Guides | Flying Star Aviator",
    description:
      "Guides to DGCA exams, CPL and ATPL eligibility, ground classes and flying schools in India - every figure checked against the regulator's own documents.",
    canonical: `${BASE_URL}/blogs`,
    ogImage: "/assets/hero-aircraft-1600w.jpg",
    twitterImage: "/assets/hero-aircraft-1600w.jpg",
  },
  // Topic hubs. Each is a real page with its own copy and an ordered reading
  // list; membership comes from the post `category`, so the hub and the posts
  // cannot drift. Present here means prerendered and advertised — routeMeta is
  // the gate that scripts/prerender.js and generate-sitemap.mjs both read.
  "/blog/topic/dgca-exams": {
    title: "DGCA Exams: Subjects & Fees | Flying Star Aviator",
    description:
      "Everything the DGCA theory examinations involve - subjects by licence, the fee, how long a pass stays valid, and the claims that are wrong.",
    canonical: `${BASE_URL}/blog/topic/dgca-exams`,
    ogImage: "/assets/hero-aircraft-1600w.jpg",
    twitterImage: "/assets/hero-aircraft-1600w.jpg",
  },
  "/blog/topic/licences-and-eligibility": {
    title: "Pilot Licence Eligibility in India | Flying Star Aviator",
    description:
      "What DGCA requires before you can appear for CPL and ATPL theory papers, and what converting a foreign licence actually involves.",
    canonical: `${BASE_URL}/blog/topic/licences-and-eligibility`,
    ogImage: "/assets/hero-aircraft-1600w.jpg",
    twitterImage: "/assets/hero-aircraft-1600w.jpg",
  },
  "/blog/topic/choosing-training": {
    title: "Choosing a Flying School in India | Flying Star Aviator",
    description:
      "How to judge DGCA ground classes and a flying training organisation before you pay - what to verify, what to ask, and what ends the conversation.",
    canonical: `${BASE_URL}/blog/topic/choosing-training`,
    ogImage: "/assets/hero-aircraft-1600w.jpg",
    twitterImage: "/assets/hero-aircraft-1600w.jpg",
  },
  "/admin/login": {
    title: "Admin Login — Flying Star Aviator",
    description: "Sign in to the Flying Star Aviator admin console.",
    canonical: `${BASE_URL}/admin/login`,
  },
  "/courses/cabin-crew": {
    title: "Cabin Crew Careers Candidate Guide | FlyStar",
    description: "Check current cabin-crew vacancies, separate employer criteria from course claims, and verify recruitment messages before sharing documents.",
    canonical: `${BASE_URL}/courses/cabin-crew`,
    ogType: "article",
  },
  "/courses/ground-staff": {
    title: "Airport Ground-Staff Careers Guide | FlyStar",
    description: "Identify airport ground-service roles, check employer notices, and assess training or recruitment claims before applying.",
    canonical: `${BASE_URL}/courses/ground-staff`,
    ogType: "article",
  },
  "/become-a-pilot/commercial-pilot-licence": {
    title: "Commercial Pilot Licence in India | Flying Star Aviator",
    description: "Understand the DGCA CPL pathway in India, including ground classes, separate aircraft training and where to verify current requirements.",
    canonical: `${BASE_URL}/become-a-pilot/commercial-pilot-licence`,
  },
  "/become-a-pilot/airline-transport-pilot-licence": {
    title: "ATPL Requirements in India | Flying Star Aviator",
    description: "Understand DGCA ATPL eligibility, theory papers, medical requirements and how the licence differs from a CPL. Verify current requirements with DGCA.",
    canonical: `${BASE_URL}/become-a-pilot/airline-transport-pilot-licence`,
  },
  "/dgca/computer-number": {
    title: "DGCA Computer Number: Eligibility, Documents, Steps",
    description: "DGCA Computer Number explained: 10+2 with Physics and Maths, no age limit, lifetime validity, one per candidate, and the hard copy you must post to CEO.",
    canonical: `${BASE_URL}/dgca/computer-number`,
  },
  "/editorial-policy": {
    title: "Editorial Policy | Flying Star Aviator",
    description: "How our DGCA guides are researched and verified: primary sources first, unverified figures never stated as fact, quarterly re-checks, corrections welcomed.",
    canonical: `${BASE_URL}/editorial-policy`,
  },
  "/admin/blog": {
    title: "Blog Manager — Flying Star Aviator Admin",
    description: "Admin console for managing blogs.",
    canonical: `${BASE_URL}/admin/blog`,
  },
  "/faq": {
    title: "DGCA & Pilot Training FAQ | Flying Star Aviator",
    description: "Sourced answers on DGCA eligibility, exam subjects, pass marks, fees, the computer number and licence conversion, each linked to the rule behind it.",
    canonical: `${BASE_URL}/faq`,
  },
  "/glossary": {
    title: "Indian Pilot Training Glossary | Flying Star Aviator",
    description: "Plain-English definitions of CPL, ATPL, PPL, RTR(A), duty time, OLODE and other Indian pilot-training terms; verify current rules with DGCA.",
    canonical: `${BASE_URL}/glossary`,
  },
  "/pilot-salary-in-india": {
    title: "Pilot Salary in India 2026: Pay Guide | Flystar",
    description:
      "Pilot salary in India: compare written pay terms and assess current sources without relying on unverified salary ranges.",
    canonical: `${BASE_URL}/pilot-salary-in-india`,
    ogTitle: "Pilot Salary in India 2026: Pay Guide | Flystar",
    ogDescription:
      "A guide to checking pilot salary offers in India, comparing contract terms and assessing current sources without unverified pay ranges.",
    ogImage: "/assets/hero-aircraft-1600w.jpg",
    ogType: "article",
  },
  "/cadet-pilot-programme": {
    title: "Cadet Pilot Programmes in India | Flying Star Aviator",
    description: "Compare cadet pilot programmes, including Air India fee terms to verify in writing, airline-published criteria and the self-sponsored CPL route.",
    canonical: `${BASE_URL}/cadet-pilot-programme`,
  },
  "/dgca/exam-calendar": {
    title: "DGCA Exam Dates 2026: Full Programme of Examinations",
    description: "Every 2026 DGCA examination session transcribed from the regulator's own programme: four Regular sessions, eight Online On-Demand sessions, twelve FIR and AFIR sessions. Dates are DGCA-tentative.",
    canonical: `${BASE_URL}/dgca/exam-calendar`,
  },
  "/dgca/fto-ranking": {
    title: "DGCA FTO Ranking: How Flying Schools Are Scored and Graded",
    description: "Compare DGCA FTO grades, IGRUA's published course fee and written school quotes. The ranking is not a top-10 pilot-training fee list.",
    canonical: `${BASE_URL}/dgca/fto-ranking`,
  },
  "/apply": {
    title: "Apply to Flying Star Aviator | DGCA Ground Classes, Dwarka",
    description: "Send an enquiry to the academics team. What happens after you send it, what to have ready, and why this is not a DGCA application.",
    canonical: `${BASE_URL}/apply`,
  },
  "/courses/cpl/fees": {
    title: "Pilot Course Fees in India: CPL Cost Components",
    description: "Compare pilot training fees in India by cost component: DGCA charges, ground classes and FTO quotes. Request current, itemised terms from providers.",
    canonical: `${BASE_URL}/courses/cpl/fees`,
  },
  "/atpl/brochure": {
    title: "ATPL Ground Classes Brochure | Flying Star Aviator",
    description: "ATPL privileges, how the licence differs from a CPL, and what ground school covers versus flight training.",
    canonical: `${BASE_URL}/atpl/brochure`,
  },
  "/rtr": {
    title: "RTR Full Form: Radio Telephony Restricted | Guide",
    description: "Essential RTR(A) exam guidance for pilot candidates and aviation students.",
    canonical: `${BASE_URL}/rtr`,
  },
};

function normalizePath(pathname: string) {
  if (pathname !== "/" && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

function getBlogMeta(pathname: string): RouteMeta | null {
  const normalized = normalizePath(pathname);
  const blogMatch = normalized.match(/^\/(?:blogs|blog)\/([^/]+)$/);
  if (!blogMatch) return null;

  const blog = getBlogPost(blogMatch[1]);
  if (!blog) return null;

  // A post with a slug canonicalises to /blog/<slug> even when reached via the
  // legacy /blogs/<id> URL, so the two forms never compete in search.
  const canonicalPath = blog.slug ? `/blog/${blog.slug}` : normalized;
  const canonical = `${BASE_URL}${canonicalPath}`;
  const ogImage = httpsImageUrl(blog.featuredImage || blog.coverImage);

  return {
    title: blog.metaTitle || blog.seoTitle || `${blog.title} | Flying Star Aviator Blog`,
    description: blog.metaDescription || blog.excerpt || "Expert pilot training guidance, DGCA updates, and aviation career advice from Flying Star Aviator.",
    canonical,
    ogTitle: blog.metaTitle || blog.seoTitle || blog.title,
    ogDescription: blog.metaDescription || blog.excerpt || "Expert pilot training guidance, DGCA updates, and aviation career advice from Flying Star Aviator.",
    ogUrl: canonical,
    ogImage,
    twitterImage: ogImage,
    ogType: "article",
  };
}

const normalizedRouteMeta: Record<string, RouteMeta> = Object.fromEntries(
  Object.entries(routeMeta).map(([key, value]) => [normalizePath(key), value])
);

export function getRouteMeta(pathname: string): RouteMeta {
  const normalized = normalizePath(pathname);
  const resolvedPath = resolvePath(normalized);

  const geoMeta = getGeoLocationMetadata(resolvedPath);
  if (geoMeta) {
    return {
      ...geoMeta,
      ogUrl: geoMeta.canonical,
      ogTitle: geoMeta.title,
      ogDescription: geoMeta.description,
    };
  }

  const blogMeta = getBlogMeta(resolvedPath);
  if (blogMeta) {
    return blogMeta;
  }

  const routeMetaEntry = normalizedRouteMeta[resolvedPath] || normalizedRouteMeta[normalized];
  if (routeMetaEntry) {
    return {
      ...routeMetaEntry,
      canonical: `${BASE_URL}${resolvedPath === "/" ? "/" : resolvedPath}`,
      ogUrl: `${BASE_URL}${resolvedPath === "/" ? "/" : resolvedPath}`,
    };
  }

  return {
    title: "Flying Star Aviator | CPL & ATPL Ground Training in India",
    description: "Flying Star Aviator Private Limited provides CPL and ATPL ground training, DGCA theory preparation and pilot-training pathway guidance in Dwarka, New Delhi.",
    canonical: `${BASE_URL}${resolvedPath === "/" ? "/" : resolvedPath}`,
    ogUrl: `${BASE_URL}${resolvedPath === "/" ? "/" : resolvedPath}`,
  };
}
