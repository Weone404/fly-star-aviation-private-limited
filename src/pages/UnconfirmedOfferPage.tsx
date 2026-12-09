import { Link, useLocation } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import {
  AVIATION_GUIDE_DISCLOSURE,
  GUIDE_AUTHOR,
  GUIDE_AUTHOR_URL,
  GUIDE_PUBLISHED_ON,
  getAviationGuide,
  type GuideSection,
} from "@/lib/aviationGuides";

type UnconfirmedOfferPageProps = {
  offerName: string;
};

function GuideSectionView({ section }: { section: GuideSection }) {
  return (
    <section
      id={section.id}
      key={section.id}
      className="scroll-mt-24 rounded-2xl border border-border bg-background p-5 shadow-sm md:p-8"
    >
      <h2 className="text-2xl font-semibold leading-tight md:text-3xl">{section.heading}</h2>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">{section.lead}</p>

      {section.kind === "prose" && section.paragraphs && (
        <div className="mt-4 space-y-4 leading-relaxed">
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}

      {section.kind === "steps" && section.steps && (
        <ol className="mt-5 grid gap-4 md:grid-cols-2">
          {section.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-xl bg-muted/50 p-4"
            >
              <p className="font-semibold">
                <span className="mr-2 text-primary">{index + 1}.</span>
                {step.title}
              </p>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      )}

      {section.kind === "checklist" && section.items && (
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {section.items.map((item) => (
            <li key={item} className="flex gap-3 rounded-xl bg-muted/50 p-4 leading-relaxed">
              <span aria-hidden="true" className="mt-0.5 font-bold text-primary">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {section.kind === "table" && section.table && (
        <div className="mt-5 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead className="bg-muted">
              <tr>
                {section.table.columns.map((column) => (
                  <th key={column} scope="col" className="px-4 py-3 font-semibold">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row) => (
                <tr key={row[0]} className="border-t border-border align-top">
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${index}`} className="min-w-40 px-4 py-3 leading-relaxed">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default function UnconfirmedOfferPage({ offerName }: UnconfirmedOfferPageProps) {
  const { pathname } = useLocation();
  const guide = getAviationGuide(pathname);

  if (!guide) {
    return (
      <Layout>
        <main className="container py-16 md:py-24">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-3xl font-bold md:text-5xl">
              {offerName}: information guide unavailable
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              This route has no reviewed guide content. Do not treat it as confirmation that
              FlyStar offers the course or service.
            </p>
          </div>
        </main>
      </Layout>
    );
  }

  const variantLabel = {
    selection: "Candidate preparation guide",
    role: "Career research guide",
    advisory: "Client due-diligence guide",
    transaction: "Transaction due-diligence guide",
    technical: "Technical scope checklist",
  }[guide.layout];

  return (
    <Layout>
      <main className="container py-10 md:py-16">
        <article className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link className="underline underline-offset-4" to="/">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link className="underline underline-offset-4" to="/sitemap">Aviation information guides</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">{guide.title}</li>
            </ol>
          </nav>

          <header
            className={`rounded-3xl border border-border p-6 md:p-10 ${
              guide.layout === "selection"
                ? "bg-gradient-to-br from-primary/10 via-background to-background"
                : guide.layout === "technical"
                  ? "bg-muted/50"
                  : "bg-background"
            }`}
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">{variantLabel}</p>
            <h1 className="mt-3 max-w-4xl text-3xl font-bold leading-tight md:text-5xl">
              {guide.title}
            </h1>
            <p className="mt-5 max-w-4xl text-lg leading-relaxed text-muted-foreground">
              {guide.intro}
            </p>
            <p className="mt-5 text-sm text-muted-foreground">
              By{" "}
              <a className="underline underline-offset-4" href={GUIDE_AUTHOR_URL}>
                {GUIDE_AUTHOR}
              </a>
              <span aria-hidden="true"> · </span>
              Published and reviewed {GUIDE_PUBLISHED_ON}
            </p>
          </header>

          <aside
            className={`my-6 rounded-2xl border p-5 leading-relaxed ${
              guide.publication === "noindex"
                ? "border-amber-300 bg-amber-50 text-amber-950"
                : "border-sky-200 bg-sky-50 text-sky-950"
            }`}
            aria-label="Scope and verification notice"
          >
            <h2 className="font-semibold">
              {guide.publication === "noindex" ? "Research limitation" : "Scope of this guide"}
            </h2>
            <p className="mt-2">{AVIATION_GUIDE_DISCLOSURE}</p>
            {guide.publication === "noindex" && (
              <p className="mt-2">
                {guide.publicationReason}
              </p>
            )}
          </aside>

          {guide.layout === "selection" && (
            <aside className="mb-6 rounded-2xl border border-border bg-background p-5">
              <h2 className="font-semibold">Candidate-first use</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Treat the employer's current vacancy and instructions as the source for
                role-specific requirements. This guide offers a preparation method, not an
                interview-stage prediction.
              </p>
            </aside>
          )}

          {guide.layout === "technical" && (
            <aside className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
              <h2 className="font-semibold">Technical decisions require the responsible authority</h2>
              <p className="mt-2 leading-relaxed">
                This checklist does not determine an aircraft's airworthiness, approve a
                provider or identify the permissions needed for a specific task.
              </p>
            </aside>
          )}

          <nav
            aria-label="On this page"
            className="my-8 rounded-2xl border border-border bg-muted/30 p-5"
          >
            <h2 className="font-semibold">On this page</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {guide.sections.map((section) => (
                <li key={section.id}>
                  <a className="text-primary underline underline-offset-4" href={`#${section.id}`}>
                    {section.heading}
                  </a>
                </li>
              ))}
              <li>
                <a className="text-primary underline underline-offset-4" href="#guide-faq">
                  Questions and answers
                </a>
              </li>
            </ul>
          </nav>

          <div className={guide.layout === "transaction" ? "space-y-5" : "space-y-6"}>
            {guide.sections.map((section) => (
              <GuideSectionView key={section.id} section={section} />
            ))}
          </div>

          <section id="guide-faq" className="mt-10 scroll-mt-24">
            <h2 className="text-2xl font-semibold md:text-3xl">Questions and answers</h2>
            <div className="mt-4 divide-y divide-border rounded-2xl border border-border bg-background">
              {guide.faqs.map((faq) => (
                <details key={faq.q} className="group p-5">
                  <summary className="cursor-pointer list-none pr-6 font-semibold marker:hidden">
                    <span>{faq.q}</span>
                    <span aria-hidden="true" className="float-right text-primary group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-4xl leading-relaxed text-muted-foreground">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-10 border-t border-border pt-8">
            <h2 className="text-2xl font-semibold">Sources and limits</h2>
            {guide.sources.length > 0 ? (
              <ul className="mt-4 space-y-4">
                {guide.sources.map((source) => (
                  <li key={source.url} className="rounded-xl bg-muted/40 p-4">
                    <a
                      className="font-semibold text-primary underline underline-offset-4"
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {source.label}
                    </a>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{source.note}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 leading-relaxed text-muted-foreground">
                The primary IndiGo careers page could not be retrieved during this review.
                No current eligibility, vacancy or selection-stage claim is made here.
              </p>
            )}
          </section>

          {guide.related.length > 0 && (
            <nav aria-label="Related reading" className="mt-8 border-t border-border pt-6">
              <h2 className="font-semibold">Related reading</h2>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
                {guide.related.map((link) => (
                  <li key={link.to}>
                    <Link className="text-primary underline underline-offset-4" to={link.to}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <aside className="mt-10 rounded-2xl bg-primary/5 p-6">
            <p className="leading-relaxed text-muted-foreground">
              The confirmed FlyStar scope published on this website is CPL and ATPL ground
              training, DGCA theory preparation and RTR(A) examination preparation in Dwarka,
              New Delhi.
            </p>
            <Link
              className="mt-4 inline-flex rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground"
              to="/services"
            >
              Review FlyStar's confirmed ground-training scope
            </Link>
          </aside>
        </article>
      </main>
    </Layout>
  );
}
