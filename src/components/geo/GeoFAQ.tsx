import type { GeoFAQ } from "@/data/geo/locationRecords";

export function GeoFAQ({ faqs }: { faqs: GeoFAQ[] }) {
  if (faqs.length === 0) return null;

  return (
    <section className="py-14 bg-background">
      <div className="container max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Frequently asked questions</h2>
        <div className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="font-semibold mb-2">{faq.question}</h3>
              <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
