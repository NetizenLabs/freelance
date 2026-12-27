import React from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useSeo } from "@/lib/seo";
import SeTaxPanel from "@/components/SeTaxPanel";
import {
  HOME_FAQS,
  EstimatedTaxSection,
  FaqSection,
  RateAndTableSection,
  TexasNote,
} from "@/components/TaxEnrichment";

const TOOLS = [
  { title: "1099 tax calculator", description: "Self-employment tax, federal income tax and quarterly payments on 1099 income.", href: "/tools/1099-tax-calculator" },
  { title: "W-2 vs 1099 calculator", description: "Compare a salary offer with a contract rate after tax, expenses and benefits.", href: "/tools/w2-vs-1099-calculator" },
  { title: "Freelance hourly rate calculator", description: "Work backwards from the take-home pay you want to the rate you need to charge.", href: "/tools/freelance-hourly-rate-calculator" },
  { title: "Upwork fee and tax calculator", description: "Upwork earnings after platform fees, then self-employment and income tax.", href: "/tools/upwork-fee-and-tax-calculator" },
  { title: "Fiverr fee and tax calculator", description: "Fiverr earnings after platform fees, then self-employment and income tax.", href: "/tools/fiverr-fee-and-tax-calculator" },
];

const RESOURCES = [
  { title: "The self-employment tax explained: a 2026 walkthrough", href: "/blog/self-employment-tax-explained-2026" },
  { title: "The 92.35% rule: why you don't pay SE tax on full earnings", href: "/blog/92-35-rule-explained" },
  { title: "How much should you set aside for taxes on a $5,000 project?", href: "/blog/how-much-to-save-for-taxes-5000-project" },
  { title: "1099-NEC vs 1099-K: what freelancers need to know", href: "/blog/1099-nec-vs-1099-k-2026" },
  { title: "Are Upwork fees tax-deductible?", href: "/blog/are-upwork-fees-tax-deductible" },
  { title: "The home office deduction: simplified vs actual method", href: "/blog/home-office-deduction-2026" },
];

export default function LandingPage() {
  useSeo({
    title: "Freelance Tax Calculator 2026 — Net Income After Tax | Tax For Freelancers",
    description: "Free freelance tax calculator: estimate 2026 self-employment tax (15.3% on 92.35% of profit), income tax, Upwork/Fiverr fees and your true take-home pay.",
    path: "/",
  });
  // FAQPage schema is emitted by the prerender with identical visible FAQ text.

  return (
    <main className="flex-1">
      <section className="border-b border-border">
        <div className="container mx-auto px-4 max-w-6xl py-14 md:py-20 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
              Work out what to set aside for freelance tax
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mt-5 max-w-xl">
              How much tax do freelancers pay? In 2026, self-employment tax
              alone is 15.3% of 92.35% of your net profit — about 14.13% of
              profit below the Social Security wage base — plus federal
              income tax on top.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4 max-w-xl">
              On $60,000 of net freelance profit, self-employment tax is
              $8,477.73. Income tax is then figured on profit minus half of
              that tax and your other deductions.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-8">
              <Link href="/tools/1099-tax-calculator" className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                Open the 1099 tax calculator
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#calculators" className="ledger-link font-medium underline underline-offset-4 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
                All calculators
              </a>
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              Free to use, no sign-up. Estimates only — not tax advice.
            </p>
          </div>
          <SeTaxPanel />
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-6xl">
        <section id="calculators" aria-labelledby="calculators-heading" className="py-12">
          <h2 id="calculators-heading" className="text-2xl font-semibold tracking-tight mb-2">Calculators</h2>
          <p className="text-muted-foreground mb-6 max-w-3xl">
            Five calculators for 1099 income, job-offer comparisons,
            hourly-rate planning and Upwork/Fiverr fee-plus-tax estimates.
          </p>
          <ul className="divide-y divide-border border-y border-border">
            {TOOLS.map((tool) => (
              <li key={tool.href}>
                <Link href={tool.href} className="ledger-row group flex items-center justify-between gap-6 py-5 px-2 -mx-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  <span>
                    <span className="block font-medium group-hover:text-primary transition-colors">{tool.title}</span>
                    <span className="block text-sm text-muted-foreground mt-1">{tool.description}</span>
                  </span>
                  <ArrowRight className="ledger-arrow h-4 w-4 shrink-0 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <RateAndTableSection />
        <EstimatedTaxSection />
        <TexasNote />

        <section aria-labelledby="resources-heading" className="py-12 border-t border-border">
          <h2 id="resources-heading" className="text-2xl font-semibold tracking-tight mb-6">Guides</h2>
          <ul className="divide-y divide-border border-y border-border">
            {RESOURCES.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="ledger-row group flex items-center justify-between gap-6 py-4 px-2 -mx-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  <span className="font-medium group-hover:text-primary transition-colors">{r.title}</span>
                  <ArrowRight className="ledger-arrow h-4 w-4 shrink-0 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <Link href="/blog" className="ledger-link text-primary underline underline-offset-4 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
              All freelancer tax guides
            </Link>
          </p>
        </section>

        <FaqSection faqs={HOME_FAQS} />
      </div>
    </main>
  );
}
