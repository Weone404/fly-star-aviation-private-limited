/**
 * Per-page JSON-LD builder. Emits page-appropriate structured data
 * (BreadcrumbList + a page-type node) that references the site-wide
 * Organization/WebSite defined statically in index.html.
 *
 * Injected by useSchema on every route so each prerendered page carries
 * correct schema instead of the old homepage graph.
 */
import { SITE_ORIGIN, canonicalUrl, httpsImageUrl } from "./routes";
import { getRouteMeta } from "./routeMeta";
import { getBlogPost, getWordCount, getReadingMinutes } from "./blogData.js";
import { PILOT_TRAINING_TOPICS } from "./pilotTrainingTopics";
import { FAQ_HUB_QUESTIONS } from "./faqHub";
import { GLOSSARY } from "./glossary";
import { imagesFor } from "./blogImages.js";
import { postsInTopic, topicBySlug, type Topic } from "./blogTopics";
import { PILOT_SALARY_FAQS } from "./pilotSalaryFaqs";
import {
  PILOT_AFTER_12TH_FAQS,
  PILOT_AFTER_12TH_LAST_MODIFIED,
  PILOT_AFTER_12TH_PUBLISHED,
  PILOT_AFTER_12TH_PATH,
} from "./pilotAfter12thContent";
import {
  AVIATION_GUIDES,
  GUIDE_AUTHOR,
  GUIDE_AUTHOR_URL,
  GUIDE_PUBLISHED_ON,
  getAviationGuide,
  isAviationGuidePath,
} from "./aviationGuides";
import { resolveGeoLocationPath } from "./geo/geoRoutes";
import { buildGeoLocationGraph } from "./geo/geoSchema";

const ORG_ID = `${SITE_ORIGIN}/#organization`;

// Human-readable labels for breadcrumb segments (acronyms, ampersands, etc.).
const LABELS: Record<string, string> = {
  courses: "Courses",
  faq: "FAQ",
  glossary: "Glossary",
  "editorial-policy": "Editorial Policy",
  cpl: "CPL Training",
  atpl: "ATPL Training",
  "cabin-crew": "Cabin Crew",
  "ground-staff": "Ground Staff",
  "airline-preparation": "Airline Preparation",
  "Air-india-pilot-interview": "Air India Pilot Interview",
  "Indigo-pilot-interview": "IndiGo Pilot Interview",
  services: "Services",
  "aircraft-management": "Aircraft Management",
  "aircraft-sourcing-sale": "Aircraft Sourcing & Sale",
  "aviation-consultancy": "Aviation Consultancy",
  mro: "MRO",
  "charter-services": "Charter Services",
  "livery-painting": "Livery Painting",
  camo: "CAMO",
  "components-spares": "Components & Spares",
  dgca: "DGCA",
  medical: "Medical Requirements",
  "ground-classes": "Ground Classes",
  "computer-number": "Computer Number",
  "board-verification": "Board Verification",
  "full-form": "Full Form",
  "pilot-training": "Pilot Training",
  india: "India",
  usa: "USA",
  australia: "Australia",
  "new-zealand": "New Zealand",
  "south-africa": "South Africa",
  maldives: "Maldives",
  "sri-lanka": "Sri Lanka",
  "guide-to-conversion": "Licence Conversion Guide",
  ppl: "PPL Training",
  "become-a-pilot": "Become a Pilot",
  "become-pilot": "How to Become a Pilot",
  "commercial-pilot-licence": "Commercial Pilot Licence",
  "airline-transport-pilot-licence": "Airline Transport Pilot Licence",
  locations: "Locations",
  delhi: "Delhi",
  mumbai: "Mumbai",
  bangalore: "Bangalore",
  hyderabad: "Hyderabad",
  about: "About",
  contact: "Contact",
  rtr: "RTR(A) Training",
  blogs: "Blogs",
  blog: "Blogs",
};

