import React, { useState } from "react";
import { useSeo, useJsonLd, absoluteUrl } from "@/lib/seo";
import {
  calculateFederalIncomeTax,
  STANDARD_DEDUCTION,
  SS_WAGE_BASE_2026,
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
    q: "How much more should a 1099 contract pay than a W-2 salary?",
    a: "On cash alone, roughly 10–18% more at common salary levels, because you pay both halves of Social Security and Medicare tax. With $5,000 of business expenses and no benefits counted, matching an $80,000 salary takes about a $91,023 contract. If the job's benefits are worth 15% of salary to you, the contract needs to be about $109,364 — roughly 37% more than the salary. The table on this page shows the same math at five salary levels.",
  },
  {
    q: "Why is 1099 tax higher than W-2 tax on the same pay?",
    a: "An employer pays half of the 15.3% Social Security and Medicare tax for a W-2 employee, so the employee sees 7.65%. A 1099 contractor pays the full 15.3%, applied to 92.35% of net profit, and can deduct half of that tax when figuring income tax. On $95,000 of net profit, self-employment tax is $13,423.07.",
  },
  {
    q: "Does the comparison include health insurance and 401(k) benefits?",
    a: "Only through the benefits-value input. Enter what the employer's health coverage, retirement match, paid time off and other benefits are worth to you per year; the verdict then shows the cash difference both with and without that value. The calculator does not price any specific plan.",
  },
  {
    q: "What if I have both a W-2 job and 1099 income?",
    a: "This page compares one offer against the other, so it assumes a single income source. With both, your W-2 wages use up part of the $184,500 Social Security wage base first and fill the lower income-tax brackets, so the 1099 income is taxed at your marginal rate. Use the 1099 tax calculator for the contract side and add your salary as other income in the quarterly planner there.",
  },
  {
    q: "What W-2 salary is a $100,000 1099 contract worth?",
    a: "Converting 1099 to W-2: a $100,000 contract with $5,000 of expenses takes home $70,983.47 after 2026 federal tax, the same cash as a salary of about $88,349. If the job's benefits are worth 15% of salary, the equivalent salary is about $72,822, because the benefits add value on top of the paycheck. The reverse table on this page shows other contract amounts.",
  },
  {
    q: "Are state taxes included?",
    a: "No. This is a federal estimate for a single filer using the 2026 standard deduction of $16,100. State and local taxes, credits, itemized deductions and the qualified business income deduction are not included, so treat the result as a comparison, not a tax return.",
  },
];

// Recomputed 2026-12-27 with the verified 2026 figures on this page:
// single filer, $5,000 of 1099 business expenses, benefits valued at
// 15% of salary in the last two columns.
// Reverse direction, solved with the same formulas: contract take-home
// (single filer, $5,000 expenses) and the W-2 salary with equal cash
// take-home, benefits not counted.
const REVERSE_ROWS: {
  contract: number;
  contractTakeHome: number;
  equivalentSalary: number;
}[] = [
  { contract: 75000, contractTakeHome: 54483, equivalentSalary: 65094 },
  { contract: 100000, contractTakeHome: 70983, equivalentSalary: 88349 },
  { contract: 125000, contractTakeHome: 87340, equivalentSalary: 111599 },
  { contract: 150000, contractTakeHome: 103437, equivalentSalary: 134851 },
  { contract: 200000, contractTakeHome: 135220, equivalentSalary: 181351 },
];

const GROSS_UP_ROWS: {
  salary: number;
  w2TakeHome: number;
  contractCashOnly: number;
  contractWithBenefits: number;
}[] = [
  { salary: 50000, w2TakeHome: 42355, contractCashOnly: 58769, contractWithBenefits: 68806 },
  { salary: 80000, w2TakeHome: 65110, contractCashOnly: 91023, contractWithBenefits: 109364 },
  { salary: 100000, w2TakeHome: 79180, contractCashOnly: 112528, contractWithBenefits: 135455 },
  { salary: 150000, w2TakeHome: 113791, contractCashOnly: 166289, contractWithBenefits: 201685 },
  { salary: 200000, w2TakeHome: 148927, contractCashOnly: 219268, contractWithBenefits: 263242 },
];

