import React from "react";
import { Layout } from "@/components/Layout";
import { useSeo } from "@/lib/seo";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const TOOL_LINKS = [
  { title: "1099 tax calculator", href: "/tools/1099-tax-calculator" },
  { title: "W-2 vs 1099 calculator", href: "/tools/w2-vs-1099-calculator" },
  { title: "Freelance hourly rate calculator", href: "/tools/freelance-hourly-rate-calculator" },
  { title: "Upwork fee and tax calculator", href: "/tools/upwork-fee-and-tax-calculator" },
  { title: "Fiverr fee and tax calculator", href: "/tools/fiverr-fee-and-tax-calculator" },
];

export default function About() {
  useSeo({
    title: "About Tax For Freelancers — methodology and sources",
    description:
      "Built by Abu Sufyan (Netizen Labs, Lahore). How 2026 figures are sourced from IRS primary documents, checked, and what the calculators exclude.",
    path: "/about",
  });

  return (
    <Layout
      title="About Tax For Freelancers"
      description="Who runs this site, how its figures are sourced and checked, and what the calculators leave out."
    >
      <p className="text-sm text-muted-foreground">
        By Abu Sufyan, Netizen Labs. Figures checked against IRS sources on
        December 27, 2026.
      </p>

      <h2>Who built this</h2>
      <p>
        Tax For Freelancers was built by Abu Sufyan, a developer based in
        Lahore, Pakistan, and is part of Netizen Labs. After years of
        freelancing across Upwork, Fiverr, and direct clients, I kept doing
        the same back-of-the-envelope math for every project — what does this
        $3,000 invoice actually leave me with after platform fees and US
        self-employment tax? I built these calculators so other freelancers
        would not have to redo that math from scratch.
      </p>

      <h2>Why this exists</h2>
      <p>
        Most generic tax calculators ask for a gross income number and return
        a basic percentage. Freelance income has more moving parts: a
        platform may take a cut first (Upwork&apos;s freelancer service fee is
        variable per contract; Fiverr&apos;s seller fee is 20%), then
        self-employment tax applies to 92.35% of net profit rather than all
        of it, the Social Security portion stops at a wage-base cap, half of
        self-employment tax is deductible, and estimated tax is generally
        paid quarterly. These tools model those specific rules so you can
        price work and set money aside with a realistic estimate — not an
        exact amount owed.
      </p>

      <h2>Methodology: where the figures come from</h2>
      <p>
        Tax figures on this site are taken from IRS primary sources for the
        2026 tax year, not from other calculator sites or blog posts. The
        sources behind the current figures include:
      </p>
      <ul>
        <li>
          <strong>Revenue Procedure 2025-32</strong> — the 2026 standard
          deduction ($16,100 single, $32,200 married filing jointly, $24,150
          head of household) and related inflation-adjusted amounts.
        </li>
        <li>
          <strong>2026 Schedule SE</strong> — self-employment tax mechanics:
          15.3% (12.4% Social Security plus 2.9% Medicare) on 92.35% of net
          earnings, the $184,500 Social Security wage base, and the
          deduction for half of self-employment tax.
        </li>
        <li>
          <strong>IRS Publication 334</strong> (Tax Guide for Small Business)
          and <strong>Publication 505</strong> (Tax Withholding and Estimated
          Tax) — background rules for self-employment income, deductions and
          estimated payments.
        </li>
        <li>
          <strong>Instructions for Forms 1099-MISC and 1099-NEC</strong>{" "}
          (revised December 2026) — reporting thresholds, including the $2,000
          threshold for 2026 payments.
        </li>
        <li>
          <strong>Platform terms and pricing pages</strong> — Upwork and
          Fiverr fee figures are checked against the platforms&apos; own
          published terms.
        </li>
      </ul>
      <p>
        How figures are checked: each rate, cap and threshold is read from
        the primary document itself, worked examples are recomputed from the
        formula rather than copied, and a page&apos;s updated date changes
        only when its content is substantively edited. When IRS sources
        conflict or a figure cannot be verified, the site says so or leaves
        the figure out instead of guessing. Tax law changes — the 1099
        reporting threshold and standard mileage rate both changed for 2026 —
        so older pages are re-audited against current sources rather than
        assumed still correct.
      </p>

      <h2>What the calculators exclude</h2>
      <p>
        Unless a page says otherwise, estimates exclude state and local
        taxes, tax credits, itemized deductions, retirement and HSA
        contributions, and income or deductions you do not enter. A
        calculator that asks for one project or one income figure cannot see
        the rest of your return, so treat its result as one piece of the
        picture.
      </p>

      <h2>What this site is not</h2>
      <p>
        This site provides estimates and general information only. It is{" "}
        <strong>not</strong> tax advice, and I am not a CPA, enrolled agent
        or tax advisor. Your final tax liability depends on personal factors
        including other sources of income, state taxes, deductions and your
        filing status. Confirm your situation with a qualified tax
        professional before filing or making payment decisions.
      </p>
      <p>
        The calculators are free to use with no account required, and the
        numbers you enter are processed in your browser. See the{" "}
        <Link href="/privacy">Privacy Policy</Link> for what that means in
        practice.
      </p>

      <h2>Calculators and guides</h2>
      <ul className="not-prose divide-y divide-border border-y border-border">
        {TOOL_LINKS.map((tool) => (
          <li key={tool.href}>
            <Link
              href={tool.href}
              className="ledger-row group flex items-center justify-between gap-6 py-3.5 px-2 -mx-2 rounded-md font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {tool.title}
              <ArrowRight className="ledger-arrow h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/blog"
            className="ledger-row group flex items-center justify-between gap-6 py-3.5 px-2 -mx-2 rounded-md font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Freelancer tax guides
            <ArrowRight className="ledger-arrow h-4 w-4 shrink-0 text-muted-foreground" />
          </Link>
        </li>
      </ul>
      <p>
        Found a figure that looks wrong? See the{" "}
        <Link href="/contact">Contact page</Link> for what to include in a
        correction report so it can be checked quickly.
      </p>
    </Layout>
  );
}