function labelFor(slug: string): string {
  return LABELS[slug] || slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Page name from the meta map (title before the " | " brand suffix). */
function nameFor(path: string, fallback: string): string {
  const title = getRouteMeta(path).title;
  return title ? title.split("|")[0].trim() : fallback;
}

function descFor(path: string, fallback: string): string {
  return getRouteMeta(path).description || fallback;
}

interface JsonLdNode {
  [key: string]: unknown;
}

function breadcrumb(path: string): JsonLdNode {
  if (isAviationGuidePath(path)) {
    const url = canonicalUrl(path);
    return {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Aviation information guides", item: `${SITE_ORIGIN}/sitemap` },
        { "@type": "ListItem", position: 3, name: getAviationGuide(path)?.title || nameFor(path, "Aviation guide"), item: url },
      ],
    };
  }

  const items: JsonLdNode[] = [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
  ];

  // A topic hub sits under the blog, not under two path segments that are not
  // pages. Walking the URL would advertise /blog and /blog/topic, neither of
  // which resolves.
  const topic = topicFor(path);
  if (topic) {
    items.push({ "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_ORIGIN}/blogs` });
    items.push({ "@type": "ListItem", position: 3, name: topic.name, item: canonicalUrl(path) });
    return { "@type": "BreadcrumbList", "@id": `${canonicalUrl(path)}#breadcrumb`, itemListElement: items };
  }
  const post = blogPostFor(path);
  const pagePath = post ? blogPath(path, post) : path;
  const segments = pagePath.split("/").filter(Boolean);
  let acc = "";
  segments.forEach((seg, i) => {
    acc += `/${seg}`;
    if (acc === "/courses" && i < segments.length - 1) return;
    const isBlogRoot = post && i === 0;
    const isBlogLeaf = post && i === segments.length - 1;
    items.push({
      "@type": "ListItem",
      position: items.length + 1,
      name: isBlogLeaf ? post.title : labelFor(seg),
      item: isBlogRoot ? `${SITE_ORIGIN}/blogs` : `${SITE_ORIGIN}${acc}`,
    });
  });
  return {
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl(pagePath)}#breadcrumb`,
    itemListElement: items,
  };
}

function courseNode(path: string): JsonLdNode {
  const url = canonicalUrl(path);

  return {
    "@type": "Course",
    "@id": `${url}#course`,
    name: nameFor(path, "Aviation Course"),
    description: descFor(path, "DGCA-focused aviation training course by Flying Star Aviator."),
    url,
    provider: { "@id": ORG_ID },
    educationalLevel: "Professional",
    inLanguage: "en-IN",
  };
}

function serviceNode(path: string): JsonLdNode {
  const url = canonicalUrl(path);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: nameFor(path, "Aviation Service"),
    description: descFor(path, "Professional aviation service by Flying Star Aviator."),
    url,
    provider: { "@id": ORG_ID },
    serviceType: "Aviation Service",
    areaServed: { "@type": "Country", name: "India" },
  };
}

function webPageNode(path: string): JsonLdNode {
  const post = blogPostFor(path);
  const url = canonicalUrl(post ? blogPath(path, post) : path);
  let type: string | string[] = "WebPage";
  if (path === "/about") type = ["AboutPage", "WebPage"];
  else if (path === "/contact") type = ["ContactPage", "WebPage"];
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: post ? post.title : nameFor(path, "Flying Star Aviator"),
    description: post
      ? post.metaDescription || post.excerpt || ""
      : descFor(path, "Flying Star Aviator — DGCA pilot training in Delhi."),
    isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
    inLanguage: "en-IN",
    ...(post ? { breadcrumb: { "@id": `${url}#breadcrumb` }, primaryImageOfPage: httpsImageUrl(post.featuredImage || post.coverImage) } : {}),
  };
}

function aviationGuideArticleNode(path: string): JsonLdNode | null {
  const guide = getAviationGuide(path);
  if (!guide) return null;
  const url = canonicalUrl(path);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: guide.title,
    description: descFor(path, ""),
    author: { "@type": "Organization", name: GUIDE_AUTHOR, url: GUIDE_AUTHOR_URL },
    publisher: { "@id": ORG_ID },
    datePublished: GUIDE_PUBLISHED_ON,
    dateModified: GUIDE_PUBLISHED_ON,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    citation: guide.sources.map((source) => source.url),
    inLanguage: "en-IN",
  };
}

function pilotSalaryArticleNode(path: string): JsonLdNode {
  const url = canonicalUrl(path);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: "Pilot Salary in India 2026: How to Evaluate Current Pay",
    description: descFor(path, ""),
    image: httpsImageUrl("/assets/hero-aircraft-1600w.jpg"),
    author: {
      "@type": "Organization",
      name: "Flying Star Aviator Academics Team",
      url: `${SITE_ORIGIN}/editorial-policy`,
    },
    publisher: { "@id": ORG_ID },
    datePublished: "2026-11-27",
    dateModified: "2026-12-09",
    mainEntityOfPage: { "@id": `${url}#webpage` },
    inLanguage: "en-IN",
  };
}

function pilotAfter12thArticleNode(path: string): JsonLdNode {
  const url = canonicalUrl(path);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: "How to Become a Pilot After 12th in India",
    description: descFor(path, ""),
    url,
    image: httpsImageUrl("/assets/hero-aircraft-1600w.jpg"),
    articleSection: "Pilot career guide",
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    author: {
      "@type": "Organization",
      name: "Flying Star Aviator Academics Team",
      url: `${SITE_ORIGIN}/editorial-policy`,
      description: "DGCA CPL & ATPL ground instruction, Dwarka, New Delhi",
    },
    publisher: { "@id": ORG_ID },
    datePublished: PILOT_AFTER_12TH_PUBLISHED,
    dateModified: PILOT_AFTER_12TH_LAST_MODIFIED,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${url}#webpage` },
  };
}

