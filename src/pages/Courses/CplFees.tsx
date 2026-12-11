import { Link } from "react-router-dom";

import { Layout } from "@/components/layout/Layout";
import { Breadcrumb } from "@/components/ui/breadcrumb-nav";
import { CitableAnswer } from "@/components/CitableAnswer";
import { CitableTable } from "@/components/CitableTable";
import { PAGE_FAQS } from "@/lib/schema";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const LAST_UPDATED = "2026-12-11";
const LAST_UPDATED_LABEL = "December 11, 2026";

/** Single source of truth: the same array feeds the FAQPage JSON-LD. */
const faqs = PAGE_FAQS["/courses/cpl/fees"];

const COMPONENTS: string[][] = [
  ["Ground classes", "The school you study with", "Request a current schedule or quote", "Confirm subjects, format, schedule and inclusions"],
  ["DGCA examination charges", "DGCA", "Check the current Pariksha schedule", "Confirm the applicable charge and payment instructions"],
  ["Computer number application", "DGCA", "A charge was not verified in this review", "Confirm the current process and whether a charge applies"],
  ["Medical assessment", "Check current DGCA requirements", "Required class and current fee were not verified here", "Confirm the applicable assessment route and current fee"],
  ["Flying hours", "The FTO", "Check the FTO's current schedule or quote", "Confirm aircraft, rate basis, required training and what is included"],
  ["Instructor and briefing time", "The FTO", "Check the FTO's current schedule or quote", "Ask whether briefing and instructor time are included or billed separately"],
  ["Simulator time", "The FTO", "Check the FTO's current schedule or quote", "Confirm whether it is included and how it relates to the required training"],
  ["Aircraft type used", "The FTO", "Check the FTO's current schedule or quote", "Confirm which aircraft and training stages are covered"],
  ["Accommodation and living", "You or the provider", "Check the quote", "Confirm whether accommodation and meals are included"],
  ["Travel", "You or the provider", "Check the quote", "Confirm any travel costs that apply to your route"],
  ["Equipment and documents", "You or the provider", "Check the quote", "Ask which equipment and document costs are included"],
  ["Retests and repeat attempts", "DGCA or the FTO", "Check the applicable fee schedule", "Ask how repeat examinations, sorties or training are charged"],
  ["Delay", "You or the provider", "Ask how delays affect charges", "Confirm payment, accommodation and schedule terms if training takes longer"],
  ["Licence issue", "DGCA", "Check current DGCA instructions", "Confirm the current process and applicable charge"],
  ["Type rating", "The training organisation or employer", "Check the applicable terms", "A separate qualification; confirm whether it is relevant and who pays"],
];

const QUESTIONS: string[] = [
  "Is the quoted flying rate per block hour or per airborne hour, and what is the difference on your fleet?",
  "Is instructor and briefing time inside that rate or billed separately?",
  "What is the rate for a repeat sortie, and who decides one is needed?",
  "How many aircraft are serviceable today, and how many students are on the roll?",
  "What happened to last year's intake, in months from joining to CPL issue?",
  "What is the refund position if I stop after ground school but before flying?",
  "Which costs on this page are not in your quote?",
];

