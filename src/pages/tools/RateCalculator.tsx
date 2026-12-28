import React, { useMemo, useState } from "react";
import { useSeo, useJsonLd, absoluteUrl } from "@/lib/seo";
import {
  calculateFederalIncomeTax,
  STANDARD_DEDUCTION,
} from "@/lib/tax-brackets";
import { computeSETax } from "@/lib/tax";
import {
  BylineLine,
  DataTable,
  FaqList,
  GuideSection,
  LeadAnswer,
  Methodology,
  MoneyField,
  RelatedLinks,
  ResultRow,
  formatMoney,
  formatMoneyWhole,
  useResultPulse,
  type GuideFaq,
} from "@/components/ToolGuide";

const FAQS: GuideFaq[] = [
  {
    q: "How do I calculate my freelance hourly rate?",
    a: "Start from the take-home pay you want, add business expenses, then gross up for self-employment and income tax to get required revenue. Divide by billable hours — the hours you can actually charge clients, not all working hours. For an $80,000 take-home target, $10,000 of expenses and 1,440 billable hours (30 a week, 48 weeks), required revenue is $118,782 and the rate is $82.49 an hour.",
  },
  {
    q: "What counts as billable hours?",
    a: "Only hours a client pays for. Marketing, proposals, invoicing, bookkeeping and learning are working hours but not billable ones, so a 40-hour week often holds 25–30 billable hours. Using 40 in this calculator understates the rate you need by a quarter or more.",
  },
  {
    q: "Does the rate include platform fees like Upwork or Fiverr?",
    a: "No. The result is the revenue that must reach you after platform fees. If a platform keeps a percentage, divide the rate by what you keep: at a 10% fee, $82.49 becomes $82.49 ÷ 0.90 = $91.66 an hour billed to the client. Fiverr's 20% seller fee means dividing by 0.80.",
  },
  {
    q: "Why is the required revenue so much higher than my target?",
    a: "Three layers sit between revenue and take-home: business expenses come off first, then self-employment tax (15.3% of 92.35% of profit), then federal income tax. In the default example, $118,782 of revenue leaves $80,000 after $10,000 of expenses, $15,370.34 of self-employment tax and $13,411.20 of income tax.",
  },
  {
    q: "What is not included in this estimate?",
    a: "State and local tax, health insurance premiums, retirement contributions, credits, itemized deductions and the qualified business income deduction. It assumes a single filer taking the 2026 standard deduction of $16,100 and no other income. Add premiums and retirement saving to your target take-home if you want the rate to fund them.",
  },
];

// Recomputed 2026-12-27 with the verified 2026 figures on this page:
// single filer, $10,000 of expenses, 30 billable hours a week,
// 4 weeks off (1,440 billable hours a year).
const RATE_ROWS: {
  target: number;
  gross: number;
  rate: number;
  seTax: number;
  fedTax: number;
}[] = [
  { target: 40000, gross: 60617, rate: 42.1, seTax: 7151.93, fedTax: 3464.9 },
  { target: 60000, gross: 88212, rate: 61.26, seTax: 11051.01, fedTax: 7161.04 },
  { target: 80000, gross: 118782, rate: 82.49, seTax: 15370.34, fedTax: 13411.2 },
  { target: 100000, gross: 149594, rate: 103.88, seTax: 19723.93, fedTax: 19869.57 },
  { target: 120000, gross: 181057, rate: 125.73, seTax: 24169.57, fedTax: 26887.3 },
];

function takeHomeForGross(gross: number, expenses: number): number {
  const profit = Math.max(0, gross - expenses);
  const se = computeSETax(profit, "single");
  const taxable = Math.max(
    0,
    profit - se.deductibleSETax - STANDARD_DEDUCTION["single"]
  );
  const fedTax = calculateFederalIncomeTax(taxable, "single");
  return profit - se.totalSETax - fedTax;
}

