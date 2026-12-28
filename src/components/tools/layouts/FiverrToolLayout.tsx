import React, { useState } from "react";
import { Copy } from "lucide-react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import QuarterlyPlanner from "@/components/QuarterlyPlanner";
import { useSeo, useJsonLd, absoluteUrl } from "@/lib/seo";
import {
  calculateFederalIncomeTax,
  STANDARD_DEDUCTION,
  type FilingStatus,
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

const FIVERR_FEE_RATE = 0.2;

const FAQS: GuideFaq[] = [
  {
    q: "What fee does Fiverr charge sellers in 2026?",
    a: "Fiverr keeps 20% of the order amount and credits the seller 80%. That seller fee is separate from the service fee buyers pay on top of the order price, which is not your income and not your deduction. This calculator deducts the 20% seller fee before figuring tax.",
  },
  {
    q: "Is Fiverr's 20% fee tax-deductible?",
    a: "Yes. It is a business expense (Schedule C, commissions and fees), so self-employment and income tax apply to profit after the fee. On $50,000 of annual orders, the $10,000 fee comes off first and tax is figured on the remaining $40,000, minus any other expenses.",
  },
  {
    q: "Do I report the full order amount or the 80% Fiverr paid me?",
    a: "Report the full order amount as income, then deduct Fiverr's 20% fee and your other business expenses. Reporting only the payout understates income and expenses and will not match the gross figure on any Form 1099-K you receive.",
  },
  {
    q: "When does Fiverr send a Form 1099-K?",
    a: "For 2026, a payment platform must issue Form 1099-K only when it paid you more than $20,000 and more than 200 transactions in the year — both conditions, per platform. Some states set lower thresholds. Income below the threshold is still taxable whether or not a form arrives.",
  },
  {
    q: "How much of a Fiverr order do I actually keep?",
    a: "At $50,000 of annual orders with no other expenses or income, a single filer keeps $32,067.29 — about 64.1% of the order total — after the $10,000 Fiverr fee, $5,651.82 of self-employment tax and $2,280.89 of federal income tax. The share kept falls as income rises into higher brackets, and rises if you have deductible expenses.",
  },
];

// Recomputed 2026-12-27: single filer, 20% seller fee, no other
// expenses or income, 2026 federal figures.
const WORKED_ROWS: {
  gross: number;
  fee: number;
  profit: number;
  seTax: number;
  fedTax: number;
  takeHome: number;
}[] = [
  { gross: 10000, fee: 2000, profit: 8000, seTax: 1130.36, fedTax: 0, takeHome: 6869.64 },
  { gross: 50000, fee: 10000, profit: 40000, seTax: 5651.82, fedTax: 2280.89, takeHome: 32067.29 },
  { gross: 100000, fee: 20000, profit: 80000, seTax: 11303.64, fedTax: 7526.6, takeHome: 61169.76 },
];

export default function FiverrToolLayout() {
  useSeo({
    title: "Fiverr Fee and Tax Calculator 2026 — Take-Home After 20%",
    description:
      "Fiverr take-home after the 20% seller fee and 2026 federal tax: $50,000 of annual orders keeps $32,067.29 after self-employment and income tax.",
    path: "/tools/fiverr-fee-and-tax-calculator",
  });

  useJsonLd([
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Fiverr Fee and Tax Calculator 2026",
      url: absoluteUrl("/tools/fiverr-fee-and-tax-calculator"),
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      description:
        "Calculate annual take-home pay after Fiverr's 20% seller fee and 2026 federal self-employment tax.",
    },
  ]);

  const { toast } = useToast();

  const [grossInput, setGrossInput] = useState("50000");
  const [expensesInput, setExpensesInput] = useState("0");
  const [otherIncomeInput, setOtherIncomeInput] = useState("0");
  const [filingStatus, setFilingStatus] = useState<FilingStatus>("single");

  const gross = Math.max(0, parseFloat(grossInput) || 0);
  const expenses = Math.max(0, parseFloat(expensesInput) || 0);
  const otherIncome = Math.max(0, parseFloat(otherIncomeInput) || 0);

  const platformFee = gross * FIVERR_FEE_RATE;
  const profit = Math.max(0, gross - platformFee - expenses);

  const taxStatus =
    filingStatus === "married_jointly"
      ? "mfj"
      : filingStatus === "married_separately"
        ? "mfs"
        : filingStatus === "head_of_household"
          ? "hoh"
          : "single";
  // Other income is treated as wages for the Social Security wage base
  // and Additional Medicare threshold, and stacked under the Fiverr
  // profit for income tax; only the extra income tax caused by the
  // Fiverr profit is charged against it.
  const se = computeSETax(profit, taxStatus, otherIncome);
  const standardDeduction = STANDARD_DEDUCTION[filingStatus];
  const fedTaxTotal = calculateFederalIncomeTax(
    Math.max(0, profit + otherIncome - se.deductibleSETax - standardDeduction),
    filingStatus
  );
  const fedTaxOnOtherIncome = calculateFederalIncomeTax(
    Math.max(0, otherIncome - standardDeduction),
    filingStatus
  );
  const fedTax = Math.max(0, fedTaxTotal - fedTaxOnOtherIncome);

  const totalTax = se.totalSETax + fedTax;
  const takeHome = gross - platformFee - expenses - totalTax;
  const effectiveRate = profit > 0 ? (totalTax / profit) * 100 : 0;
  const pulsing = useResultPulse(Math.round(takeHome * 100));

  const handleCopySummary = () => {
    const summary = [
      `Fiverr annual estimate: ${formatMoney(gross)} of orders, 20% seller fee (${formatMoney(platformFee)}), ${formatMoney(expenses)} expenses.`,
      `Net profit: ${formatMoney(profit)}`,
      `Self-employment tax: ${formatMoney(se.totalSETax)}`,
      `Federal income tax on this income: ${formatMoney(fedTax)}`,
      `Take-home: ${formatMoney(takeHome)}`,
      "2026 federal estimate, not tax advice.",
    ].join("\n");
    navigator.clipboard.writeText(summary);
    toast({ title: "Copied to clipboard" });
  };

  return (
    <main className="container mx-auto max-w-5xl flex-1 px-4 py-10 md:py-12">
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
        Fiverr fee and tax calculator
      </h1>
      <LeadAnswer>
        Fiverr keeps 20% of every order, and tax then applies to what is
        left. At $50,000 of annual orders with no other expenses or
        income, a single filer keeps{" "}
        <strong className="font-medium text-foreground">$32,067.29</strong>{" "}
        after the $10,000 fee, $5,651.82 of self-employment tax and
        $2,280.89 of federal income tax — about 64.1% of the order total.
        Enter your annual figures below.
      </LeadAnswer>
      <BylineLine />

      <div className="mt-10 rounded-lg border border-border">
        <div className="grid md:grid-cols-2">
          <div className="space-y-5 p-6">
            <h2 className="font-semibold tracking-tight">Annual figures</h2>
            <MoneyField
              id="fiverr-gross"
              label="Gross annual orders through Fiverr"
              value={grossInput}
              onChange={setGrossInput}
              hint="The full order amount for the year, before Fiverr's 20% seller fee."
            />
            <MoneyField
              id="fiverr-expenses"
              label="Other deductible business expenses"
              value={expensesInput}
              onChange={setExpensesInput}
              hint="Software, equipment, home office — not the Fiverr fee, which is already deducted."
            />
            <MoneyField
              id="fiverr-other-income"
              label="Other income or W-2 wages (optional)"
              value={otherIncomeInput}
              onChange={setOtherIncomeInput}
              hint="Stacked under your Fiverr profit for tax brackets and the Social Security wage base."
            />
            <div className="space-y-2">
              <Label htmlFor="fiverr-filing-status">Filing status</Label>
              <Select
                value={filingStatus}
                onValueChange={(val: FilingStatus) => setFilingStatus(val)}
              >
                <SelectTrigger
                  id="fiverr-filing-status"
                  className="transition-shadow focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Single</SelectItem>
                  <SelectItem value="married_jointly">
                    Married filing jointly
                  </SelectItem>
                  <SelectItem value="married_separately">
                    Married filing separately
                  </SelectItem>
                  <SelectItem value="head_of_household">
                    Head of household
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div
            aria-live="polite"
            className={`border-t border-border p-6 transition-colors duration-500 md:border-l md:border-t-0 ${
              pulsing ? "bg-primary/10" : ""
            }`}
          >
            <h2 className="font-semibold tracking-tight">Take-home pay</h2>
            <p className="mt-4 text-5xl font-semibold tracking-tight tabular-nums">
              {formatMoney(takeHome)}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Effective federal tax rate{" "}
              <span className="font-medium text-foreground tabular-nums">
                {effectiveRate.toFixed(1)}%
              </span>{" "}
              of net profit.
            </p>
            <dl className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
              <ResultRow label="Gross orders" value={formatMoney(gross)} />
              <ResultRow
                label="Fiverr seller fee (20%)"
                value={`-${formatMoney(platformFee)}`}
              />
              <ResultRow
                label="Business expenses"
                value={`-${formatMoney(expenses)}`}
              />
              <ResultRow label="Net profit" value={formatMoney(profit)} />
              <ResultRow
                label="Self-employment tax"
                value={`-${formatMoney(se.totalSETax)}`}
              />
              <ResultRow
                label="Federal income tax on this income"
                value={`-${formatMoney(fedTax)}`}
              />
              <ResultRow
                label="Take-home pay"
                value={formatMoney(takeHome)}
                strong
              />
            </dl>
            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                Federal estimate only. Not tax advice.
              </p>
              <Button
                variant="outline"
                onClick={handleCopySummary}
                className="transition-transform duration-150 ease-out active:scale-[0.97]"
              >
                <Copy className="mr-2 h-4 w-4" />
                Copy summary
              </Button>
            </div>
          </div>
        </div>
      </div>

      <GuideSection
        id="fiverr-table-heading"
        title="Fee and tax at $10,000, $50,000 and $100,000"
        intro={
          <p>
            Single filer, 20% seller fee, no other expenses or income, 2026
            federal tax. At $10,000 of orders the standard deduction covers
            the profit, so federal income tax is $0 and only
            self-employment tax applies — that changes as soon as you have
            other income filling the deduction.
          </p>
        }
      >
        <DataTable
          caption="Annual Fiverr orders after the 20% seller fee and 2026 federal tax."
          columns={[
            "Gross orders",
            "Fee (20%)",
            "Net profit",
            "Self-employment tax",
            "Income tax",
            "Take-home",
          ]}
          rows={WORKED_ROWS.map((row) => [
            formatMoneyWhole(row.gross),
            `-${formatMoneyWhole(row.fee)}`,
            formatMoneyWhole(row.profit),
            `-${formatMoney(row.seTax)}`,
            `-${formatMoney(row.fedTax)}`,
            formatMoney(row.takeHome),
          ])}
        />
      </GuideSection>

      <div className="border-t border-border py-10">
        <QuarterlyPlanner />
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          The planner is a separate annual estimate: enter your net profit
          (after the Fiverr fee and expenses) as projected self-employment
          income to split the tax into quarterly payment dates.
        </p>
      </div>

      <Methodology
        items={[
          "Annual framing: tax brackets and the standard deduction are annual, so this calculator takes a full year of Fiverr orders, not a single gig. A per-order figure would wrongly give every order its own standard deduction.",
          "Fiverr seller fee: 20% of the order amount, seller credited 80% (Fiverr payment terms, checked December 27, 2026). The separate buyer service fee is not your income or deduction. The seller fee is deducted as a business expense before tax.",
          "Self-employment tax: 15.3% of 92.35% of net profit, Social Security part capped at the $184,500 wage base combined with other wages, plus 0.9% Additional Medicare Tax over $200,000 single / $250,000 joint / $125,000 married filing separately. No SE tax if 92.35% of profit is under $400. Half of the Social Security and Medicare parts is deducted before income tax.",
          "Income tax: 2026 brackets and standard deduction for your filing status (Rev. Proc. 2025-32). Other income is stacked first, so the income tax shown is the extra tax caused by the Fiverr profit; other income is treated as wages for the wage base, which is an approximation if it is not wage income.",
          "Excluded: state and local tax, credits, itemized deductions, retirement contributions, health-insurance deduction and the qualified business income deduction.",
        ]}
        sources="Fiverr payment terms of service (20% seller fee, 80% credited); IRS Rev. Proc. 2025-32; 2026 Schedule SE; IRS Form 1099-K guidance (more than $20,000 and more than 200 transactions per platform for 2026)."
      />

      <FaqList faqs={FAQS} />

      <RelatedLinks
        links={[
          {
            href: "/blog/upwork-vs-fiverr-fees-us-developers-2026",
            label: "Upwork vs. Fiverr fees: which is better for US developers in 2026?",
          },
          {
            href: "/tools/upwork-fee-and-tax-calculator",
            label: "Upwork fee and tax calculator",
            description:
              "The same annual math with Upwork's 0–15% per-contract fee.",
          },
          {
            href: "/tools/1099-tax-calculator",
            label: "1099 tax calculator",
            description:
              "Self-employment tax, income tax and quarterly payments on any 1099 income.",
          },
          {
            href: "/tools/freelance-hourly-rate-calculator",
            label: "Freelance hourly rate calculator",
            description:
              "Work backwards from a take-home target to the rate that covers tax, expenses and Fiverr's 20% fee.",
          },
          {
            href: "/blog/1099-nec-vs-1099-k-2026",
            label: "1099-NEC vs. 1099-K: what freelancers need to know in 2026",
          },
          {
            href: "/blog/track-business-expenses-freelancer",
            label: "How to track business expenses as a freelancer",
          },
        ]}
      />
    </main>
  );
}
