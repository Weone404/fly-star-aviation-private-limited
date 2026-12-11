import { useState } from "react";
import { Link } from "react-router-dom";

import { Layout } from "@/components/layout/Layout";
import { Breadcrumb } from "@/components/ui/breadcrumb-nav";
import { calculateLoanEmi, sumTrainingCosts } from "@/lib/pilotTrainingCalculators";

const LAST_UPDATED = "2026-12-11";
const LAST_UPDATED_LABEL = "December 11, 2026";

const COST_FIELDS = [
  { key: "ground", label: "Ground-class fees" },
  { key: "flying", label: "FTO flying-training quote" },
  { key: "exams", label: "DGCA examination and licence charges" },
  { key: "medical", label: "Medical assessments" },
  { key: "travel", label: "Travel and accommodation" },
  { key: "other", label: "Other costs in your plan" },
] as const;

type CostField = (typeof COST_FIELDS)[number]["key"];
type ParsedNumber = { value?: number; invalid: boolean };

function parseNonNegative(value: string): ParsedNumber {
  if (value.trim() === "") return { invalid: false };

  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return { invalid: true };
  return { value: parsed, invalid: false };
}

function parsePositive(value: string): ParsedNumber {
  const parsed = parseNonNegative(value);
  if (parsed.value !== undefined && parsed.value <= 0) return { invalid: true };
  return parsed;
}

function parsePositiveInteger(value: string): ParsedNumber {
  const parsed = parsePositive(value);
  if (parsed.value !== undefined && !Number.isSafeInteger(parsed.value)) {
    return { invalid: true };
  }
  return parsed;
}

const formatRupees = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));