export default function RateCalculator() {
  useSeo({
    title: "Freelance Hourly Rate Calculator 2026 — Rate to Charge",
    description:
      "Work backwards from target take-home to your hourly rate after 2026 tax: an $80,000 target, $10,000 expenses and 1,440 billable hours needs $82.49 an hour.",
    path: "/tools/freelance-hourly-rate-calculator",
  });

  useJsonLd([
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Freelance Hourly Rate Calculator 2026",
      url: absoluteUrl("/tools/freelance-hourly-rate-calculator"),
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      description:
        "Calculate the hourly rate needed to reach a target take-home pay after 2026 federal taxes and expenses.",
    },
  ]);

  const [targetInput, setTargetInput] = useState("80000");
  const [expensesInput, setExpensesInput] = useState("10000");
  const [hoursInput, setHoursInput] = useState("30");
  const [weeksOffInput, setWeeksOffInput] = useState("4");

  const targetTakeHome = Math.max(0, parseFloat(targetInput) || 0);
  const expenses = Math.max(0, parseFloat(expensesInput) || 0);
  const hoursPerWeek = Math.max(0, parseFloat(hoursInput) || 0);
  const weeksOff = Math.max(0, parseFloat(weeksOffInput) || 0);

  const billableWeeks = Math.max(0, 52 - weeksOff);
  const totalBillableHours = billableWeeks * hoursPerWeek;

  const solved = useMemo(() => {
    if (targetTakeHome <= 0) {
      return { requiredGross: 0, reachable: true };
    }
    // Grow the upper bound until it covers the target, so large
    // expenses cannot silently cap the answer.
    let low = 0;
    let high = Math.max(targetTakeHome + expenses, 1);
    while (takeHomeForGross(high, expenses) < targetTakeHome) {
      high *= 2;
      if (high > 100000000) {
        return { requiredGross: high, reachable: false };
      }
    }
    for (let i = 0; i < 60; i++) {
      const mid = (low + high) / 2;
      if (takeHomeForGross(mid, expenses) < targetTakeHome) {
        low = mid;
      } else {
        high = mid;
      }
    }
    return { requiredGross: high, reachable: true };
  }, [targetTakeHome, expenses]);

  const requiredGross = solved.requiredGross;
  const hourlyRate =
    totalBillableHours > 0 ? requiredGross / totalBillableHours : 0;

  const profit = Math.max(0, requiredGross - expenses);
  const se = computeSETax(profit, "single");
  const taxableIncome = Math.max(
    0,
    profit - se.deductibleSETax - STANDARD_DEDUCTION["single"]
  );
  const fedTax = calculateFederalIncomeTax(taxableIncome, "single");
  const achievedTakeHome = profit - se.totalSETax - fedTax;

  const problem =
    weeksOff > 52
      ? "Weeks off cannot be more than 52 — enter 52 or fewer."
      : weeksOff === 52 || hoursPerWeek === 0
        ? "With no billable hours in the year, no hourly rate can reach the target. Enter billable hours above zero and fewer than 52 weeks off."
        : !solved.reachable
          ? "That target is not reachable at any realistic revenue level with these expenses. Lower the target or the expenses."
          : targetTakeHome === 0
            ? "Enter a target take-home above $0 to solve for a rate."
            : null;

  const pulsing = useResultPulse(Math.round(hourlyRate * 100));

  return (
    <main className="container mx-auto max-w-5xl flex-1 px-4 py-10 md:py-12">
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
        Freelance hourly rate calculator
      </h1>
      <LeadAnswer>
        To take home $80,000 after 2026 federal tax with $10,000 of
        business expenses, you need{" "}
        <strong className="font-medium text-foreground">$118,782</strong> of
        revenue. At 30 billable hours a week with 4 weeks off — 1,440
        billable hours a year — that is{" "}
        <strong className="font-medium text-foreground">$82.49 an hour</strong>.
        Enter your own target below.
      </LeadAnswer>
      <BylineLine />

      <div className="mt-10 rounded-lg border border-border">
        <div className="grid md:grid-cols-2">
          <div className="space-y-5 p-6">
            <h2 className="font-semibold tracking-tight">Your goals</h2>
            <MoneyField
              id="rate-target"
              label="Target annual take-home pay"
              value={targetInput}
              onChange={setTargetInput}
              hint="What you want left after expenses and federal tax. Add health premiums and retirement saving here if the rate must fund them."
            />
            <MoneyField
              id="rate-expenses"
              label="Expected annual business expenses"
              value={expensesInput}
              onChange={setExpensesInput}
            />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="rate-hours" className="text-sm font-medium">
                  Billable hours / week
                </label>
                <input
                  id="rate-hours"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  value={hoursInput}
                  onChange={(e) => setHoursInput(e.target.value)}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base tabular-nums shadow-sm transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 md:text-sm"
                />
                <p className="text-xs text-muted-foreground">
                  Only hours clients pay for.
                </p>
              </div>
              <div className="space-y-2">
                <label htmlFor="rate-weeks-off" className="text-sm font-medium">
                  Weeks off / year
                </label>
                <input
                  id="rate-weeks-off"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  max="52"
                  value={weeksOffInput}
                  onChange={(e) => setWeeksOffInput(e.target.value)}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base tabular-nums shadow-sm transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 md:text-sm"
                />
                <p className="text-xs text-muted-foreground">
                  Vacation, sick days and holidays.
                </p>
              </div>
            </div>
          </div>

          <div
            aria-live="polite"
            className={`border-t border-border p-6 transition-colors duration-500 md:border-l md:border-t-0 ${
              pulsing ? "bg-primary/10" : ""
            }`}
          >
            <h2 className="font-semibold tracking-tight">
              Required hourly rate
            </h2>
            {problem ? (
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {problem}
              </p>
            ) : (
              <>
                <p className="mt-4 text-5xl font-semibold tracking-tight tabular-nums">
                  {formatMoney(hourlyRate)}
                  <span className="text-xl font-medium text-muted-foreground">
                    /hr
                  </span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Based on{" "}
                  <span className="font-medium text-foreground tabular-nums">
                    {totalBillableHours.toLocaleString("en-US")}
                  </span>{" "}
                  billable hours a year ({hoursPerWeek} a week ×{" "}
                  {billableWeeks} weeks).
                </p>
                <dl className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
                  <ResultRow
                    label="Required gross revenue"
                    value={formatMoney(requiredGross)}
                  />
                  <ResultRow
                    label="Business expenses"
                    value={`-${formatMoney(expenses)}`}
                  />
                  <ResultRow
                    label="Self-employment tax"
                    value={`-${formatMoney(se.totalSETax)}`}
                  />
                  <ResultRow
                    label="Federal income tax"
                    value={`-${formatMoney(fedTax)}`}
                  />
                  <ResultRow
                    label="Take-home pay"
                    value={formatMoney(achievedTakeHome)}
                    strong
                  />
                </dl>
              </>
            )}
            <p className="mt-4 text-sm text-muted-foreground">
              Single filer, federal tax only, before any platform fee.
              Estimate, not tax advice.
            </p>
          </div>
        </div>
      </div>

      <GuideSection
        id="rate-table-heading"
        title="Required rate by take-home target"
        intro={
          <p>
            Same assumptions throughout: single filer, $10,000 of business
            expenses, 30 billable hours a week, 4 weeks off (1,440 billable
            hours), 2026 federal tax only, no platform fee. Fewer billable
            hours raise every rate in proportion — at 20 hours a week,
            multiply by 1.5.
          </p>
        }
      >
        <DataTable
          caption="Revenue and hourly rate needed for each take-home target. Revenue rounded to the nearest dollar."
          columns={[
            "Target take-home",
            "Required revenue",
            "Hourly rate",
            "Self-employment tax",
            "Federal income tax",
          ]}
          rows={RATE_ROWS.map((row) => [
            formatMoneyWhole(row.target),
            formatMoneyWhole(row.gross),
            `${formatMoney(row.rate)}/hr`,
            formatMoney(row.seTax),
            formatMoney(row.fedTax),
          ])}
        />
      </GuideSection>

      <GuideSection
        id="billable-hours-heading"
        title="Billable hours decide the rate"
        intro={
          <p>
            The tax math moves the answer by percent; billable hours move it
            by multiples. A freelancer who works 40 hours but bills 25 has
            1,200 billable hours in a 48-week year, not 1,920 — so the rate
            for the same $80,000 target is $98.98 an hour, not $61.87.
            Count a normal week honestly: client work you can invoice, minus
            sales calls, proposals, admin, bookkeeping and gaps between
            projects. Weeks off should include holidays and sick time, not
            just booked vacation.
          </p>
        }
      >
        <p className="max-w-3xl leading-relaxed text-muted-foreground">
          If your work comes through a platform, gross the rate up for its
          fee after using this calculator: divide by 0.90 for a 10% Upwork
          contract fee, or by 0.80 for Fiverr&rsquo;s 20% seller fee. The{" "}
          <a
            href="/tools/upwork-fee-and-tax-calculator"
            className="text-primary underline underline-offset-4 transition-opacity hover:opacity-80"
          >
            Upwork fee and tax calculator
          </a>{" "}
          and{" "}
          <a
            href="/tools/fiverr-fee-and-tax-calculator"
            className="text-primary underline underline-offset-4 transition-opacity hover:opacity-80"
          >
            Fiverr fee and tax calculator
          </a>{" "}
          run the fee-plus-tax math on annual earnings. For a one-off check
          of what a fee percentage leaves you — 10% of a quoted rate, or the
          share you keep after it — the{" "}
          <a
            href="https://wtkpro.site/tools/percentage-calc/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-4 transition-opacity hover:opacity-80"
          >
            percentage calculator on WebToolkit Pro
          </a>{" "}
          works it out in seconds.
        </p>
      </GuideSection>

      <Methodology
        items={[
          "The calculator solves backwards: it searches for the gross revenue whose take-home — after expenses, self-employment tax and federal income tax — equals your target, then divides by billable hours.",
          "Tax year 2026, single filer, standard deduction $16,100 (Rev. Proc. 2025-32), no other income. State and local tax, credits, itemized deductions, retirement contributions and the qualified business income deduction are excluded.",
          "Self-employment tax is 15.3% of 92.35% of net profit, Social Security part capped at the $184,500 wage base, plus 0.9% Additional Medicare Tax over $200,000. Half of the Social Security and Medicare parts is deducted before income tax.",
          "Platform fees are not deducted. The required revenue is what must reach you; divide the rate by the share you keep (for example 0.80 on Fiverr) to get the price clients see.",
          "If billable hours are zero, weeks off exceed 52, or the target cannot be reached, the calculator says so instead of printing a $0.00 rate.",
        ]}
        sources="IRS Rev. Proc. 2025-32 (2026 brackets and standard deduction); 2026 Schedule SE (92.35% base, $184,500 wage base, deductible half)."
      />

      <FaqList faqs={FAQS} />

      <RelatedLinks
        links={[
          {
            href: "/tools/1099-tax-calculator",
            label: "1099 tax calculator",
            description:
              "Tax and quarterly payments on the profit your rate produces.",
          },
          {
            href: "/tools/w2-vs-1099-calculator",
            label: "W-2 vs 1099 calculator",
            description:
              "Check a contract rate against the salary it has to replace, benefits included.",
          },
          {
            href: "/blog/how-much-to-save-for-taxes-5000-project",
            label: "How much should you set aside for taxes on a $5,000 project?",
          },
          {
            href: "/blog/track-business-expenses-freelancer",
            label: "How to track business expenses as a freelancer",
          },
          {
            href: "/blog/top-tax-write-offs-digital-marketers-2026",
            label: "Top tax write-offs for digital marketers in 2026",
          },
        ]}
      />
    </main>
  );
}