/** The blog post behind a /blog/<slug> or /blogs/<id> path, if any. */
function blogPostFor(path: string) {
  const match = path.match(/^\/(?:blogs|blog)\/([^/]+)$/);
  if (!match) return null;
  const post = getBlogPost(match[1]) as Record<string, unknown> | null;
  if (!post || !hasBlogPostContent(post)) return null;
  return post;
}

function hasBlogPostContent(post: Record<string, unknown>): post is Record<string, unknown> & BlogPost {
  return typeof post.title === "string" && typeof post.content === "string" && post.content.length > 0;
}

interface BlogPost {
  title: string;
  slug?: string;
  seoTitle?: string;
  metaTitle?: string;
  metaDescription?: string;
  excerpt?: string;
  intro?: string;
  content?: string;
  category?: string;
  tags?: string[];
  keywords?: string[];
  author?: string;
  authorRole?: string;
  authorCredentials?: string;
  coverImage?: string;
  featuredImage?: string;
  createdAt?: string;
  publishedAt?: string;
  updatedAt?: string;
  dateModified?: string;
  // Two shapes are accepted: {q,a} (as written by this repo) and
  // {question,answer} (as the scheduled routine's prompt specifies).
  faqs?: ({ q?: string; a?: string; question?: string; answer?: string })[];
}

/**
 * A post with a slug has exactly one canonical URL: /blog/<slug>. The legacy
 * /blogs/<id> form resolves to the same post, so every URL and @id we emit is
 * pinned to the slug form to stop the two competing as duplicates.
 */
function blogPath(path: string, post: BlogPost): string {
  return post.slug ? `/blog/${post.slug}` : path;
}

/** ISO-8601 date, or undefined when the stored value is not parseable. */
function isoDate(value?: string): string | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
}

/** ISO-8601 duration for `timeRequired` (e.g. 15 minutes -> "PT15M"). */
function readingDuration(post: BlogPost): string {
  return `PT${getReadingMinutes(post)}M`;
}

/**
 * BlogPosting for a blog post. Carries author, publisher, both dates, word
 * count and reading time — the fields Google and answer engines use to judge
 * whether a page is a maintained article or an orphan.
 */
/**
 * Every illustration on the post, as ImageObject nodes.
 *
 * Only images whose file actually exists are listed — an entry still waiting to
 * be generated renders a placeholder on the page, and a placeholder must never
 * be claimed in structured data as an image of the article. Each node carries
 * its own caption and alt text, which is what makes an image quotable rather
 * than merely present.
 */
function articleImages(post: BlogPost): unknown {
  const planned = imagesFor(post.slug).filter((img) => img.ready);
  const nodes = planned.map((img) => ({
    "@type": "ImageObject",
    url: httpsImageUrl(img.file),
    contentUrl: httpsImageUrl(img.file),
    width: img.width || 1200,
    height: img.height || 675,
    caption: img.caption || img.alt,
    description: img.alt,
    representativeOfPage: img.slot === "cover" || undefined,
  }));
  if (nodes.length > 0) return nodes;
  return httpsImageUrl(post.featuredImage || post.coverImage);
}

function blogPostingNode(path: string, post: BlogPost): JsonLdNode {
  const url = canonicalUrl(blogPath(path, post));
  const published = isoDate(post.publishedAt || post.createdAt);
  const modified = isoDate(post.updatedAt || post.dateModified) || published;
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    alternativeHeadline: post.metaTitle || post.seoTitle,
    description: post.metaDescription || post.excerpt,
    abstract: post.excerpt,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${url}#webpage` },
    image: articleImages(post),
    articleSection: post.category,
    keywords: (post.keywords || post.tags)?.join(", "),
    wordCount: getWordCount(post),
    timeRequired: readingDuration(post),
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    ...(published ? { datePublished: published } : {}),
    ...(modified ? { dateModified: modified } : {}),
    author: post.author
      ? {
          "@type": "Organization",
          name: post.author,
          url: `${SITE_ORIGIN}/about`,
          ...(post.authorCredentials || post.authorRole ? { description: post.authorCredentials || post.authorRole } : {}),
        }
      : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    about: {
      "@type": "Thing",
      name: "DGCA Flight Crew Theoretical Knowledge Examinations",
    },
  };
}

/** The topic cluster behind a /blog/topic/<slug> path, if any. */
function topicFor(path: string): Topic | undefined {
  const match = path.match(/^\/blog\/topic\/([^/]+)$/);
  return match ? topicBySlug(match[1]) : undefined;
}

/**
 * CollectionPage for a topic hub, carrying the cluster's reading order as an
 * ItemList.
 *
 * No FAQPage here on purpose. Every question in this cluster is already
 * answered — and marked up — on the post that answers it, and repeating that
 * markup on the hub would offer two pages as the source of one answer.
 */
