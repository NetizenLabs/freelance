import React from "react";
import { Link } from "wouter";
import { ChevronDown } from "lucide-react";

// Shared, visible enrichment content for the homepage and the 1099 tool
// page. The same FAQ strings are mirrored in vite-plugin-prerender.ts so
// crawler text, FAQ schema and visible UI match exactly.

export interface Faq {
  q: string;
  a: string;
}

export const SE_FAQ: Faq = {
  q: "How much self-employment tax do freelancers pay in 2026?",
  a: "15.3% of 92.35% of your net profit: 12.4% for Social Security (only on combined wages and self-employment earnings up to the 2026 wage base of $184,500) plus 2.9% for Medicare with no cap. On $60,000 of net profit that is $60,000 × 92.35% × 15.3% = $8,477.73, before income tax. Half of SE tax is deductible when figuring adjusted gross income.",
};

export const QUARTERLY_FAQ: Faq = {
  q: "When are quarterly estimated taxes due for 2026?",
  a: "April 15, June 15 and September 15, 2026, and January 15, 2027. You generally avoid an underpayment penalty by prepaying the smaller of 90% of your 2026 tax or 100% of your 2025 tax (110% if your 2025 adjusted gross income was over $150,000), split across the four due dates.",
};

export const MISC_FAQ: Faq = {
  q: "Is a 1099-MISC taxed differently from a 1099-NEC?",
  a: "No. Since 2020, nonemployee compensation is reported on Form 1099-NEC \u2014 for 2026 payments the reporting threshold is $2,000 or more, up from $600 \u2014 and Form 1099-MISC now covers other payments such as rent and royalties. Whichever form you receive, the tax is the same: self-employment tax of 15.3% on 92.35% of net profit, plus federal income tax. Income is taxable whether or not a form arrives.",
};

export const TEXAS_FAQ: Faq = {
  q: "Do Texas freelancers pay state income tax on 1099 income?",
  a: "No. Texas has no state income tax, so a Texas freelancer owes federal income tax and self-employment tax only. The four federal quarterly estimated-tax due dates still apply.",
};

export const SET_ASIDE_FAQ: Faq = {
  q: "How much should I set aside from each 1099 payment?",
  a: "Until you know your tax bracket, setting aside roughly 25–30% of net profit is a common rule of thumb. On $60,000 of net profit, self-employment tax alone is $8,477.73 (about 14.13%), and federal income tax comes on top of that.",
};

export const DEPENDENTS_FAQ: Faq = {
  q: "How do dependents affect tax on 1099 income?",
  a: "Dependents do not change self-employment tax or your standard deduction for your filing status, but they can reduce federal income tax through credits. For 2026 the child tax credit is up to $2,200 per qualifying child under 17 (up to $1,700 of it refundable), and the credit for other dependents is up to $500 per dependent; both phase out above $200,000 of modified AGI ($400,000 married filing jointly). If you qualify as head of household, the 2026 standard deduction is $24,150 instead of $16,100 single. This calculator does not apply credits, so subtract any credit you qualify for from its income-tax estimate.",
};

export const HOME_FAQS: Faq[] = [SE_FAQ, QUARTERLY_FAQ, MISC_FAQ, TEXAS_FAQ];
export const TOOL_1099_FAQS: Faq[] = [SE_FAQ, SET_ASIDE_FAQ, QUARTERLY_FAQ, MISC_FAQ, TEXAS_FAQ, DEPENDENTS_FAQ];

export const QUARTER_DATES = [
  { label: "Q1", date: "Apr 15, 2026", iso: "2026-04-15" },
  { label: "Q2", date: "Jun 15, 2026", iso: "2026-06-15" },
  { label: "Q3", date: "Sep 15, 2026", iso: "2026-09-15" },
  { label: "Q4", date: "Jan 15, 2027", iso: "2027-01-15" },
];

/**
 * Split an annual total into four quarterly payments that sum exactly
 * to the displayed (cent-rounded) total: the first three quarters are
 * the rounded quarter, the last absorbs any cent difference.
 */
export function quarterlySplit(total: number): number[] {
  const totalCents = Math.round(total * 100);
  const quarterCents = Math.round(totalCents / 4);
  return [
    quarterCents / 100,
    quarterCents / 100,
    quarterCents / 100,
    (totalCents - quarterCents * 3) / 100,
  ];
}

export function money(val: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(val);
}