export default function CplFeesPage() {
  return (
    <Layout>
      <Breadcrumb
        items={[
          { label: "Courses", href: "/courses/cpl" },
          { label: "CPL Training", href: "/courses/cpl" },
          { label: "Fees" },
        ]}
      />

      <main>
        <header className="py-10 md:py-14 bg-muted/30 border-b border-border">
          <div className="container mx-auto px-4 max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              CPL Fees in India: Every Component, and Who Actually Publishes a Price
            </h1>
            <p className="text-sm text-muted-foreground">
              Written by{" "}
              <Link to="/editorial-policy" className="underline hover:text-primary">
                Flying Star Aviator Academics Team
              </Link>{" "}
              &middot; Last updated <time dateTime={LAST_UPDATED}>{LAST_UPDATED_LABEL}</time>
            </p>
          </div>
        </header>

        <CitableAnswer
          heading="What does a CPL cost in India?"
          answer="There is no single official total for pilot training fees in India. DGCA requirements and charges are separate from prices set by ground schools and flying training organisations. Obtain current, itemised written quotes for each training stage, then compare aircraft, inclusions, exclusions, payment terms and refunds. This page does not present an unverified market-wide amount."
          lastUpdated={LAST_UPDATED}
        />

        <CitableTable
          heading="Pilot course fees in India: what you pay for and who sets it"
          intro="Pilot training fees in India depend on provider, route and what a quotation includes. Use this checklist to compare written quotes and identify charges that need to be confirmed separately."
          columns={["Component", "Who sets it", "Publicly published?", "What to check"]}
          rows={COMPONENTS}
          note={
            <>
              No market-wide total appears here because the page has not collected a
              comparable set of current provider quotes. Request separate itemised
              prices from each provider. For applicable government charges, consult
              the{" "}
              <Link to="/dgca" className="underline hover:text-primary">
                DGCA information pages
              </Link>{" "}
              and the official DGCA Pariksha portal. For a dated published-fee
              example, see the{" "}
              <Link to="/dgca/fto-ranking#igrua" className="underline hover:text-primary">
                IGRUA comparison
              </Link>
              ; it is not a complete budget or a price for other schools.
            </>
          }
          lastUpdated={LAST_UPDATED}
        />

        <section
          aria-labelledby="estimate-your-costs"
          className="container mx-auto max-w-3xl px-4 py-8"
        >
          <h2 id="estimate-your-costs" className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
            Estimate costs from your own quotations
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Once you have current quotes, the{" "}
            <Link to="/pilot-training/calculators" className="underline hover:text-primary">
              pilot-training cost calculator
            </Link>{" "}
            can add the amounts you enter, while the EMI calculator uses your own
            principal, rate and term assumptions. Neither tool estimates FTO
            prices, lender eligibility or an approved loan offer.
          </p>
        </section>

        <section
          aria-labelledby="government-charges"
          className="container mx-auto max-w-3xl px-4 py-10"
        >
          <h2 id="government-charges" className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
            Government examination charges are separate from training fees
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            A DGCA examination charge is not a CPL ground-class fee or an FTO flying-training quote.
            Check the current charge and instructions on the{" "}
            <a
              href="https://pariksha.dgca.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-primary"
            >
              official DGCA Pariksha portal
            </a>{" "}
            when planning or booking an examination. Ask the ground school and FTO for separate,
            itemised written quotations so that government examination charges are not confused
            with provider-set training costs.
          </p>
        </section>

        <article>
          <div className="container mx-auto px-4 max-w-3xl py-12 space-y-14">
            <section aria-labelledby="why-no-number">
              <h2 id="why-no-number" className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                Why this page does not give you a total
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                A total depends on the route, provider, aircraft, training progress and
                what each quote includes. Without a current, comparable set of itemised
                quotes, a single figure or range could give a misleading impression of
                what an individual candidate will pay.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                The more useful thing to carry into a conversation with a flying school is
                the component list above and the questions below. They convert a quote
                into something you can compare against another quote.
              </p>
            </section>

            <section aria-labelledby="questions">
              <h2 id="questions" className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                Seven questions that make two quotes comparable
              </h2>
              <ol className="space-y-3 list-decimal pl-5 text-muted-foreground leading-relaxed">
                {QUESTIONS.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                The last question is the one that most often changes a decision, and it is
                the one least often asked.
              </p>
            </section>

            <section aria-labelledby="sequence">
              <h2 id="sequence" className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                The order that protects your money
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Confirm the applicable medical requirement and current DGCA process early
                enough to inform your plan. Ground-class fees and aircraft-training
                quotes are separate; check each provider's terms and avoid committing a
                non-refundable payment until you understand the relevant requirements.
                Confirm the order of examination and training steps against current DGCA
                instructions.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Flying Star Aviator is a ground school in
                Dwarka, New Delhi. It does not operate aircraft, and it does not quote for
                flying hours; those come from the FTO you choose.
              </p>
            </section>

            <section aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                Frequently asked questions
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((f, i) => (
                  <AccordionItem key={f.q} value={`item-${i}`}>
                    <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>

            <section aria-labelledby="related">
              <h2 id="related" className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                Related
              </h2>
              <ul className="space-y-2 list-disc pl-5 text-muted-foreground">
                <li>
                  <Link to="/courses/cpl" className="underline hover:text-primary">
                    The CPL course and what it covers
                  </Link>
                </li>
                <li>
                  <Link to="/dgca/medical" className="underline hover:text-primary">
                    Class 1 and Class 2 medical requirements
                  </Link>
                </li>
                <li>
                  <Link to="/dgca/computer-number" className="underline hover:text-primary">
                    Getting a DGCA computer number
                  </Link>
                </li>
                <li>
                  <Link to="/blog/hidden-costs-of-pilot-training-india" className="underline hover:text-primary">
                    Hidden costs to check in a pilot-training quote
                  </Link>
                </li>
                <li>
                  <Link to="/pilot-training/calculators" className="underline hover:text-primary">
                    Estimate training costs and loan EMI from your own assumptions
                  </Link>
                </li>
                <li>
                  <Link to="/apply" className="underline hover:text-primary">
                    Talk it through with the academics team
                  </Link>
                </li>
              </ul>
            </section>
          </div>
        </article>
      </main>
    </Layout>
  );
}