function topicNode(path: string, topic: Topic): JsonLdNode {
  const url = canonicalUrl(path);
  const posts = postsInTopic(topic);
  return {
    "@type": ["CollectionPage", "WebPage"],
    "@id": `${url}#collection`,
    url,
    name: topic.title,
    description: topic.description,
    abstract: topic.summary,
    isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      "@id": `${url}#list`,
      name: topic.title,
      numberOfItems: posts.length,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: posts.map((post, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: post.title,
        url: `${SITE_ORIGIN}/blog/${post.slug}`,
      })),
    },
  };
}

const COURSE_PATHS = new Set([
  "/courses/cpl",
  "/courses/atpl",
  "/courses/Air-india-pilot-interview",
  "/courses/Indigo-pilot-interview",
  "/courses/airline-preparation",
  "/courses/cabin-crew",
  "/courses/ground-staff",
]);

function pageNode(path: string): JsonLdNode {
  if (isAviationGuidePath(path)) return webPageNode(path);
  if (COURSE_PATHS.has(path)) return courseNode(path);
  if (path.startsWith("/services/")) return serviceNode(path);
  return webPageNode(path);
}

/**
 * Build the per-page @graph. Returns null for the homepage, whose page-level
 * schema (WebPage + FAQPage) is provided by the Index component's Helmet and
 * whose Organization/WebSite live in index.html.
 */
/**
 * FAQs for non-blog pages. Each entry MUST mirror the visible FAQ text on that
 * page word for word — schema that carries answers a reader cannot see on the
 * page is a structured-data violation, and Google drops the rich result for it.
 * Source of truth for /dgca/computer-number is COMPUTER_NUMBER_FAQS in
 * src/pages/dgca/computer-number.tsx.
 */
