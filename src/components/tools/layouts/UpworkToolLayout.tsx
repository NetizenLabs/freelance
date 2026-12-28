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
import { Slider } from "@/components/ui/slider";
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

const FAQS: GuideFaq[] = [
  {
    q: "What is Upwork's freelancer service fee in 2026?",
    a: "Since May 2025 the fee is variable, between 0% and 15% per contract. The rate for a contract is shown when you send a proposal or accept an offer, and it stays locked for that contract. It is not a flat 10% on new contracts, so enter your own contract's rate in this calculator — 10% is only the starting value.",
  },
  {
    q: "Are Upwork fees tax-deductible?",
    a: "Yes. The service fee is a business expense (Schedule C, commissions and fees), so you are taxed on profit after the fee, not on the gross amount the client paid. On $50,000 of gross earnings at a 10% fee, the $5,000 fee comes off before self-employment and income tax are figured.",
  },
  {
    q: "Do I report the gross amount or what Upwork paid me?",
    a: "Report the gross amount as income, then deduct the Upwork fee and your other business expenses. Reporting only the net payout understates both income and expenses and will not match the gross figure on any Form 1099-K you receive.",
  },
  {
    q: "When does Upwork send a Form 1099-K?",
    a: "For 2026, a payment platform must issue Form 1099-K only when it paid you more than $20,000 and more than 200 transactions in the year — both conditions, per platform. Some states set lower thresholds. Income below the threshold is still taxable whether or not a form arrives.",
  },
  {
    q: "How much should I set aside from Upwork earnings for tax?",
    a: "It depends on your total annual profit and other income, which is why this calculator works on annual figures. At $50,000 of gross earnings, a 10% fee and no other income or expenses, federal tax is $9,196.80 on $45,000 of profit — about 20.4% of profit, or 18.4% of the gross amount. The quarterly planner below splits an annual estimate into payment dates.",
  },
];

// Recomputed 2026-12-27: single filer, 10% contract fee, no other
// expenses or income, 2026 federal figures.
const WORKED_ROWS: {
  gross: number;
  fee: number;
  profit: number;
  seTax: number;
  fedTax: number;
  takeHome: number;
}[] = [
  { gross: 10000, fee: 1000, profit: 9000, seTax: 1271.66, fedTax: 0, takeHome: 7728.34 },
  { gross: 50000, fee: 5000, profit: 45000, seTax: 6358.3, fedTax: 2838.5, takeHome: 35803.2 },
  { gross: 100000, fee: 10000, profit: 90000, seTax: 12716.6, fedTax: 9571.17, takeHome: 67712.23 },
];

