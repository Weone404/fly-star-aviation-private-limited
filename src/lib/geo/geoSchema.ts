import type { GeoLocationRecord } from "@/data/geo/locationRecords";
import { SITE_ORIGIN } from "@/lib/routes";

interface JsonLdNode {
  [key: string]: unknown;
}

export function buildGeoBreadcrumb(record: GeoLocationRecord): JsonLdNode {
  const url = record.canonical || `${SITE_ORIGIN}/locations/${record.slug}`;
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
      { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE_ORIGIN}/locations` },
      { "@type": "ListItem", position: 3, name: record.name, item: url },
    ],
  };
}

export function buildGeoWebPage(record: GeoLocationRecord): JsonLdNode {
  const url = record.canonical || `${SITE_ORIGIN}/locations/${record.slug}`;
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: record.h1 || record.name,
    description: record.seoDescription || record.introduction || "",
    isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    inLanguage: "en-IN",
  };
}

export function buildGeoFaq(record: GeoLocationRecord): JsonLdNode | null {
  if (record.faqs.length === 0) return null;
  const url = record.canonical || `${SITE_ORIGIN}/locations/${record.slug}`;
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: record.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildGeoLocationGraph(record: GeoLocationRecord): JsonLdNode {
  const nodes: JsonLdNode[] = [buildGeoBreadcrumb(record), buildGeoWebPage(record)];
  const faq = buildGeoFaq(record);
  if (faq) nodes.push(faq);
  return { "@context": "https://schema.org", "@graph": nodes };
}