export const PAGE_FAQS: Record<string, { q: string; a: string }[]> = {
  ...Object.fromEntries(Object.entries(AVIATION_GUIDES).map(([path, guide]) => [path, guide.faqs])),
  [PILOT_AFTER_12TH_PATH]: PILOT_AFTER_12TH_FAQS,
  "/rtr": [
    { q: "What is the full form of RTR in aviation?", a: "RTR(A) commonly means Radio Telephone Operator (Restricted), Aeronautical. The 2025 rules define the Radio Telephone Operator (Restricted) Certificate and Licence and state that the Central Government may grant or extend it." },
    { q: "Is RTR mandatory for becoming a commercial pilot?", a: "The 2025 rules require a valid Certificate and Licence for specified aircraft-station and aeronautical mobile radiotelephone operation. They do not, by themselves, state every CPL licensing implication. Confirm current DGCA pilot-licensing requirements separately." },
    { q: "What is the minimum age requirement for RTR exam?", a: "The 2025 rules require applicants to have attained 16 years of age and passed Class X or an equivalent examination from a recognised Board." },
    { q: "How many times is the RTR exam conducted in a year?", a: "The 2025 rules do not state an annual frequency or fixed city list. Rule 8 allows the Director General of Civil Aviation to set examination centres and procedures." },
    { q: "What are the two parts of the RTR exam?", a: "Rule 8 requires a written examination and a practical examination. The applicant must pass the written examination before appearing for the practical examination." },
    { q: "How long is the RTR license valid?", a: "Rule 11 states that a Certificate and Licence, unless suspended or cancelled, remains valid until the holder attains 80 years of age. It may be extended beyond 80 subject to requirements specified by the Director General." },
    { q: "What is the difference between RTR (Aero) and RTR (Maritime)?", a: "Rule 12 recognises defined aeronautical mobile and maritime mobile scopes for radiotelephone operation. This page does not establish separate eligibility or examination systems from the website categories alone." },
    { q: "Is RTR recognized internationally?", a: "The 2025 rules do not establish foreign recognition or licence conversion. Recognition or validation in another jurisdiction must be checked with that jurisdiction's regulator." },
    { q: "What happens if I fail one part of the RTR exam?", a: "An applicant who fails the written examination cannot re-examine for six weeks from the date of the result. Rule 8 limits practical attempts and requires a written pass before subsequent practical attempts in the circumstances described in the rules." },
    { q: "How should I prepare for the RTR examination?", a: "Follow the written and practical syllabus specified by the Director General, confirm the current notice and fees, and practise radio working and message formats described in that syllabus." },
  ],
  "/dgca/computer-number": [
    { q: "What is a DGCA Computer Number?", a: "It identifies a Flight Crew candidate in the Pariksha system. DGCA states that it remains valid for life, one number covers Flight Crew examination categories, and it is allotted after the online application is scrutinised and approved." },
    { q: "How long is a Computer Number valid?", a: "Its validity is lifetime." },
    { q: "Can I have more than one Computer Number?", a: "No. A candidate is authorised to hold only one, and it applies to all Flight Crew examination categories." },
    { q: "What qualification do I need?", a: "Except for the PPL category, applicants must have passed 10+2 with Physics and Mathematics from a recognised board or university, or an equivalent." },
    { q: "Is there a maximum age to register?", a: "No. DGCA states there is no maximum age limit to register as a Flight Crew candidate." },
    { q: "Do I have to post a hard copy?", a: "No. DGCA's Flight Crew FAQ says a hard copy is not required for Computer Number or profile-update applications." },
    { q: "Is the Computer Number generated automatically after I submit?", a: "No. DGCA states that the number is allotted after the online application is scrutinised and approved." },
    { q: "What is a Board Verification Certificate?", a: "A certificate from the relevant board certifying that your 10th, 10+2, 10+2-equivalent or Diploma mark sheet is authentic. It is mandatory for all NEW candidates." },
    { q: "Can I upload documents as JPEG?", a: "No. Documents must be PDF. Only the photograph and signature are JPEG/JPG." },
    { q: "Can I add a missing document after Final Submission?", a: "No. Nothing can be uploaded after Final Submit." },
    { q: "How long is the registration email link valid?", a: "The DGCA FAQ states that the activation link is valid for 24 hours. A candidate who does not activate it in that period needs to re-register." },
    { q: "My school board is not in the dropdown. What do I do?", a: "Select \"OTHERS\" and proceed with registration." },
    { q: "What will my login ID be after allotment?", a: "Your allotted Computer Number with the prefix \"P-\"." },
    { q: "Which profile details can I change myself?", a: "Mobile number, email ID and correspondence address. Everything else requires prior approval from the CEO, DGCA, requested through the \"Raise query\" tab." },
  ],
  "/apply": [
    { q: "Is this form a DGCA application?", a: "No. Registering as a Flight Crew candidate and obtaining a computer number happens only on the DGCA examination portal, and no institute can do it on your behalf. This form starts a conversation with the academics team." },
    { q: "Does sending it commit me to anything?", a: "No. Nothing is charged and nothing is reserved. Fees, schedule and batch are confirmed in writing before any payment." },
    { q: "Do I need documents ready before I send it?", a: "No. Documents make the counselling call more useful, but none are needed to send the enquiry itself." },
    { q: "Does Flying Star Aviator provide the flying training?", a: "No. It is a DGCA ground school and career-guidance organisation in Dwarka, New Delhi. Flying Star Aviator does not operate an FTO or provide aircraft flying training; confirm any separate FTO arrangements directly with the provider." },
    { q: "What if I am not sure which licence I am aiming for?", a: "Choose the career-guidance option. Working out whether a PPL, a CPL or neither fits your situation is part of what the call is for." },
    { q: "Can I call instead of filling this in?", a: "Yes. Phone +91 99535 36199, Monday to Saturday, 9:00 AM to 6:00 PM." },
  ],
  "/courses/cpl": [
    { q: "What is a Commercial Pilot Licence?", a: "A Commercial Pilot Licence (CPL) is a DGCA-issued licence for pilots who meet the applicable eligibility, medical, examination and flight-experience requirements. Ground training and aircraft flying training are separate parts of the broader pathway." },
    { q: "What are the educational requirements for a CPL in India?", a: "Candidates must meet the educational requirements in the current DGCA rules. Check the latest official guidance for required subjects, accepted boards and any equivalent qualifications before enrolment." },
    { q: "What is the minimum age for a CPL?", a: "Age requirements depend on the applicable licensing stage and current DGCA regulations. Candidates should verify the current minimum age directly with DGCA before committing to training." },
    { q: "What is the difference between CPL ground classes and flying training?", a: "CPL ground classes provide academic preparation. Aircraft flying training is separate; verify current DGCA requirements and the selected FTO's approval and scope before enrolment." },
    { q: "Can I complete CPL ground classes before joining a flying school?", a: "Ground-class enrolment and aircraft flight training are separate. Ask the course provider about its current schedule and check DGCA's current rules for any applicable sequence or eligibility requirements." },
    { q: "How much does CPL training cost in India?", a: "This page does not publish a complete price. Request written, itemised quotes for ground classes and separate FTO flying training, and confirm any additional charges." },
    { q: "How long does CPL training take?", a: "The full route varies with the candidate's preparation and the training provider, but it is typically a multi-stage process that includes theory study, medical checks, flights and licensing requirements." },
    { q: "What subjects are covered in CPL ground classes?", a: "The current CPL examination subject list and paper structure should be confirmed against DGCA's published requirements. Contact the course team to confirm the subjects currently covered in its ground classes." },
    { q: "What is RTR(A) and why is it required?", a: "Radio-telephony certification and examination requirements should be checked against the current official rules and notices. Confirm the applicable qualification, authority and process before applying." },
    { q: "Does Flying Star Aviator provide aircraft flying training?", a: "Flying Star Aviator provides CPL and ATPL ground training, DGCA examination preparation and pathway guidance. Aircraft flying training and applicable flight-experience requirements must be completed through an appropriately approved Flying Training Organisation (FTO)." },
    { q: "Does a CPL guarantee an airline job?", a: "No. A CPL is a licence, not a job guarantee. Employment depends on employer requirements, aircraft type, additional ratings, experience, checks, recruitment conditions and the aviation market." },
    { q: "Can I start CPL ground classes after Class 12?", a: "Ground-class enrolment and DGCA examination eligibility are separate matters. Ask the institute about its current enrolment requirements and check DGCA's current rules before applying for examinations." },
    { q: "What is a DGCA Computer Number?", a: "It is an identification number used for applicable DGCA Flight Crew examinations. Check the current Pariksha portal instructions and document requirements before applying." },
    { q: "How much do CPL ground classes cost in Delhi?", a: "Fees depend on the current course scope and provider. Request a written, itemised fee schedule directly from Flying Star Aviator; aircraft flying-training costs are separate." },
    { q: "How can I enquire about CPL ground classes?", a: "Contact Flying Star Aviator at +91 99535 36199 or +91 99535 66619, email info@flyingstaraviator.com, or visit C705, Sector 7, Block C, Palam Extension, Dwarka, Delhi 110077." },
  ],
  "/become-a-pilot/commercial-pilot-licence": [
    {
      q: "Does Flying Star Aviator provide aircraft flying training?",
      a: "No. Flying Star Aviator provides CPL ground classes and theory-exam preparation in Dwarka, New Delhi; it does not operate a Flying Training Organisation (FTO) or provide aircraft flying training. Its service is classroom preparation, not aircraft instruction. Candidates considering flight training should assess that stage separately and obtain the provider's current scope, schedule, fees, and terms in writing.",
    },
    {
      q: "Are CPL ground classes and aircraft flying training the same service?",
      a: "No. CPL ground classes and aircraft flying training are separate parts of the pathway. Ground classes focus on theory preparation and exam study; aircraft training involves flight instruction. The distinction matters when comparing course descriptions and fees: confirm which provider delivers each stage and what its written quotation includes.",
    },
    {
      q: "Does completing CPL ground classes guarantee a licence or airline job?",
      a: "No. Completing a ground-class course is not the same as meeting every licensing requirement, receiving a licence, or being selected for a job. Course providers cannot guarantee examination results, licence issue, airline employment, salary, or command. Treat training completion, regulatory licensing, and employer selection as separate outcomes.",
    },
    {
      q: "How should I compare CPL ground-class providers?",
      a: "Ask for a written list of subjects covered, class schedule, teaching support, instructor credentials, fees, exclusions, additional charges, and cancellation or refund terms. Compare the same items across providers, and confirm whether missed sessions or syllabus updates are included. Keep the written quotation and terms before paying.",
    },
  ],
  "/courses/cpl/fees": [
    { q: "What does a CPL cost in India?", a: "Costs vary by provider and by the items included. Some flying schools publish course fees; others provide a quote. Check the course price alongside examination, medical, living and other charges." },
    { q: "Why does this page not show a price range?", a: "A total depends on the provider, training scope, location, schedule and written inclusions. This page does not publish an unverified market range; compare itemised quotes for the same scope." },
    { q: "Which costs does DGCA actually publish?", a: "The DGCA Pariksha FAQ lists examination charges per paper. This review did not verify Computer Number application or licence-issue charges; confirm current amounts in official material before budgeting." },
    { q: "What is usually the largest component?", a: "The largest cost varies by course, provider and candidate. Request an itemised quote rather than assuming one component dominates every training plan." },
    { q: "What is most often left out of a quote?", a: "This review cannot establish what is most often omitted. Ask each provider to list inclusions, exclusions and separate charges in writing." },
    { q: "Should I pay for ground classes or flying first?", a: "Do not infer a required sequence from this guide. Confirm current eligibility, medical and licensing requirements with DGCA, and obtain separate written terms for ground classes and aircraft training." },
  ],
  "/pilot-salary-india": [
    { q: "How much does a pilot earn in India?", a: "Pay varies by employer, rank, aircraft and contract. We have not verified a representative current airline pilot pay scale or salary range." },
    { q: "Why does this page not give a number?", a: "We have not verified a representative current salary range from a suitable primary source. Check the source, date, role and pay components of any estimate before relying on it." },
    { q: "Do airlines publish anything useful?", a: "This review could not verify current airline joining criteria. Check the current official intake information for the airline and programme you are considering." },
    { q: "What about employee costs in annual reports?", a: "Listed carriers disclose aggregate employee benefit expense. It covers every employee in the company and cannot be divided into a pilot salary." },
    { q: "What should I compare in a pilot salary claim?", a: "Compare the role, employer, written pay components, deductions and date. This review has not verified representative market pay or a specific employer's current scale." },
    { q: "How should I test a salary claim I read?", a: "Ask who published it and whether they sell training, whether it names an airline or document, whether it is gross or net, which seat and fleet it describes, whether it nets off training debt, and what date it carries." },
  ],
  "/pilot-salary-in-india": [
    { q: "How much does a pilot earn in India?", a: "Pay varies by employer, rank, aircraft and contract. We have not verified a representative current airline pilot pay scale or salary range." },
    { q: "Why does this page not give a number?", a: "We have not verified a representative current salary range from a suitable primary source. Check the source, date, role and pay components of any estimate before relying on it." },
    { q: "Do airlines publish anything useful?", a: "This review could not verify current airline joining criteria. Check the current official intake information for the airline and programme you are considering." },
    { q: "What about employee costs in annual reports?", a: "Listed carriers disclose aggregate employee benefit expense. It covers every employee in the company and cannot be divided into a pilot salary." },
    { q: "What should I compare in a pilot salary claim?", a: "Compare the role, employer, written pay components, deductions and date. This review has not verified representative market pay or a specific employer's current scale." },
    { q: "How should I test a salary claim I read?", a: "Ask who published it and whether they sell training, whether it names an airline or document, whether it is gross or net, which seat and fleet it describes, whether it nets off training debt, and what date it carries." },
  ],
  "/dgca/fto-ranking": [
    { q: "Does DGCA rank flying schools?", a: "Yes. A ranking framework for approved Flying Training Organisations took effect on 1 October 2025. Each FTO is scored out of 100 and placed in band A+, A, B or C, and rankings are published twice a year." },
    { q: "What do the bands mean?", a: "The DGCA notice defines A+ as 85 per cent and above, A as 70 per cent to less than 85, B as 50 per cent to less than 70, and C as below 50 per cent. The notice describes an improvement process for organisations in band C." },
    { q: "What is the score made of?", a: "Operational aspects 40 per cent, FTO performance 20, safety standards 20, compliance standards 10, and assistance to students 10." },
    { q: "Which single factor carries the most weight?", a: "Operational ratios. Student-to-aircraft, student-to-instructor and fleet-to-engineer ratios are worth ten percentage points each, thirty between them." },
    { q: "Did any school get an A grade?", a: "In DGCA's first ranking, covering September 2024 to August 2025, thirteen organisations were in band B and twenty-two in band C; none reached band A or A+. This review did not independently verify later ranking results." },
    { q: "Is Flying Star Aviator in the ranking?", a: "No. It is a ground school and career-guidance organisation, not a Flying Training Organisation, so it is not ranked and has no grade." },
  ],
  "/dgca/exam-calendar": [
    { q: "When are the DGCA exams in 2026?", a: "DGCA publishes a Programme of Examinations for the year. It sets four Regular sessions, eight Online On-Demand sessions, twelve FIR/AFIR sessions and a FATA examination. The dates are stated by DGCA as tentative and subject to change for gazetted holidays." },
    { q: "How many regular DGCA exam sessions are there in a year?", a: "Four in the 2026 programme: 10 to 14 March, 16 to 20 June, 22 to 26 September and 15 to 19 December." },
    { q: "What is the difference between a Regular session and OLOD?", a: "The 2026 programme lists four five-day Regular sessions and eight three-day Online On-Demand sessions. It lists their schedules but does not establish that all eligibility, examination or pass rules are identical; check current DGCA notices." },
    { q: "What is FIR/AFIR in the calendar?", a: "The DGCA programme labels twelve 2026 sessions as Flight Instructor Rating and Assistant Flight Instructor Rating examinations. Check current DGCA requirements to identify which sessions apply to your intended licence or rating." },
    { q: "Are these dates final?", a: "No. The DGCA document states the dates are tentative and subject to change in case of gazetted holidays, festivity and similar. Confirm on pariksha.dgca.gov.in before planning around any of them." },
    { q: "Where do I apply?", a: "Use the DGCA Pariksha portal and follow its current application instructions. The 2026 calendar lists examination dates, not the application window or submission process." },
  ],
  "/cadet-pilot-programme": [
    { q: "What is a cadet pilot programme?", a: "It generally refers to an airline-linked training route in which applicants are selected for a programme. Its current selection, training, licensing and employment terms must be confirmed with the specific airline and training provider." },
    { q: "What eligibility do airlines publish?", a: "This review could not verify current airline intake requirements. Check the current official intake information for the specific airline and programme." },
    { q: "How long does a cadet programme take?", a: "Programme duration and training stages are intake-specific and were not independently verified in this review. Confirm the current schedule with the airline and its named training provider." },
    { q: "What does a cadet programme cost?", a: "Current fees and exclusions were not verified in this review. Request complete written terms from the airline and training provider before applying." },
    { q: "Is there a bond?", a: "Current bond or service-commitment terms were not verified in this review. Ask the airline for the applicable written intake terms." },
    { q: "Cadet programme or self-sponsored training?", a: "Compare current selection criteria, training-provider approval and scope, fees, payment terms, and any employment conditions in writing. Neither route should be treated as a job guarantee." },
  ],
  "/atpl/brochure": [
    { q: "What is an ATPL?", a: "The Airline Transport Pilot Licence is the senior DGCA flight crew licence, required to act as pilot-in-command of an aircraft certificated for two pilots in scheduled air transport." },
    { q: "Is the ATPL just a longer CPL?", a: "No. They are separate licences with separate theory papers, sat at different points in a career. Most candidates hold a CPL and are already flying commercially when they sit the ATPL papers." },
    { q: "How many flying hours does an ATPL need?", a: "The requirement is set out in Schedule II to the Aircraft Rules 1937. This site does not restate the figure, because publicly circulating copies of the Rules truncate before the schedules. Read it from the current official text." },
    { q: "Is there a downloadable brochure PDF?", a: "No. The brochure is this page, so it can be searched, linked to and quoted rather than sitting inside a file." },
    { q: "Does Flying Star Aviator provide ATPL flying experience?", a: "No. It prepares candidates for the DGCA ATPL theory papers. Flying experience is accrued at an operator or an approved training organisation." },
    { q: "Is a type rating part of the ATPL?", a: "No. A type rating is a separate qualification taken after the licence, and it is frequently confused with it." },
  ],
};