export default function UpworkToolLayout() {
  useSeo({
    title: "Upwork Fee and Tax Calculator 2026 — Take-Home After Fees",
    description:
      "Upwork take-home after your contract fee (0–15%) and 2026 federal tax: $50,000 gross at a 10% fee keeps $35,803.20 after self-employment and income tax.",
    path: "/tools/upwork-fee-and-tax-calculator",
  });

  useJsonLd([
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Upwork Fee and Tax Calculator 2026",
      url: absoluteUrl("/tools/upwork-fee-and-tax-calculator"),
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      description:
        "Calculate annual take-home pay after Upwork contract fees and 2026 federal self-employment tax.",
    },
  ]);

  const { toast } = useToast();

  const [grossInput, setGrossInput] = useState("50000");
  const [feePercent, setFeePercent] = useState(10);
  const [expensesInput, setExpensesInput] = useState("0");
  const [otherIncomeInput, setOtherIncomeInput] = useState("0");
  const [filingStatus, setFilingStatus] = useState<FilingStatus>("single");

  const gross = Math.max(0, parseFloat(grossInput) || 0);
  const expenses = Math.max(0, parseFloat(expensesInput) || 0);
  const otherIncome = Math.max(0, parseFloat(otherIncomeInput) || 0);
  const fee = Math.min(15, Math.max(0, feePercent));

  const platformFee = gross * (fee / 100);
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
  // and Additional Medicare threshold, and stacked under the Upwork
  // profit for income tax; only the extra income tax caused by the
  // Upwork profit is charged against it.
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
      `Upwork annual estimate: ${formatMoney(gross)} gross, ${fee}% contract fee (${formatMoney(platformFee)}), ${formatMoney(expenses)} expenses.`,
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
        Upwork fee and tax calculator
      </h1>
      <LeadAnswer>
        Upwork&rsquo;s freelancer fee is 0–15% per contract, locked when you
        propose or accept — not a flat 10%. At $50,000 of annual gross
        earnings with a 10% contract fee and no other expenses or income,
        you keep{" "}
        <strong className="font-medium text-foreground">$35,803.20</strong>{" "}
        after the $5,000 fee, $6,358.30 of self-employment tax and
        $2,838.50 of federal income tax. Enter your annual figures and
        your contract&rsquo;s rate below.
      </LeadAnswer>
      <BylineLine />

      <div className="mt-10 rounded-lg border border-border">
        <div className="grid md:grid-cols-2">
          <div className="space-y-5 p-6">
            <h2 className="font-semibold tracking-tight">Annual figures</h2>
            <MoneyField
              id="upwork-gross"
              label="Gross annual earnings through Upwork"
              value={grossInput}
              onChange={setGrossInput}
              hint="Before Upwork's fee — the amount clients pay, for the full year."
            />
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <Label htmlFor="upwork-fee">
                  Your contract&rsquo;s fee rate
                </Label>
                <span className="font-medium tabular-nums">{fee}%</span>
              </div>
              <Slider
                id="upwork-fee"
                value={[fee]}
                min={0}
                max={15}
                step={0.5}
                onValueChange={(vals) => setFeePercent(vals[0] ?? 10)}
                aria-label="Upwork contract fee rate, percent"
              />
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  max="15"
                  step="0.5"
                  value={fee}
                  onChange={(e) =>
                    setFeePercent(
                      Math.min(15, Math.max(0, parseFloat(e.target.value) || 0))
                    )
                  }
                  aria-label="Upwork contract fee rate, percent, exact value"
                  className="h-9 w-20 rounded-md border border-input bg-transparent px-2 py-1 tabular-nums shadow-sm transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                />
                <span>
                  % — shown on your proposal or offer, locked for that
                  contract. Use a blended rate if contracts differ.
                </span>
              </div>
            </div>
            <MoneyField
              id="upwork-expenses"
              label="Other deductible business expenses"
              value={expensesInput}
              onChange={setExpensesInput}
              hint="Software, equipment, home office — not the Upwork fee, which is already deducted above."
            />
            <MoneyField
              id="upwork-other-income"
              label="Other income or W-2 wages (optional)"
              value={otherIncomeInput}
              onChange={setOtherIncomeInput}
              hint="Stacked under your Upwork profit for tax brackets and the Social Security wage base."
            />
            <div className="space-y-2">
              <Label htmlFor="upwork-filing-status">Filing status</Label>
              <Select
                value={filingStatus}
                onValueChange={(val: FilingStatus) => setFilingStatus(val)}
              >
                <SelectTrigger
                  id="upwork-filing-status"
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
              <ResultRow label="Gross earnings" value={formatMoney(gross)} />
              <ResultRow
                label={`Upwork fee (${fee}%)`}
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
        id="upwork-table-heading"
        title="Fee and tax at $10,000, $50,000 and $100,000"
        intro={
          <p>
            Single filer, 10% contract fee, no other expenses or income,
            2026 federal tax. At $10,000 of gross earnings the standard
            deduction covers the profit, so federal income tax is $0 and
            only self-employment tax applies — that changes as soon as you
            have other income filling the deduction.
          </p>
        }
      >
        <DataTable
          caption="Annual Upwork earnings at a 10% contract fee. Your contract's rate may be anywhere from 0% to 15%."
          columns={[
            "Gross earnings",
            "Fee (10%)",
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
          (after the Upwork fee and expenses) as projected self-employment
          income to split the tax into quarterly payment dates.
        </p>
      </div>

      <Methodology
        items={[
          "Annual framing: tax brackets and the standard deduction are annual, so this calculator takes a full year of Upwork earnings, not a single project. A per-project figure would wrongly give every project its own standard deduction.",
          "Upwork fee: variable 0–15% per contract since May 2025, shown at proposal or offer and locked for that contract (Upwork pricing page, checked December 27, 2026). The fee is deducted as a business expense before tax.",
          "Self-employment tax: 15.3% of 92.35% of net profit, Social Security part capped at the $184,500 wage base combined with other wages, plus 0.9% Additional Medicare Tax over $200,000 single / $250,000 joint / $125,000 married filing separately. No SE tax if 92.35% of profit is under $400. Half of the Social Security and Medicare parts is deducted before income tax.",
          "Income tax: 2026 brackets and standard deduction for your filing status (Rev. Proc. 2025-32). Other income is stacked first, so the income tax shown is the extra tax caused by the Upwork profit; other income is treated as wages for the wage base, which is an approximation if it is not wage income.",
          "Excluded: state and local tax, credits, itemized deductions, retirement contributions, health-insurance deduction and the qualified business income deduction.",
        ]}
        sources="Upwork freelancer pricing (0–15% per-contract fee); IRS Rev. Proc. 2025-32; 2026 Schedule SE; IRS Form 1099-K guidance (more than $20,000 and more than 200 transactions per platform for 2026)."
      />

      <FaqList faqs={FAQS} />

      <RelatedLinks
        links={[
          {
            href: "/blog/are-upwork-fees-tax-deductible",
            label: "Are Upwork fees tax-deductible? Yes — here's how to claim them",
          },
          {
            href: "/blog/upwork-vs-fiverr-fees-us-developers-2026",
            label: "Upwork vs. Fiverr fees: which is better for US developers in 2026?",
          },
          {
            href: "/tools/fiverr-fee-and-tax-calculator",
            label: "Fiverr fee and tax calculator",
            description: "The same annual math with Fiverr's 20% seller fee.",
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
              "Work backwards from a take-home target to the rate that covers tax, expenses and the Upwork fee.",
          },
          {
            href: "/blog/1099-nec-vs-1099-k-2026",
            label: "1099-NEC vs. 1099-K: what freelancers need to know in 2026",
          },
        ]}
      />
    </main>
  );
}