const TABLE_ROWS: { profit: number; seTax: number }[] = [
  { profit: 1000, seTax: 141.3 },
  { profit: 5000, seTax: 706.48 },
  { profit: 10000, seTax: 1412.96 },
  { profit: 25000, seTax: 3532.39 },
  { profit: 50000, seTax: 7064.78 },
  { profit: 60000, seTax: 8477.73 },
  { profit: 100000, seTax: 14129.55 },
];

export function RateAndTableSection() {
  const max = TABLE_ROWS[TABLE_ROWS.length - 1].seTax;
  return (
    <section aria-labelledby="tax-rate-heading" className="py-12 border-t border-border">
      <h2 id="tax-rate-heading" className="text-2xl font-semibold tracking-tight mb-4">
        The 1099 tax rate, in one line
      </h2>
      <p className="text-muted-foreground leading-relaxed max-w-3xl mb-4">
        The 1099 tax rate for self-employment tax is{" "}
        <strong className="text-foreground font-medium">
          15.3% of 92.35% of your net profit
        </strong>{" "}
        — about 14.13% of profit below the 2026 Social Security wage base of
        $184,500 — plus federal income tax on top. The 15.3% is 12.4% for
        Social Security (capped at the wage base) and 2.9% for Medicare (no
        cap). Half of the self-employment tax is deductible when you figure
        adjusted gross income.
      </p>
      <h3 className="text-lg font-semibold tracking-tight mt-8 mb-3">
        How much tax on 1099 income, by profit level
      </h3>
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm tabular-nums">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left">
              <th scope="col" className="px-4 py-3 font-medium">Net profit</th>
              <th scope="col" className="px-4 py-3 font-medium">Self-employment tax</th>
              <th scope="col" className="px-4 py-3 font-medium hidden sm:table-cell">Scale</th>
              <th scope="col" className="px-4 py-3 font-medium">
                Set aside (rule of thumb, 25–30%)
              </th>
            </tr>
          </thead>
          <tbody>
            {TABLE_ROWS.map((row) => (
              <tr
                key={row.profit}
                className={`border-b border-border last:border-0 ${
                  row.profit === 60000 ? "bg-primary/5" : ""
                }`}
              >
                <td className="px-4 py-3">{money(row.profit)}</td>
                <td className="px-4 py-3 font-medium">{money(row.seTax)}</td>
                <td className="px-4 py-3 hidden sm:table-cell w-40">
                  <div
                    aria-hidden="true"
                    className={`h-2 rounded-sm ${
                      row.profit === 60000 ? "bg-primary" : "bg-muted-foreground/40"
                    }`}
                    style={{ width: `${Math.max(2, (row.seTax / max) * 100)}%` }}
                  />
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {money(row.profit * 0.25)} – {money(row.profit * 0.3)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed mt-4 max-w-3xl">
        The self-employment tax column is exact arithmetic: net profit ×
        92.35% × 15.3%, before income tax. The set-aside column is only a
        rule of thumb until you know your bracket — federal income tax
        varies with filing status, deductions and other income, and state
        tax is not included.
      </p>
    </section>
  );
}

export function TexasNote() {
  return (
    <section aria-labelledby="texas-heading" className="py-12 border-t border-border">
      <h2 id="texas-heading" className="text-2xl font-semibold tracking-tight mb-4">
        Texas: federal tax only
      </h2>
      <p className="text-muted-foreground leading-relaxed max-w-3xl">
        Texas has no state income tax, so if you freelance from Texas the
        calculator above is the whole picture: federal income tax plus
        self-employment tax, paid across the four federal quarterly due
        dates. Our guide walks through the Texas specifics:{" "}
        <Link
          href="/blog/how-to-pay-quarterly-taxes-texas"
          className="text-primary underline underline-offset-4 hover:opacity-80"
        >
          How to pay quarterly estimated taxes in Texas
        </Link>
        .
      </p>
    </section>
  );
}

export function EstimatedTaxSection() {
  const today = new Date();
  const nextIdx = QUARTER_DATES.findIndex((q) => new Date(q.iso + "T23:59:59") >= today);
  return (
    <section aria-labelledby="estimated-heading" className="py-12 border-t border-border">
      <h2 id="estimated-heading" className="text-2xl font-semibold tracking-tight mb-4">
        1099 estimated tax: what to pay each quarter
      </h2>
      <p className="text-muted-foreground leading-relaxed max-w-3xl mb-6">
        Because 1099 income has no withholding, you prepay estimated tax
        four times a year. You generally avoid an underpayment penalty by
        prepaying the smaller of 90% of your 2026 tax or 100% of your 2025
        tax — 110% if your 2025 adjusted gross income was over $150,000 —
        split across the four due dates.
      </p>
      <ol className="grid grid-cols-2 md:grid-cols-4 border border-border rounded-lg overflow-hidden divide-x divide-border">
        {QUARTER_DATES.map((q, i) => (
          <li
            key={q.label}
            className={`px-4 py-4 ${i === nextIdx ? "bg-primary/5" : ""} ${
              i >= 2 ? "border-t border-border md:border-t-0" : ""
            }`}
          >
            <div className="text-sm text-muted-foreground">
              {q.label}
              {i === nextIdx ? (
                <span className="text-primary font-medium"> · next payment</span>
              ) : null}
            </div>
            <div className="font-medium tabular-nums mt-1">{q.date}</div>
          </li>
        ))}
      </ol>
      <p className="text-sm text-muted-foreground leading-relaxed mt-4 max-w-3xl">
        Related reading:{" "}
        <Link
          href="/blog/safe-harbor-rules-high-income-freelancers-2026"
          className="text-primary underline underline-offset-4 hover:opacity-80"
        >
          Estimated tax safe harbor rules
        </Link>{" "}
        and{" "}
        <Link
          href="/blog/1099-nec-vs-1099-k-2026"
          className="text-primary underline underline-offset-4 hover:opacity-80"
        >
          1099-NEC vs 1099-K
        </Link>
        .
      </p>
    </section>
  );
}

export function DependentsSection() {
  return (
    <section aria-labelledby="dependents-heading" className="py-12 border-t border-border">
      <h2 id="dependents-heading" className="text-2xl font-semibold tracking-tight mb-4">
        1099 income with dependents
      </h2>
      <p className="text-muted-foreground leading-relaxed max-w-3xl mb-4">
        Using a 1099 tax calculator with dependents in the picture: the
        self-employment tax above does not change — it is 15.3% of 92.35%
        of net profit whatever your family size — and there is no extra
        standard deduction per dependent. Dependents help on the
        income-tax side, through credits and possibly your filing status.
      </p>
      <div className="overflow-x-auto rounded-lg border border-border max-w-3xl">
        <table className="w-full text-sm tabular-nums">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left">
              <th scope="col" className="px-4 py-3 font-medium">2026 item</th>
              <th scope="col" className="px-4 py-3 font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-border">
              <td className="px-4 py-3">Child tax credit, per qualifying child under 17</td>
              <td className="px-4 py-3 font-medium">up to $2,200</td>
            </tr>
            <tr className="border-b border-border">
              <td className="px-4 py-3">Refundable part of the child tax credit</td>
              <td className="px-4 py-3 font-medium">up to $1,700</td>
            </tr>
            <tr className="border-b border-border">
              <td className="px-4 py-3">Credit for other dependents, per dependent</td>
              <td className="px-4 py-3 font-medium">up to $500</td>
            </tr>
            <tr className="border-b border-border">
              <td className="px-4 py-3">Standard deduction, head of household</td>
              <td className="px-4 py-3 font-medium">$24,150</td>
            </tr>
            <tr>
              <td className="px-4 py-3">Standard deduction, single (for comparison)</td>
              <td className="px-4 py-3 font-medium">$16,100</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed mt-4 max-w-3xl">
        The child tax credit and credit for other dependents phase out
        above $200,000 of modified adjusted gross income ($400,000 married
        filing jointly), and eligibility rules apply (age, Social Security
        number, residency and support tests — see IRS Schedule 8812). This
        calculator does not apply credits: estimate your tax above, then
        subtract any credit you qualify for from the income-tax part.
        Figures: IRS Rev. Proc. 2025-32 (2026 child tax credit and
        standard deduction) and 2026 Schedule 8812 (Form 1040).
      </p>
    </section>
  );
}

export function FaqSection({ faqs }: { faqs: Faq[] }) {
  return (
    <section aria-labelledby="faq-heading" className="py-12 border-t border-border">
      <h2 id="faq-heading" className="text-2xl font-semibold tracking-tight mb-6">
        Frequently asked questions
      </h2>
      <div className="divide-y divide-border border-y border-border">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-1 py-4 font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <p className="max-w-3xl px-1 pb-5 leading-relaxed text-muted-foreground">
              {f.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