/** /pilot-training/<topic> FAQs come straight from the array the page renders. */
function faqsFor(path: string): { q: string; a: string }[] | undefined {
  if (path === "/pilot-salary-in-india") return PILOT_SALARY_FAQS;
  const direct = PAGE_FAQS[path];
  if (direct) return direct;
  if (path === "/faq") return FAQ_HUB_QUESTIONS;
  const topic = path.match(/^\/pilot-training\/([^/]+)$/)?.[1];
  return topic ? PILOT_TRAINING_TOPICS[topic]?.faqs : undefined;
}

function pageFaqNode(path: string): JsonLdNode | null {
  if (isAviationGuidePath(path)) return null;
  if (path === "/courses/cpl") return null;
  const faqs = faqsFor(path);
  if (!faqs?.length) return null;
  return {
    "@type": "FAQPage",
    "@id": `${canonicalUrl(path)}#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/**
 * DefinedTermSet for /glossary.
 *
 * A glossary rendered as a <dl> is unambiguous to a person and ambiguous to a
 * parser — it looks like any other list of bold text and paragraphs.
 * DefinedTermSet/DefinedTerm says explicitly "these are terms and these are
 * their definitions", which is what lets an answer engine lift a definition
 * knowing it is one. No visible change; this is purely machine-facing.
 *
 * Built from the same GLOSSARY array the page renders, so the two cannot drift.
 */
function glossaryNode(path: string): JsonLdNode | null {
  if (path !== "/glossary") return null;
  const url = canonicalUrl(path);
  return {
    "@type": "DefinedTermSet",
    "@id": `${url}#glossary`,
    name: "Indian Pilot Training Glossary",
    description:
      "Terms used in Indian pilot training and DGCA licensing, defined as the regulator uses them.",
    url,
    inDefinedTermSet: undefined,
    hasDefinedTerm: GLOSSARY.map((entry) => ({
      "@type": "DefinedTerm",
      name: entry.term,
      ...(entry.abbr ? { alternateName: entry.abbr } : {}),
      description: entry.definition,
      inDefinedTermSet: `${url}#glossary`,
      ...(entry.href ? { url: canonicalUrl(entry.href) } : {}),
    })),
  };
}

