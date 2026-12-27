import React, { useState } from "react";
import { Copy } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import QuarterlyPlanner from "@/components/QuarterlyPlanner";
import { useSeo, useJsonLd, absoluteUrl } from "@/lib/seo";
import { calculateFederalIncomeTax, FilingStatus, STANDARD_DEDUCTION } from "@/lib/tax-brackets";
import {
  TOOL_1099_FAQS,
  EstimatedTaxSection,
  FaqSection,
  RateAndTableSection,
  TexasNote,
} from "@/components/TaxEnrichment";

const SS_TAX_RATE = 0.124;
const MEDICARE_TAX_RATE = 0.029;
const SS_CAP = 184500;
const SE_MULTIPLIER = 0.9235;

export default function Generic1099ToolLayout() {
  useSeo({
    title: "1099 Tax Calculator 2026 — Self-Employment Tax on 1099 Income",
    description: "Estimate tax on 1099 income: 15.3% self-employment tax on 92.35% of net profit (2026 Social Security wage base $184,500), plus income tax and quarterly payments.",
    path: "/tools/1099-tax-calculator"
  });

  useJsonLd([
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "1099 Tax & Profit Calculator 2026",
      "url": absoluteUrl("/tools/1099-tax-calculator"),
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Web",
      "description": "Calculate your 1099 independent contractor taxes for 2026."
    }
    // FAQPage schema is emitted by the prerender with identical visible FAQ text.
  ]);

  const { toast } = useToast();
  
  const [grossInput, setGrossInput] = useState<string>("");
  const [expensesInput, setExpensesInput] = useState<string>("");
  const [ytdInput, setYtdInput] = useState<string>("");
  const [filingStatus, setFilingStatus] = useState<FilingStatus>("single");

  const gross = parseFloat(grossInput) || 0;
  const expenses = parseFloat(expensesInput) || 0;
  const ytd = parseFloat(ytdInput) || 0;

  const netAfterExpenses = Math.max(0, gross - expenses);

  const taxableSEBase = netAfterExpenses * SE_MULTIPLIER;
  const medicareTax = taxableSEBase * MEDICARE_TAX_RATE;
  
  let ssTax = 0;
  if (ytd >= SS_CAP) {
    ssTax = 0;
  } else {
    const remainingUnderCap = Math.max(0, SS_CAP - ytd);
    const taxableForSS = Math.min(taxableSEBase, remainingUnderCap);
    ssTax = taxableForSS * SS_TAX_RATE;
  }

  const seTax = ssTax + medicareTax;
  const seTaxDeduction = seTax / 2;
  const adjustedGrossIncome = netAfterExpenses - seTaxDeduction;
  const taxableIncomeForFederal = Math.max(0, adjustedGrossIncome - STANDARD_DEDUCTION[filingStatus]);
  const federalIncomeTax = calculateFederalIncomeTax(taxableIncomeForFederal, filingStatus);

  const totalTax = seTax + federalIncomeTax;
  const finalTakeHome = Math.max(0, gross - expenses - totalTax);
  const effectiveTaxRate = netAfterExpenses > 0 ? (totalTax / netAfterExpenses) * 100 : 0;

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  const handleCopySummary = () => {
    navigator.clipboard.writeText(`1099 Net: ${formatCurrency(finalTakeHome)}\nTax: ${formatCurrency(totalTax)}`);
    toast({ title: "Copied to clipboard" });
  };

  return (
    <main className="flex-1 container mx-auto px-4 py-10 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">1099 tax calculator</h1>
        <p className="text-muted-foreground mt-2 max-w-3xl leading-relaxed">
          1099 income has no withholding, so you owe both income tax and
          self-employment tax: 15.3% of 92.35% of net profit in 2026, with
          the 12.4% Social Security part capped at $184,500 of combined
          earnings. Enter your income and expenses to estimate both.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Income & Expenses</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Total 1099 Gross Income</Label>
              <Input type="number" value={grossInput} onChange={(e) => setGrossInput(e.target.value)} placeholder="$0.00" />
            </div>
            <div className="space-y-2">
              <Label>Schedule C Expenses</Label>
              <Input type="number" value={expensesInput} onChange={(e) => setExpensesInput(e.target.value)} placeholder="$0.00" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle>Tax Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Filing Status</Label>
              <Select value={filingStatus} onValueChange={(val: any) => setFilingStatus(val)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Single</SelectItem>
                  <SelectItem value="married_jointly">Married Jointly</SelectItem>
                  <SelectItem value="married_separately">Married Separately</SelectItem>
                  <SelectItem value="head_of_household">Head of Household</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Prior YTD Income (SS Cap Tracking)</Label>
              <Input type="number" value={ytdInput} onChange={(e) => setYtdInput(e.target.value)} placeholder="$0.00" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-12 border-border">
        <CardContent className="p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h3 className="text-muted-foreground font-medium text-sm mb-2">Estimated take-home</h3>
            <div className="text-5xl md:text-6xl font-semibold tracking-tight tabular-nums">{formatCurrency(finalTakeHome)}</div>
          </div>
          <div className="space-y-2 text-right">
            <div className="flex justify-end gap-4 text-muted-foreground">
              <span>SE Tax:</span>
              <span className="font-semibold">{formatCurrency(seTax)}</span>
            </div>
            <div className="flex justify-end gap-4 text-muted-foreground">
              <span>Federal Tax:</span>
              <span className="font-semibold">{formatCurrency(federalIncomeTax)}</span>
            </div>
            <div className="flex justify-end gap-4 text-muted-foreground border-t border-border pt-2 mt-2">
              <span>Total Tax:</span>
              <span className="font-semibold">{formatCurrency(totalTax)}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="bg-muted/40 p-4 flex justify-between items-center">
          <span className="text-sm font-medium tabular-nums">Effective rate: {effectiveTaxRate.toFixed(1)}%</span>
          <Button variant="secondary" onClick={handleCopySummary} className="active:scale-[0.97] transition-transform duration-150 ease-out">
            <Copy className="mr-2 h-4 w-4" /> Copy
          </Button>
        </CardFooter>
      </Card>

      <div className="mb-16">
        <QuarterlyPlanner />
      </div>

      <RateAndTableSection />
      <EstimatedTaxSection />
      <TexasNote />
      <section aria-labelledby="form-heading" className="py-12 border-t border-border">
        <h2 id="form-heading" className="text-2xl font-semibold tracking-tight mb-4">Form 1099-NEC and 1099-MISC</h2>
        <p className="text-muted-foreground leading-relaxed max-w-3xl">
          Form 1099-NEC reports nonemployee compensation paid to independent
          contractors — for 2026 payments the reporting threshold is $2,000
          or more, up from $600. Form 1099-MISC now covers other
          payments such as rent and royalties. Whichever form you receive,
          you are responsible for calculating and paying your own
          self-employment and income tax — the rate does not change with the
          form. See{" "}
          <a href="/blog/1099-nec-vs-1099-k-2026" className="text-primary underline underline-offset-4 hover:opacity-80">
            1099-NEC vs 1099-K: what freelancers need to know
          </a>
          .
        </p>
      </section>
      <FaqSection faqs={TOOL_1099_FAQS} />
    </main>
  );
}