export default function PilotTrainingCalculators() {
  const [costInputs, setCostInputs] = useState<Record<CostField, string>>({
    ground: "",
    flying: "",
    exams: "",
    medical: "",
    travel: "",
    other: "",
  });
  const [principalInput, setPrincipalInput] = useState("");
  const [rateInput, setRateInput] = useState("");
  const [termInput, setTermInput] = useState("");

  const parsedCosts = COST_FIELDS.map(({ key }) => parseNonNegative(costInputs[key]));
  const hasInvalidCost = parsedCosts.some(({ invalid }) => invalid);
  const hasCostInput = parsedCosts.some(({ value }) => value !== undefined);
  const costTotal = hasInvalidCost
    ? null
    : sumTrainingCosts(parsedCosts.map(({ value }) => value ?? null));

  const principal = parsePositive(principalInput);
  const annualRate = parseNonNegative(rateInput);
  const termMonths = parsePositiveInteger(termInput);
  const loanInputsComplete =
    principal.value !== undefined &&
    annualRate.value !== undefined &&
    termMonths.value !== undefined;
  const hasInvalidLoanInput = principal.invalid || annualRate.invalid || termMonths.invalid;
  const emiEstimate =
    principal.value !== undefined &&
    annualRate.value !== undefined &&
    termMonths.value !== undefined &&
    !hasInvalidLoanInput
      ? calculateLoanEmi(principal.value, annualRate.value, termMonths.value)
      : null;

  return (
    <Layout>
      <Breadcrumb
        items={[
          { label: "Pilot Training", href: "/pilot-training" },
          { label: "Cost and EMI Calculators" },
        ]}
      />

      <main>
        <header className="border-b border-border bg-muted/30 py-10 md:py-14">
          <div className="container mx-auto max-w-3xl px-4">
            <h1 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Pilot Training Cost and EMI Calculators
            </h1>
            <p className="mb-3 text-muted-foreground leading-relaxed">
              Estimate a training budget and loan repayment using only the amounts,
              interest rate and term that you enter. These tools do not supply a
              provider quote, lender rate or DGCA charge.
            </p>
            <p className="text-sm text-muted-foreground">
              Prepared by{" "}
              <Link to="/editorial-policy" className="underline hover:text-primary">
                Flying Star Aviator Academics Team
              </Link>{" "}
              &middot; Last updated{" "}
              <time dateTime={LAST_UPDATED}>{LAST_UPDATED_LABEL}</time>
            </p>
          </div>
        </header>

        <section
          aria-labelledby="cost-calculator-heading"
          className="container mx-auto max-w-3xl px-4 py-10"
        >
          <h2 id="cost-calculator-heading" className="mb-3 text-2xl font-bold text-foreground">
            Pilot training cost calculator
          </h2>
          <p className="mb-6 leading-relaxed text-muted-foreground">
            Enter current written quotes or your own planning estimates in rupees.
            Blank categories are excluded from the total; they are not confirmed as
            zero-cost items.
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            {COST_FIELDS.map(({ key, label }) => {
              const parsed = parseNonNegative(costInputs[key]);
              const errorId = `cost-${key}-error`;
              return (
                <div key={key}>
                  <label htmlFor={`cost-${key}`} className="mb-2 block font-medium text-foreground">
                    {label} (INR)
                  </label>
                  <input
                    id={`cost-${key}`}
                    type="number"
                    min="0"
                    step="1000"
                    inputMode="decimal"
                    value={costInputs[key]}
                    onChange={(event) =>
                      setCostInputs((current) => ({ ...current, [key]: event.target.value }))
                    }
                    aria-invalid={parsed.invalid}
                    aria-describedby={parsed.invalid ? errorId : undefined}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground"
                  />
                  {parsed.invalid && (
                    <p id={errorId} className="mt-1 text-sm text-destructive" role="alert">
                      Enter a valid amount of zero or more.
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-lg border border-border bg-card p-5" aria-live="polite">
            <h3 className="font-semibold text-foreground">Estimated entered-cost total</h3>
            {hasInvalidCost ? (
              <p className="mt-2 text-muted-foreground">Correct the invalid amounts to see a total.</p>
            ) : costTotal !== null ? (
              <p className="mt-2 text-2xl font-bold text-primary">{formatRupees(costTotal)}</p>
            ) : hasCostInput ? (
              <p className="mt-2 text-muted-foreground" role="alert">
                This total is too large to calculate. Check the amounts entered.
              </p>
            ) : (
              <p className="mt-2 text-muted-foreground">Enter at least one cost estimate to calculate.</p>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            This is a planning aid, not a Flystar, flying-training organisation or
            regulator quotation. Use the{" "}
            <Link to="/courses/cpl/fees" className="underline hover:text-primary">
              CPL fee-component checklist
            </Link>{" "}
            to identify items to confirm with providers.
          </p>
        </section>

        <section
          aria-labelledby="emi-calculator-heading"
          className="border-y border-border bg-muted/30"
        >
          <div className="container mx-auto max-w-3xl px-4 py-10">
            <h2 id="emi-calculator-heading" className="mb-3 text-2xl font-bold text-foreground">
              Pilot training loan EMI calculator
            </h2>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              Enter a loan principal, nominal annual interest rate and repayment
              term. The estimate assumes a fixed rate and equal monthly payments,
              with the annual rate divided by 12.
            </p>

            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label htmlFor="loan-principal" className="mb-2 block font-medium text-foreground">
                  Loan principal (INR)
                </label>
                <input
                  id="loan-principal"
                  type="number"
                  min="0"
                  step="1000"
                  inputMode="decimal"
                  value={principalInput}
                  onChange={(event) => setPrincipalInput(event.target.value)}
                  aria-invalid={principal.invalid}
                  aria-describedby={principal.invalid ? "loan-principal-error" : undefined}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground"
                />
                {principal.invalid && (
                  <p id="loan-principal-error" className="mt-1 text-sm text-destructive" role="alert">
                    Enter a valid principal greater than zero.
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="annual-rate" className="mb-2 block font-medium text-foreground">
                  Nominal annual interest rate (%)
                </label>
                <input
                  id="annual-rate"
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  value={rateInput}
                  onChange={(event) => setRateInput(event.target.value)}
                  aria-invalid={annualRate.invalid}
                  aria-describedby={annualRate.invalid ? "annual-rate-error" : undefined}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground"
                />
                {annualRate.invalid && (
                  <p id="annual-rate-error" className="mt-1 text-sm text-destructive" role="alert">
                    Enter a valid rate of zero or more.
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="loan-term" className="mb-2 block font-medium text-foreground">
                  Repayment term (months)
                </label>
                <input
                  id="loan-term"
                  type="number"
                  min="1"
                  step="1"
                  inputMode="numeric"
                  value={termInput}
                  onChange={(event) => setTermInput(event.target.value)}
                  aria-invalid={termMonths.invalid}
                  aria-describedby={termMonths.invalid ? "loan-term-error" : undefined}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground"
                />
                {termMonths.invalid && (
                  <p id="loan-term-error" className="mt-1 text-sm text-destructive" role="alert">
                    Enter a whole number of months greater than zero.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-border bg-card p-5" aria-live="polite">
              {hasInvalidLoanInput ? (
                <p className="text-muted-foreground">Correct the invalid loan assumptions to calculate an estimate.</p>
              ) : emiEstimate ? (
                <dl className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <dt className="text-sm text-muted-foreground">Estimated monthly EMI</dt>
                    <dd className="mt-1 text-xl font-bold text-primary">
                      {formatRupees(emiEstimate.monthlyPayment)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Estimated total repayment</dt>
                    <dd className="mt-1 font-semibold text-foreground">
                      {formatRupees(emiEstimate.totalPayment)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Estimated interest</dt>
                    <dd className="mt-1 font-semibold text-foreground">
                      {formatRupees(emiEstimate.totalInterest)}
                    </dd>
                  </div>
                </dl>
              ) : loanInputsComplete ? (
                <p className="text-muted-foreground" role="alert">
                  These assumptions are outside the calculator&apos;s numeric range. Check the values entered.
                </p>
              ) : (
                <p className="text-muted-foreground">
                  Enter all three assumptions to estimate monthly repayment.
                </p>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              This estimate excludes lender fees, insurance, rate changes, taxes and
              other loan terms. It is not a loan offer or financial advice; confirm
              the repayment schedule and total cost directly with a lender.
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