export function buildGraph(path: string): JsonLdNode | null {
  if (getRouteMeta(path).robots?.toLowerCase().includes("noindex")) return null;
  if (path === "/") return null;

  const geoLocation = resolveGeoLocationPath(path);
  if (geoLocation) {
    return buildGeoLocationGraph(geoLocation);
  }

  const post = blogPostFor(path);
  if (post) {
    const nodes: JsonLdNode[] = [
      breadcrumb(path),
      webPageNode(path),
      blogPostingNode(path, post),
    ];
    return { "@context": "https://schema.org", "@graph": nodes };
  }

  const topic = topicFor(path);
  if (topic) {
    return { "@context": "https://schema.org", "@graph": [breadcrumb(path), topicNode(path, topic)] };
  }

  const nodes: JsonLdNode[] = [breadcrumb(path), pageNode(path)];
  const guideArticle = aviationGuideArticleNode(path);
  if (guideArticle) nodes.push(guideArticle);
  if (path === PILOT_AFTER_12TH_PATH) nodes.push(pilotAfter12thArticleNode(path));
  if (path === "/pilot-salary-in-india") nodes.push(pilotSalaryArticleNode(path));
  const pageFaq = pageFaqNode(path);
  if (pageFaq) nodes.push(pageFaq);
  const glossary = glossaryNode(path);
  if (glossary) nodes.push(glossary);

  return { "@context": "https://schema.org", "@graph": nodes };
}
