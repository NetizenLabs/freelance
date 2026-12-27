import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Check, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { FilingStatus, getBrackets, getStandardDeduction, computeTaxFromBrackets, computeSETax } from "@/lib/tax";
import { quarterlySplit } from "@/components/TaxEnrichment";

const QUARTERS = [
  { term: "Q1", date: "April 15, 2026", shortDate: "Apr 15, 2026", iso: "2026-04-15" },
  { term: "Q2", date: "June 15, 2026", shortDate: "Jun 15, 2026", iso: "2026-06-15" },
  { term: "Q3", date: "September 15, 2026", shortDate: "Sep 15, 2026", iso: "2026-09-15" },
  { term: "Q4", date: "January 15, 2027", shortDate: "Jan 15, 2027", iso: "2027-01-15" },
];

export default function QuarterlyPlanner() {
  const { toast } = useToast();

  const [seIncomeInput, setSeIncomeInput] = useState<string>("");
  const [otherIncomeInput, setOtherIncomeInput] = useState<string>("");
  const [withholdingInput, setWithholdingInput] = useState<string>("");
  const [filingStatus, setFilingStatus] = useState<FilingStatus>("single");
  const [copied, setCopied] = useState(false);

  const seIncome = Math.max(0, parseFloat(seIncomeInput) || 0);
  const otherIncome = Math.max(0, parseFloat(otherIncomeInput) || 0);
  const withholding = Math.max(0, parseFloat(withholdingInput) || 0);

  // SE Tax
  const { totalSETax, deductibleSETax } = computeSETax(seIncome, filingStatus);

  // Income Tax
  const agi = seIncome + otherIncome - deductibleSETax;
  const standardDeduction = getStandardDeduction(filingStatus);
  const taxableIncome = Math.max(0, agi - standardDeduction);

  const brackets = getBrackets(filingStatus);
  const federalIncomeTax = computeTaxFromBrackets(taxableIncome, brackets);

  const totalTaxOwed = totalSETax + federalIncomeTax;
  const taxAfterWithholding = Math.max(0, totalTaxOwed - withholding);
  const quarterlyPayments = quarterlySplit(taxAfterWithholding);

  const effectiveTaxRate =
    seIncome + otherIncome > 0
      ? (totalTaxOwed / (seIncome + otherIncome)) * 100
      : 0;

  const seShare = totalTaxOwed > 0 ? (totalSETax / totalTaxOwed) * 100 : 0;

  const today = new Date();
  const nextIdx = QUARTERS.findIndex(
    (q) => new Date(q.iso + "T23:59:59") >= today
  );

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(val);

  const handleCopySchedule = async () => {
    const summary = `2026 Quarterly Estimated Tax Plan:
Total Estimated Annual Tax: ${formatCurrency(totalTaxOwed)}
Self-Employment Tax: ${formatCurrency(totalSETax)}
Federal Income Tax: ${formatCurrency(federalIncomeTax)}
Less: Withholding Already Paid: -${formatCurrency(withholding)}
Total Owed After Withholding: ${formatCurrency(taxAfterWithholding)}

Quarterly Payments:
Q1: April 15, 2026 — ${formatCurrency(quarterlyPayments[0])}
Q2: June 15, 2026 — ${formatCurrency(quarterlyPayments[1])}
Q3: September 15, 2026 — ${formatCurrency(quarterlyPayments[2])}
Q4: January 15, 2027 — ${formatCurrency(quarterlyPayments[3])}`;

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
      toast({
        title: "Copied to clipboard",
        description: "Quarterly payment schedule has been copied.",
      });
    } catch {
      setCopied(false);
    }
  };

  return (
    <section aria-labelledby="quarterly-planner-heading" className="space-y-8">
      <div className="max-w-3xl">
        <h2
          id="quarterly-planner-heading"
          className="text-2xl font-semibold tracking-tight mb-3"
        >
          Plan your quarterly taxes
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Freelancers don&apos;t have taxes withheld automatically. Estimate
          your total annual tax from your projected 2026 income and see what
          to pay each quarter. Estimates and general information only, not
          tax advice.
        </p>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        {/* Inputs */}
        <div className="md:col-span-5 lg:col-span-6 rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold tracking-tight">Annual projections</h3>
          <p className="text-sm text-muted-foreground mt-1 mb-6">
            Enter your total expected 2026 income and filing status.
          </p>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="se-income">Projected annual SE income (USD)</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                  $
                </span>
                <Input
                  id="se-income"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  className="pl-8 text-lg font-medium tabular-nums"
                  placeholder="0.00"
                  value={seIncomeInput}
                  onChange={(e) => setSeIncomeInput(e.target.value)}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Net self-employment profit for the year, after business
                expenses.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="filing-status">Filing status</Label>
              <Select value={filingStatus} onValueChange={(val: FilingStatus) => setFilingStatus(val)}>
                <SelectTrigger id="filing-status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Single</SelectItem>
                  <SelectItem value="mfj">Married Filing Jointly</SelectItem>
                  <SelectItem value="mfs">Married Filing Separately</SelectItem>
                  <SelectItem value="hoh">Head of Household</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="other-income">Other income (W-2, interest, etc.)</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                  $
                </span>
                <Input
                  id="other-income"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  className="pl-8 tabular-nums"
                  placeholder="0.00"
                  value={otherIncomeInput}
                  onChange={(e) => setOtherIncomeInput(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="withholding">Federal withholding already paid</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                  $
                </span>
                <Input
                  id="withholding"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  className="pl-8 tabular-nums"
                  placeholder="0.00"
                  value={withholdingInput}
                  onChange={(e) => setWithholdingInput(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Output */}
        <div className="md:col-span-7 lg:col-span-6 space-y-6">
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-semibold tracking-tight">
                Total estimated annual tax
              </h3>
              <span className="text-sm text-muted-foreground tabular-nums">
                2026 figures
              </span>
            </div>
            <div
              key={totalTaxOwed}
              className="result-value inline-block text-4xl md:text-5xl font-semibold tracking-tight tabular-nums mt-3 px-1 -mx-1"
            >
              {formatCurrency(totalTaxOwed)}
            </div>
            <p className="text-sm text-muted-foreground tabular-nums mt-2">
              Effective rate {effectiveTaxRate.toFixed(1)}% of entered income
            </p>

            <div
              aria-hidden="true"
              className="mt-5 flex h-2 overflow-hidden rounded-sm bg-muted"
            >
              <div className="split-bar bg-primary" style={{ width: `${seShare}%` }} />
              <div
                className="split-bar bg-muted-foreground/50"
                style={{ width: `${100 - seShare}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Darker part is self-employment tax; lighter part is federal
              income tax.
            </p>

            <dl className="mt-5 divide-y divide-border border-y border-border text-sm tabular-nums">
              <div className="result-row flex justify-between gap-4 py-3 px-2 -mx-2 rounded-md">
                <dt className="text-muted-foreground">Self-employment tax</dt>
                <dd className="font-medium">{formatCurrency(totalSETax)}</dd>
              </div>
              <div className="result-row flex justify-between gap-4 py-3 px-2 -mx-2 rounded-md">
                <dt className="text-muted-foreground">Federal income tax</dt>
                <dd className="font-medium">{formatCurrency(federalIncomeTax)}</dd>
              </div>
              {withholding > 0 && (
                <div className="result-row flex justify-between gap-4 py-3 px-2 -mx-2 rounded-md">
                  <dt className="text-muted-foreground">
                    Less: withholding already paid
                  </dt>
                  <dd className="font-medium">-{formatCurrency(withholding)}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4 py-3 px-2 -mx-2 font-semibold">
                <dt>Total owed after withholding</dt>
                <dd>{formatCurrency(taxAfterWithholding)}</dd>
              </div>
            </dl>
          </div>

          {/* Quarterly payments schedule */}
          <div>
            <h3 className="text-lg font-semibold tracking-tight mb-3">
              Quarterly payments
            </h3>
            <ol className="grid grid-cols-2 sm:grid-cols-4 border border-border rounded-lg overflow-hidden divide-x divide-border bg-card">
              {QUARTERS.map((q, i) => {
                const isNext = i === nextIdx;
                const isPast = nextIdx === -1 || i < nextIdx;
                return (
                  <li
                    key={q.term}
                    aria-current={isNext ? "date" : undefined}
                    className={`quarter-cell px-3 py-3 ${isNext ? "bg-primary/5" : ""} ${
                      i >= 2 ? "border-t border-border sm:border-t-0" : ""
                    } ${isPast && !isNext ? "opacity-60" : ""}`}
                  >
                    <div className="text-xs text-muted-foreground">
                      {q.term} · {q.shortDate}
                      {isNext ? (
                        <span className="text-primary font-medium"> · next</span>
                      ) : null}
                    </div>
                    <div className="font-medium tabular-nums mt-1">
                      {formatCurrency(quarterlyPayments[i])}
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className="mt-4 flex justify-end">
              <Button
                variant="outline"
                onClick={handleCopySchedule}
                aria-live="polite"
                className="w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {copied ? (
                  <Check className="copied-check mr-2 h-4 w-4" />
                ) : (
                  <Copy className="mr-2 h-4 w-4" />
                )}
                <span className={copied ? "copied-label" : undefined}>
                  {copied ? "Schedule copied" : "Copy schedule"}
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-5 space-y-2 text-sm text-muted-foreground leading-relaxed max-w-3xl">
        <p>
          <span className="font-medium text-foreground">Methodology:</span>{" "}
          self-employment tax on 92.35% of entered SE profit, half of it
          deducted before income tax, then federal income tax on the
          remainder plus other income, minus the standard deduction for your
          filing status. The amount owed after withholding is split into
          four equal quarterly payments.
        </p>
        <p>
          <span className="font-medium text-foreground">Assumptions:</span>{" "}
          annual figures, standard deduction, no credits or itemized
          deductions, and state and local taxes excluded. The Social
          Security wage base is applied to self-employment earnings here;
          W-2 wages entered as other income do not reduce it in this
          planner. Equal quarterly payments may not match safe-harbor or
          annualized-income requirements for uneven income.
        </p>
      </div>
    </section>
  );
}
