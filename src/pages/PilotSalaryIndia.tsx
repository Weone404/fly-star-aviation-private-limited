import { Link } from "react-router-dom";

import { Layout } from "@/components/layout/Layout";
import { Breadcrumb } from "@/components/ui/breadcrumb-nav";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PILOT_SALARY_FAQS } from "@/lib/pilotSalaryFaqs";

const PUBLISHED = "2026-11-27";
const UPDATED = "2026-12-09";

const sections = [
  { id: "salary-variation", label: "Why pilot pay varies" },
  { id: "compare-offers", label: "How to compare an offer" },
  { id: "check-sources", label: "Which sources to trust" },
  { id: "after-cpl", label: "Pay after a CPL" },
  { id: "training-costs", label: "Training costs are separate" },
  { id: "faqs", label: "Frequently asked questions" },
];

const offerDetails = [
  ["Pay basis", "Confirm whether the amount is gross pay, annual CTC, take-home pay, or a training stipend."],
  ["Training stage", "Ask when pay begins, what conditions apply during training, and when any change takes effect."],
  ["Variable components", "Check how flying pay, allowances, roster conditions, and leave affect the amount."],
  ["Deductions and obligations", "Read any bond, training-cost recovery, insurance, tax, or other deduction terms in the contract."],
  ["Source and date", "Keep the employer's current written notice or offer and record its issue date and applicability."],
];