export default function W2vs1099() {
  useSeo({
    title: "W-2 to 1099 Calculator 2026 — Salary vs Contract After Tax",
    description:
      "Convert W-2 salary to 1099 contract pay (or 1099 to W-2) after 2026 federal tax and benefits: an $80,000 salary needs a $109,364 contract with 15% benefits; a $100,000 contract equals an $88,349 salary in cash.",
    path: "/tools/w2-vs-1099-calculator",
  });

  useJsonLd([
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "W-2 to 1099 Calculator 2026",
      url: absoluteUrl("/tools/w2-vs-1099-calculator"),
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      description:
        "Convert between W-2 salary and 1099 contract pay and compare take-home after 2026 federal taxes and benefits value.",
    },
  ]);

  const [w2Input, setW2Input] = useState("80000");
  const [contractInput, setContractInput] = useState("100000");
  const [expensesInput, setExpensesInput] = useState("5000");
  const [benefitsInput, setBenefitsInput] = useState("12000");

  const w2Salary = Math.max(0, parseFloat(w2Input) || 0);
  const contractAmount = Math.max(0, parseFloat(contractInput) || 0);
  const expenses = Math.max(0, parseFloat(expensesInput) || 0);
  const benefitsValue = Math.max(0, parseFloat(benefitsInput) || 0);

  // W-2: employee FICA is 6.2% Social Security up to the wage base,
  // 1.45% Medicare, plus 0.9% Additional Medicare Tax over $200,000
  // for a single filer.
  const w2SocialSecurity = Math.min(w2Salary, SS_WAGE_BASE_2026) * 0.062;
  const w2Medicare = w2Salary * 0.0145;
  const w2AdditionalMedicare = Math.max(0, w2Salary - 200000) * 0.009;
  const w2Fica = w2SocialSecurity + w2Medicare + w2AdditionalMedicare;
  const w2TaxableIncome = Math.max(
    0,
    w2Salary - STANDARD_DEDUCTION["single"]
  );
  const w2FedTax = calculateFederalIncomeTax(w2TaxableIncome, "single");
  const w2TakeHome = w2Salary - w2Fica - w2FedTax;

  // 1099: self-employment tax on net profit, half of it (excluding any
  // Additional Medicare part) deductible for income tax.
  const netProfit = Math.max(0, contractAmount - expenses);
  const se = computeSETax(netProfit, "single");
  const contractTaxableIncome = Math.max(
    0,
    netProfit - se.deductibleSETax - STANDARD_DEDUCTION["single"]
  );
  const contractFedTax = calculateFederalIncomeTax(
    contractTaxableIncome,
    "single"
  );
  const contractTakeHome =
    contractAmount - expenses - se.totalSETax - contractFedTax;

  const cashDifference = contractTakeHome - w2TakeHome;
  const differenceWithBenefits = cashDifference - benefitsValue;
  const pulsing = useResultPulse(Math.round(cashDifference * 100));

  return (
    <main className="container mx-auto max-w-5xl flex-1 px-4 py-10 md:py-12">
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
        W-2 to 1099 calculator
      </h1>
      <LeadAnswer>
        A $100,000 1099 contract with $5,000 of expenses keeps{" "}
        <strong className="font-medium text-foreground">$70,983.47</strong>{" "}
        after 2026 federal tax — $5,873.47 more cash than an $80,000 W-2
        salary, which takes home $65,110. But if the job&rsquo;s benefits
        are worth $12,000 a year to you, the contract falls $6,126.53
        short. This W-2 to 1099 calculator works in both directions: as a
        1099 to W-2 converter, that $100,000 contract equals about an
        $88,349 salary in cash take-home. Enter your own offers below.
      </LeadAnswer>
      <BylineLine />

      <div className="mt-10 rounded-lg border border-border">
        <div className="grid md:grid-cols-2">
          <div className="space-y-5 p-6">
            <h2 className="font-semibold tracking-tight">W-2 employee offer</h2>
            <MoneyField
              id="w2-salary"
              label="Gross annual salary"
              value={w2Input}
              onChange={setW2Input}
            />
            <MoneyField
              id="w2-benefits"
              label="Value of benefits to you, per year"
              value={benefitsInput}
              onChange={setBenefitsInput}
              hint="Health coverage, retirement match, paid time off. The $12,000 default is 15% of the default salary — an illustration, not a typical-value claim."
            />
            <dl className="space-y-2 border-t border-border pt-4 text-sm">
              <ResultRow
                label="FICA tax (7.65%, capped Social Security)"
                value={`-${formatMoney(w2Fica)}`}
              />
              <ResultRow
                label="Federal income tax"
                value={`-${formatMoney(w2FedTax)}`}
              />
              <ResultRow
                label="Take-home pay"
                value={formatMoney(w2TakeHome)}
                strong
              />
            </dl>
          </div>

          <div className="space-y-5 border-t border-border p-6 md:border-l md:border-t-0">
            <h2 className="font-semibold tracking-tight">
              1099 contract offer
            </h2>
            <MoneyField
              id="contract-amount"
              label="Gross annual contract amount"
              value={contractInput}
              onChange={setContractInput}
            />
            <MoneyField
              id="contract-expenses"
              label="Expected business expenses"
              value={expensesInput}
              onChange={setExpensesInput}
              hint="Deductible costs you pay yourself: software, equipment, home office, travel."
            />
            <dl className="space-y-2 border-t border-border pt-4 text-sm">
              <ResultRow
                label="Net profit after expenses"
                value={formatMoney(netProfit)}
              />
              <ResultRow
                label="Self-employment tax (15.3% of 92.35%)"
                value={`-${formatMoney(se.totalSETax)}`}
              />
              <ResultRow
                label="Federal income tax"
                value={`-${formatMoney(contractFedTax)}`}
              />
              <ResultRow
                label="Take-home pay"
                value={formatMoney(contractTakeHome)}
                strong
              />
            </dl>
          </div>
        </div>

        <div
          aria-live="polite"
          className={`border-t border-border px-6 py-5 transition-colors duration-500 ${
            pulsing ? "bg-primary/10" : "bg-muted/30"
          }`}
        >
          <p className="leading-relaxed">
            {cashDifference === 0 ? (
              <>Both offers take home the same cash after federal tax.</>
            ) : (
              <>
                The{" "}
                <strong className="font-semibold">
                  {cashDifference > 0 ? "1099 contract" : "W-2 salary"}
                </strong>{" "}
                pays{" "}
                <strong className="font-semibold tabular-nums">
                  {formatMoney(Math.abs(cashDifference))}
                </strong>{" "}
                more per year in cash after federal tax.
              </>
            )}{" "}
            Counting benefits worth {formatMoney(benefitsValue)}, the{" "}
            {differenceWithBenefits >= 0 ? "1099 contract" : "W-2 offer"} is
            ahead by{" "}
            <strong className="font-semibold tabular-nums">
              {formatMoney(Math.abs(differenceWithBenefits))}
            </strong>
            .
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Single filer, federal tax only. State tax, credits and the
            qualified business income deduction are not included. Estimate,
            not tax advice.
          </p>
        </div>
      </div>

      <GuideSection
        id="gross-up-heading"
        title="W-2 to 1099 conversion: what a contract must charge to match a salary"
        intro={
          <p>
            The contract has to cover both halves of Social Security and
            Medicare tax, your business expenses, and whatever benefits you
            would have to replace yourself. This table assumes a single
            filer, $5,000 of business expenses, 2026 federal tax only, and
            — in the last column — benefits worth 15% of salary. Change the
            benefits value in the calculator if your offer differs; a job
            with no health coverage needs a much smaller gross-up.
          </p>
        }
      >
        <DataTable
          caption="Required 1099 contract amount to match W-2 take-home pay, 2026, single filer, $5,000 expenses. Amounts rounded to the nearest dollar."
          columns={[
            "W-2 salary",
            "W-2 take-home",
            "1099 to match cash only",
            "1099 to match cash + 15% benefits",
            "Gross-up with benefits",
          ]}
          rows={GROSS_UP_ROWS.map((row) => [
            formatMoneyWhole(row.salary),
            formatMoneyWhole(row.w2TakeHome),
            formatMoneyWhole(row.contractCashOnly),
            formatMoneyWhole(row.contractWithBenefits),
            `${((row.contractWithBenefits / row.salary - 1) * 100).toFixed(1)}%`,
          ])}
        />
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
          Read the $80,000 row as: the salary takes home $65,110, a contract
          of about $91,023 matches that cash after tax and $5,000 of
          expenses, and about $109,364 matches it once benefits worth
          $12,000 (15% of salary) are counted. The percentage falls at
          higher salaries because Social Security tax stops at the $184,500
          wage base on both sides.
        </p>
      </GuideSection>

      <GuideSection
        id="reverse-heading"
        title="1099 to W-2: what salary a contract is worth"
        intro={
          <p>
            Going the other way, a contract is worth less than its face
            amount as a salary, because the contractor pays both halves of
            Social Security and Medicare tax and covers their own expenses.
            This table assumes a single filer, $5,000 of business expenses
            and 2026 federal tax only, with benefits not counted — a job
            with benefits worth 15% of salary makes the equivalent salary
            lower still (about $72,822 for the $100,000 contract row).
          </p>
        }
      >
        <DataTable
          caption="Equivalent W-2 salary for a 1099 contract amount, 2026, single filer, $5,000 expenses, benefits not counted. Amounts rounded to the nearest dollar."
          columns={[
            "1099 contract",
            "Contract take-home",
            "Equivalent W-2 salary (cash)",
          ]}
          rows={REVERSE_ROWS.map((row) => [
            formatMoneyWhole(row.contract),
            formatMoneyWhole(row.contractTakeHome),
            formatMoneyWhole(row.equivalentSalary),
          ])}
        />
      </GuideSection>

      <Methodology
        items={[
          "Tax year 2026, single filer, standard deduction $16,100 (Rev. Proc. 2025-32). No state or local tax, credits, itemized deductions, retirement contributions or qualified business income deduction.",
          "W-2 FICA: 6.2% Social Security on salary up to the $184,500 wage base, 1.45% Medicare on all salary, and 0.9% Additional Medicare Tax on salary over $200,000. The employer's matching half is not counted as your pay.",
          "1099 self-employment tax: 15.3% of 92.35% of net profit (contract minus expenses), with the 12.4% Social Security part capped at the $184,500 wage base and 0.9% Additional Medicare Tax over $200,000. Half of the Social Security and Medicare parts is deducted before income tax; the Additional Medicare part is not deductible.",
          "Benefits are counted only at the dollar value you enter. Paid time off is worth roughly your daily pay for each day off, but the calculator does not estimate it for you.",
          "The gross-up table was solved with the same formulas as the calculator, so entering a table row's contract amount, $5,000 of expenses and benefits at 15% of salary reproduces a near-zero difference (rounding aside).",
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
              "Self-employment and income tax on contract income, with quarterly payments.",
          },
          {
            href: "/tools/upwork-fee-and-tax-calculator",
            label: "Upwork fees calculator",
            description:
              "Contract earnings after Upwork's per-contract fee, then self-employment and income tax.",
          },
          {
            href: "/tools/freelance-hourly-rate-calculator",
            label: "Freelance hourly rate calculator",
            description:
              "Turn a target take-home into the hourly rate a contract needs to pay.",
          },
          {
            href: "/blog/self-employment-tax-explained-2026",
            label: "The self-employment tax explained: a 2026 walkthrough",
          },
          {
            href: "/blog/92-35-rule-explained",
            label: "The 92.35% rule: why you don't pay SE tax on full earnings",
          },
          {
            href: "/blog/how-much-to-save-for-taxes-5000-project",
            label: "How much should you set aside for taxes on a $5,000 project?",
          },
        ]}
      />
    </main>
  );
}