export default function PilotSalaryIndiaPage() {
  return (
    <Layout>
      <div className="container mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <Breadcrumb items={[{ label: "Pilot Salary in India 2026" }]} />

        <header className="border-b border-border pb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">
            Pilot careers · India · 2026
          </p>
          <h1 className="text-3xl font-bold leading-tight text-foreground md:text-5xl">
            Pilot Salary in India 2026: How to Evaluate Current Pay
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Published <time dateTime={PUBLISHED}>November 27, 2026</time>
            {" · "}Updated <time dateTime={UPDATED}>December 9, 2026</time>
          </p>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
            Pilot pay in India depends on the employer, role, contract and training
            stage. Flystar has not verified a current, comparable set of airline
            salary figures, so this guide does not publish salary ranges. Use
            current written employer terms to check any figure before relying on it.
          </p>
        </header>

        <article className="grid gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <div className="min-w-0 space-y-8">
            <details className="rounded-xl border border-border bg-card p-4 lg:hidden">
              <summary className="cursor-pointer font-semibold text-foreground">Table of contents</summary>
              <nav aria-label="Table of contents" className="mt-3">
                <ol className="list-inside list-decimal space-y-2 text-sm leading-6">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a className="text-muted-foreground underline underline-offset-4 hover:text-primary" href={`#${section.id}`}>
                        {section.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </details>

            <section id="salary-variation" aria-labelledby="salary-variation-heading" className="scroll-mt-24">
              <h2 id="salary-variation-heading" className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
                Why pilot pay varies
              </h2>
              <div className="space-y-4 leading-7 text-muted-foreground">
                <p>
                  Commercial pilot salary in India is not one standard figure.
                  Employers may use different pay structures for training,
                  first-officer and command roles, and written terms can change
                  between vacancies and contract periods.
                </p>
                <p>
                  Online salary estimates can combine different ranks, currencies,
                  allowances and reporting periods. Unless a figure is tied to a
                  current employer notice or a specific written offer, treat it as
                  unverified rather than as a guaranteed salary.
                </p>
              </div>
            </section>

            <section id="compare-offers" aria-labelledby="compare-offers-heading" className="scroll-mt-24">
              <h2 id="compare-offers-heading" className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
                How to compare a pilot pay offer
              </h2>
              <p className="mb-4 leading-7 text-muted-foreground">
                Compare like with like. Ask the employer to explain each component
                in writing before comparing offers or planning repayments.
              </p>
              <div
                className="overflow-x-auto rounded-xl border border-border"
                role="region"
                aria-label="Pilot pay offer details to verify table"
                tabIndex={0}
              >
                <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                  <caption className="sr-only">Details to verify in a pilot pay offer</caption>
                  <thead className="bg-muted/70">
                    <tr>
                      <th scope="col" className="border-b border-border px-4 py-3 font-semibold text-foreground">Offer detail</th>
                      <th scope="col" className="border-b border-border px-4 py-3 font-semibold text-foreground">What to verify</th>
                    </tr>
                  </thead>
                  <tbody>
                    {offerDetails.map(([label, detail]) => (
                      <tr key={label}>
                        <th scope="row" className="border-b border-border/60 px-4 py-3 align-top font-medium text-foreground">{label}</th>
                        <td className="border-b border-border/60 px-4 py-3 align-top leading-relaxed text-muted-foreground">{detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="check-sources" aria-labelledby="check-sources-heading" className="scroll-mt-24">
              <h2 id="check-sources-heading" className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
                Which salary sources to trust
              </h2>
              <ul className="list-disc space-y-3 pl-6 leading-7 text-muted-foreground">
                <li>Start with the employer's current recruitment notice and the written terms supplied to the candidate.</li>
                <li>Check the role, location, employment stage, currency and date; a notice for one vacancy may not describe other roles.</li>
                <li>Separate fixed pay from variable pay, allowances, reimbursements and deductions.</li>
                <li>Treat third-party estimates, anonymous reports and social posts as unverified unless they identify a current primary source.</li>
              </ul>
            </section>

            <section id="after-cpl" aria-labelledby="after-cpl-heading" className="scroll-mt-24">
              <h2 id="after-cpl-heading" className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
                Does a CPL determine a pilot's salary?
              </h2>
              <div className="space-y-4 leading-7 text-muted-foreground">
                <p>
                  No. A Commercial Pilot Licence is not an employment offer and
                  does not set a salary. Hiring criteria and compensation are set
                  by each employer and must be checked against its current vacancy
                  and contract terms.
                </p>
                <p>
                  Ground-class attendance, a licence, or a training pathway cannot
                  guarantee airline recruitment, a particular role or a pay outcome.
                  For the licensing process, use current DGCA instructions and
                  compare written terms from each relevant training provider.
                </p>
              </div>
            </section>

            <section id="training-costs" aria-labelledby="training-costs-heading" className="scroll-mt-24">
              <h2 id="training-costs-heading" className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
                Keep training costs separate from salary
              </h2>
              <p className="leading-7 text-muted-foreground">
                Training prices are not salary data. Request itemised, current
                written terms from each provider and check what is included,
                excluded and refundable. Flying Star Aviator provides CPL and ATPL
                ground classes; aircraft flying training is a separate stage.
                Compare the <Link className="font-medium text-foreground underline underline-offset-4 hover:text-primary" to="/courses/cpl">CPL ground-class information</Link> and the{" "}
                <Link className="font-medium text-foreground underline underline-offset-4 hover:text-primary" to="/courses/cpl/fees">CPL cost guide</Link> separately from any employer pay offer.
                {" "}For arithmetic using costs and loan terms you enter yourself, use the{" "}
                <Link className="font-medium text-foreground underline underline-offset-4 hover:text-primary" to="/pilot-training/calculators">pilot-training cost and EMI calculators</Link>;
                they are not provider quotes or loan offers.
              </p>
            </section>

            <section id="faqs" aria-labelledby="faqs-heading" className="scroll-mt-24 border-t border-border pt-8">
              <h2 id="faqs-heading" className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
                Frequently asked questions
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {PILOT_SALARY_FAQS.map((faq, index) => (
                  <AccordionItem key={faq.q} value={`salary-faq-${index}`} className="border-b border-border">
                    <AccordionTrigger className="py-5 text-left font-semibold leading-6 hover:no-underline">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 leading-7 text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>

            <section aria-labelledby="salary-classes-cta" className="rounded-2xl bg-primary px-6 py-8 text-primary-foreground md:px-10">
              <h2 id="salary-classes-cta" className="text-2xl font-bold leading-tight md:text-3xl">
                Learn about CPL ground classes
              </h2>
              <p className="mt-4 leading-7 text-primary-foreground/85">
                For current class scope and enrolment details, review the
                confirmed CPL ground-class information.
              </p>
              <Link to="/courses/cpl" className="mt-5 inline-block font-semibold underline underline-offset-4">
                View CPL ground classes
              </Link>
            </section>
          </div>

          <aside className="hidden min-w-0 lg:block">
            <nav aria-label="Table of contents" className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-xl border border-border bg-card p-5">
              <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-foreground">On this page</h2>
              <ol className="list-inside list-decimal space-y-2 text-sm leading-5">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a className="text-muted-foreground underline-offset-4 hover:text-primary hover:underline" href={`#${section.id}`}>
                      {section.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        </article>
      </div>
    </Layout>
  );
}
