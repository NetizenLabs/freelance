import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { POSTS, type BlogPost } from "./src/lib/blog";
import {
  REFRESH,
  BLOG_INDEX_FAQS,
  ARTICLE_DISCLAIMER,
  CLUSTER_ORDER,
  normalizeCategory,
} from "./src/lib/blog-refresh";
import type { Block, RefreshPost } from "./src/lib/blog-refresh-types";

/**
 * Build-time SEO prerender for this SPA.
 *
 * Problem it fixes: every route (and every nonexistent URL) served the
 * identical empty index.html shell — same <title>, no canonical, no
 * crawlable text, no internal links. Search engines saw 23 duplicate
 * empty pages, so the site earned ~no impressions.
 *
 * Fix: after the bundle is written, emit dist/<route>/index.html for every
 * real route with its own title/meta/canonical/OG/JSON-LD plus a static,
 * visible content block inside #root (H1, lead answer, body, FAQ,
 * internal links). React's createRoot().render() replaces that block
 * on load, so users get the full app and crawlers/no-JS visitors get real
 * content that matches the page topic. Vercel serves these files before
 * the SPA rewrite in vercel.json.
 *
 * Blog content is single-sourced: this plugin imports POSTS and the
 * refreshed post data (REFRESH) and emits the full article body — lead,
 * headings, paragraphs, lists, tables, FAQs, sources — so the crawlable
 * HTML matches what Blog.tsx / BlogPost.tsx render. That import is safe
 * in the Node build context because src/lib/blog.ts has no imports at
 * all and the blog-refresh modules are pure data with relative imports
 * and type-only imports of blog-refresh-types: no "@/…" alias, no
 * import.meta, no DOM or browser APIs. Keep it that way — adding a
 * runtime import of a component, a CSS file or a browser API to any
 * blog-refresh module would break the Vite config load.
 *
 * FAQPage schema is emitted only where the same Q/A is visible on the
 * rendered page: home, all five tools (the 1099 tool's TaxEnrichment
 * FAQ and the W-2 / hourly-rate / Upwork / Fiverr FAQ arrays mirrored
 * verbatim above), the blog index (BLOG_INDEX_FAQS, rendered by
 * Blog.tsx) and refreshed blog posts (rendered by BlogPost.tsx).
 *
 * Figures verified Dec 2026 against IRS/SSA sources:
 * - SE tax 15.3% (12.4% Social Security + 2.9% Medicare) on 92.35% of net
 *   profit (IRS Topic No. 554 / Schedule SE).
 * - 2026 Social Security wage base $184,500 (SSA).
 * - 2026 estimated-tax due dates Apr 15 / Jun 15 / Sep 15 2026 and
 *   Jan 15 2027; safe harbor = smaller of 90% of current-year tax or
 *   100% of prior-year tax (110% if prior-year AGI > $150,000).
 */

interface Faq {
  q: string;
  a: string;
}

interface SeoRoute {
  path: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Plain-text paragraphs, rendered as <p> after the lead. */
  body: string[];
  /** Pre-rendered HTML body (blog index / articles); replaces `body`. */
  htmlBody?: string;
  /** HTML rendered after the FAQ block (article sources / keep reading),
   *  matching the visible page order in BlogPost.tsx. */
  tailHtml?: string;
  faqs: Faq[];
  /** Article metadata for blog posts; WebPage schema otherwise. */
  article?: { datePublished: string; dateModified: string };
  /** Disclaimer override; defaults to the generic wording. */
  disclaimer?: string;
  /** dist/404.html only: no canonical/OG URL or JSON-LD, robots
   *  noindex — mirroring src/pages/not-found.tsx. */
  notFound?: boolean;
}

const SITE = "https://taxforfreelancers.online";
const DISCLAIMER =
  "Estimates only, based on IRS figures as of December 2026. This is not tax advice — confirm your situation with a qualified tax professional.";

// Visible verbatim in the home / 1099-tool FAQ sections.
const SE_FAQ: Faq = {
  q: "How much self-employment tax do freelancers pay in 2026?",
  a: "15.3% of 92.35% of your net profit: 12.4% for Social Security (only on combined wages and self-employment earnings up to the 2026 wage base of $184,500) plus 2.9% for Medicare with no cap. On $60,000 of net profit that is $60,000 × 92.35% × 15.3% = $8,477.73, before income tax. Half of SE tax is deductible when figuring adjusted gross income.",
};

const QUARTERLY_FAQ: Faq = {
  q: "When are quarterly estimated taxes due for 2026?",
  a: "April 15, June 15 and September 15, 2026, and January 15, 2027. You generally avoid an underpayment penalty by prepaying the smaller of 90% of your 2026 tax or 100% of your 2025 tax (110% if your 2025 adjusted gross income was over $150,000), split across the four due dates.",
};

const MISC_FAQ: Faq = {
  q: "Is a 1099-MISC taxed differently from a 1099-NEC?",
  a: "No. Since 2020, nonemployee compensation is reported on Form 1099-NEC \u2014 for 2026 payments the reporting threshold is $2,000 or more, up from $600 \u2014 and Form 1099-MISC now covers other payments such as rent and royalties. Whichever form you receive, the tax is the same: self-employment tax of 15.3% on 92.35% of net profit, plus federal income tax. Income is taxable whether or not a form arrives.",
};

const TEXAS_FAQ: Faq = {
  q: "Do Texas freelancers pay state income tax on 1099 income?",
  a: "No. Texas has no state income tax, so a Texas freelancer owes federal income tax and self-employment tax only. The four federal quarterly estimated-tax due dates still apply.",
};

const SET_ASIDE_FAQ: Faq = {
  q: "How much should I set aside from each 1099 payment?",
  a: "Until you know your tax bracket, setting aside roughly 25–30% of net profit is a common rule of thumb. On $60,000 of net profit, self-employment tax alone is $8,477.73 (about 14.13%), and federal income tax comes on top of that.",
};

const DEPENDENTS_FAQ: Faq = {
  q: "How do dependents affect tax on 1099 income?",
  a: "Dependents do not change self-employment tax or your standard deduction for your filing status, but they can reduce federal income tax through credits. For 2026 the child tax credit is up to $2,200 per qualifying child under 17 (up to $1,700 of it refundable), and the credit for other dependents is up to $500 per dependent; both phase out above $200,000 of modified AGI ($400,000 married filing jointly). If you qualify as head of household, the 2026 standard deduction is $24,150 instead of $16,100 single. This calculator does not apply credits, so subtract any credit you qualify for from its income-tax estimate.",
};

// Visible FAQ Q/A on the Batch 1 tool pages, verbatim. The same
// arrays feed the prerendered FAQ block and FAQPage schema below, so
// schema text and visible text cannot drift apart.

const W2_FAQS: Faq[] = [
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

const RATE_FAQS: Faq[] = [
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

const UPWORK_FAQS: Faq[] = [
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

const FIVERR_FAQS: Faq[] = [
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

const ROUTES: SeoRoute[] = [
  {
    path: "/",
    title: "Freelance Tax Calculator 2026 — Net Income After Tax | Tax For Freelancers",
    description:
      "Free freelance tax calculator: estimate 2026 self-employment tax (15.3% on 92.35% of profit), income tax, Upwork/Fiverr fees and your true take-home pay.",
    h1: "Work out what to set aside for freelance tax",
    lead: "How much tax do freelancers pay? In 2026, self-employment tax alone is 15.3% of 92.35% of your net profit — about 14.13% of profit below the Social Security wage base — plus federal (and possibly state) income tax on top.",
    body: [
      "On $60,000 of net freelance profit, self-employment tax is $8,477.73. Income tax is then figured on profit minus half of that tax and your other deductions.",
      "The 1099 tax rate for self-employment tax is 15.3% of 92.35% of your net profit — about 14.13% of profit below the 2026 Social Security wage base of $184,500 — plus federal income tax on top.",
      "How much tax on 1099 income, by net profit: $1,000 → $141.30; $5,000 → $706.48; $10,000 → $1,412.96; $25,000 → $3,532.39; $50,000 → $7,064.78; $60,000 → $8,477.73; $100,000 → $14,129.55 of self-employment tax, before income tax. Setting aside 25–30% of net profit is a common rule of thumb until you know your bracket.",
      "1099 estimated tax is prepaid four times a year: April 15, June 15 and September 15, 2026, and January 15, 2027, with a safe harbor of the smaller of 90% of 2026 tax or 100% of 2025 tax (110% if 2025 AGI was over $150,000).",
      "Texas has no state income tax, so a Texas freelancer owes federal income tax and self-employment tax only.",
      "Five calculators: 1099 tax, W-2 vs 1099, freelance hourly rate, Upwork fee and tax, and Fiverr fee and tax.",
    ],
    faqs: [SE_FAQ, QUARTERLY_FAQ, MISC_FAQ, TEXAS_FAQ],
  },
  {
    path: "/tools/1099-tax-calculator",
    title: "1099 Tax Calculator 2026 — Self-Employment Tax on 1099 Income",
    description:
      "Estimate tax on 1099 income: 15.3% self-employment tax on 92.35% of net profit (2026 Social Security wage base $184,500), plus income tax and quarterly payments.",
    h1: "1099 tax calculator",
    lead: "1099 income has no withholding, so you owe both income tax and self-employment tax: 15.3% of 92.35% of net profit in 2026, with the 12.4% Social Security part capped at $184,500 of combined earnings.",
    body: [
      "The 1099 tax rate for self-employment tax is 15.3% of 92.35% of your net profit — about 14.13% of profit below the 2026 Social Security wage base of $184,500 — plus federal income tax on top. Half of the self-employment tax is deductible when you figure adjusted gross income.",
      "How much tax on 1099 income, by net profit: $1,000 → $141.30; $5,000 → $706.48; $10,000 → $1,412.96; $25,000 → $3,532.39; $50,000 → $7,064.78; $60,000 → $8,477.73; $100,000 → $14,129.55 of self-employment tax, before income tax. Setting aside 25–30% of net profit is a common rule of thumb until you know your bracket.",
      "1099 estimated tax is prepaid four times a year: April 15, June 15 and September 15, 2026, and January 15, 2027, with a safe harbor of the smaller of 90% of 2026 tax or 100% of 2025 tax (110% if 2025 AGI was over $150,000).",
      "Texas has no state income tax, so a Texas freelancer owes federal income tax and self-employment tax only.",
      "Form 1099-NEC reports nonemployee compensation \u2014 for 2026 payments the reporting threshold is $2,000 or more, up from $600 \u2014 while Form 1099-MISC now covers other payments such as rent and royalties. The tax rate does not change with the form, and income is taxable whether or not a form arrives.",
      "1099 income with dependents: self-employment tax does not change with family size, and there is no extra standard deduction per dependent. For 2026 the child tax credit is up to $2,200 per qualifying child under 17 (up to $1,700 refundable), the credit for other dependents is up to $500 per dependent, both phasing out above $200,000 of modified AGI ($400,000 married filing jointly); head of household standard deduction is $24,150 versus $16,100 single (IRS Rev. Proc. 2025-32; 2026 Schedule 8812). This calculator does not apply credits, so subtract any credit you qualify for from its income-tax estimate.",
    ],
    faqs: [SE_FAQ, SET_ASIDE_FAQ, QUARTERLY_FAQ, MISC_FAQ, TEXAS_FAQ, DEPENDENTS_FAQ],
  },
  {
    path: "/tools/w2-vs-1099-calculator",
    title: "W-2 to 1099 Calculator 2026 — Salary vs Contract After Tax",
    description:
      "Convert W-2 salary to 1099 contract pay (or 1099 to W-2) after 2026 federal tax and benefits: an $80,000 salary needs a $109,364 contract with 15% benefits; a $100,000 contract equals an $88,349 salary in cash.",
    h1: "W-2 to 1099 calculator",
    lead: "A $100,000 1099 contract with $5,000 of expenses keeps $70,983.47 after 2026 federal tax — $5,873.47 more cash than an $80,000 W-2 salary, which takes home $65,110. But if the job’s benefits are worth $12,000 a year to you, the contract falls $6,126.53 short. This W-2 to 1099 calculator works in both directions: as a 1099 to W-2 converter, that $100,000 contract equals about an $88,349 salary in cash take-home. Enter your own offers below.",
    body: [
      "By Abu Sufyan · Updated December 27, 2026 · 2026 figures checked against IRS sources (Rev. Proc. 2025-32; Schedule SE)",
      "W-2 to 1099 conversion (single filer, $5,000 expenses, 2026 federal tax): $50,000 salary takes home $42,355 and needs a $58,769 contract to match cash, or $68,806 with benefits worth 15% of salary; $80,000 salary takes home $65,110 and needs $91,023, or $109,364 with 15% benefits; $100,000 salary takes home $79,180 and needs $112,528, or $135,455 with benefits; $150,000 salary takes home $113,791 and needs $166,289, or $201,685 with benefits; $200,000 salary takes home $148,927 and needs $219,268, or $263,242 with benefits.",
      "1099 to W-2 conversion (same assumptions, benefits not counted): a $75,000 contract takes home $54,483, equal to about a $65,094 salary; $100,000 contract takes home $70,983, equal to about an $88,349 salary; $125,000 takes home $87,340, equal to about $111,599; $150,000 takes home $103,437, equal to about $134,851; $200,000 takes home $135,220, equal to about $181,351. With benefits worth 15% of salary, the $100,000 contract equals about a $72,822 salary.",
      "Tax year 2026, single filer, standard deduction $16,100 (Rev. Proc. 2025-32). No state or local tax, credits, itemized deductions, retirement contributions or qualified business income deduction.",
      "W-2 FICA: 6.2% Social Security on salary up to the $184,500 wage base, 1.45% Medicare on all salary, and 0.9% Additional Medicare Tax on salary over $200,000. The employer's matching half is not counted as your pay.",
      "1099 self-employment tax: 15.3% of 92.35% of net profit (contract minus expenses), with the 12.4% Social Security part capped at the $184,500 wage base and 0.9% Additional Medicare Tax over $200,000. Half of the Social Security and Medicare parts is deducted before income tax; the Additional Medicare part is not deductible.",
      "Benefits are counted only at the dollar value you enter. Paid time off is worth roughly your daily pay for each day off, but the calculator does not estimate it for you.",
      "The gross-up table was solved with the same formulas as the calculator, so entering a table row's contract amount, $5,000 of expenses and benefits at 15% of salary reproduces a near-zero difference (rounding aside).",
      "Sources: IRS Rev. Proc. 2025-32 (2026 brackets and standard deduction); 2026 Schedule SE (92.35% base, $184,500 wage base, deductible half).",
    ],
    faqs: W2_FAQS,
  },
  {
    path: "/tools/freelance-hourly-rate-calculator",
    title: "Freelance Hourly Rate Calculator 2026 — Rate to Charge",
    description:
      "Work backwards from target take-home to your hourly rate after 2026 tax: an $80,000 target, $10,000 expenses and 1,440 billable hours needs $82.49 an hour.",
    h1: "Freelance hourly rate calculator",
    lead: "To take home $80,000 after 2026 federal tax with $10,000 of business expenses, you need $118,782 of revenue. At 30 billable hours a week with 4 weeks off — 1,440 billable hours a year — that is $82.49 an hour. Enter your own target below.",
    body: [
      "By Abu Sufyan · Updated December 27, 2026 · 2026 figures checked against IRS sources (Rev. Proc. 2025-32; Schedule SE)",
      "The calculator solves backwards: it searches for the gross revenue whose take-home — after expenses, self-employment tax and federal income tax — equals your target, then divides by billable hours.",
      "Tax year 2026, single filer, standard deduction $16,100 (Rev. Proc. 2025-32), no other income. State and local tax, credits, itemized deductions, retirement contributions and the qualified business income deduction are excluded.",
      "Self-employment tax is 15.3% of 92.35% of net profit, Social Security part capped at the $184,500 wage base, plus 0.9% Additional Medicare Tax over $200,000. Half of the Social Security and Medicare parts is deducted before income tax.",
      "Platform fees are not deducted. The required revenue is what must reach you; divide the rate by the share you keep (for example 0.80 on Fiverr) to get the price clients see.",
      "If billable hours are zero, weeks off exceed 52, or the target cannot be reached, the calculator says so instead of printing a $0.00 rate.",
      "Sources: IRS Rev. Proc. 2025-32 (2026 brackets and standard deduction); 2026 Schedule SE (92.35% base, $184,500 wage base, deductible half).",
    ],
    faqs: RATE_FAQS,
  },
  {
    path: "/tools/upwork-fee-and-tax-calculator",
    title: "Upwork Fees Calculator 2026 — Fee and Tax Take-Home",
    description:
      "Upwork fees calculator: take-home after your contract fee (0–15%) and 2026 federal tax: $50,000 gross at a 10% fee keeps $35,803.20 after self-employment and income tax.",
    h1: "Upwork fees calculator",
    lead: "Upwork’s freelancer fee is 0–15% per contract, locked when you propose or accept — not a flat 10%. At $50,000 of annual gross earnings with a 10% contract fee and no other expenses or income, you keep $35,803.20 after the $5,000 fee, $6,358.30 of self-employment tax and $2,838.50 of federal income tax. Enter your annual figures and your contract’s rate below.",
    body: [
      "By Abu Sufyan · Updated December 27, 2026 · 2026 figures checked against IRS sources (Rev. Proc. 2025-32; Schedule SE)",
      "Annual framing: tax brackets and the standard deduction are annual, so this calculator takes a full year of Upwork earnings, not a single project. A per-project figure would wrongly give every project its own standard deduction.",
      "Upwork fee: variable 0–15% per contract since May 2025, shown at proposal or offer and locked for that contract (Upwork pricing page, checked December 27, 2026). The fee is deducted as a business expense before tax.",
      "Self-employment tax: 15.3% of 92.35% of net profit, Social Security part capped at the $184,500 wage base combined with other wages, plus 0.9% Additional Medicare Tax over $200,000 single / $250,000 joint / $125,000 married filing separately. No SE tax if 92.35% of profit is under $400. Half of the Social Security and Medicare parts is deducted before income tax.",
      "Income tax: 2026 brackets and standard deduction for your filing status (Rev. Proc. 2025-32). Other income is stacked first, so the income tax shown is the extra tax caused by the Upwork profit; other income is treated as wages for the wage base, which is an approximation if it is not wage income.",
      "Excluded: state and local tax, credits, itemized deductions, retirement contributions, health-insurance deduction and the qualified business income deduction.",
      "Sources: Upwork freelancer pricing (0–15% per-contract fee); IRS Rev. Proc. 2025-32; 2026 Schedule SE; IRS Form 1099-K guidance (more than $20,000 and more than 200 transactions per platform for 2026).",
    ],
    faqs: UPWORK_FAQS,
  },
  {
    path: "/tools/fiverr-fee-and-tax-calculator",
    title: "Fiverr Fee and Tax Calculator 2026 — Take-Home After 20%",
    description:
      "Fiverr take-home after the 20% seller fee and 2026 federal tax: $50,000 of annual orders keeps $32,067.29 after self-employment and income tax.",
    h1: "Fiverr fee and tax calculator",
    lead: "Fiverr keeps 20% of every order, and tax then applies to what is left. At $50,000 of annual orders with no other expenses or income, a single filer keeps $32,067.29 after the $10,000 fee, $5,651.82 of self-employment tax and $2,280.89 of federal income tax — about 64.1% of the order total. Enter your annual figures below.",
    body: [
      "By Abu Sufyan · Updated December 27, 2026 · 2026 figures checked against IRS sources (Rev. Proc. 2025-32; Schedule SE)",
      "Annual framing: tax brackets and the standard deduction are annual, so this calculator takes a full year of Fiverr orders, not a single gig. A per-order figure would wrongly give every order its own standard deduction.",
      "Fiverr seller fee: 20% of the order amount, seller credited 80% (Fiverr payment terms, checked December 27, 2026). The separate buyer service fee is not your income or deduction. The seller fee is deducted as a business expense before tax.",
      "Self-employment tax: 15.3% of 92.35% of net profit, Social Security part capped at the $184,500 wage base combined with other wages, plus 0.9% Additional Medicare Tax over $200,000 single / $250,000 joint / $125,000 married filing separately. No SE tax if 92.35% of profit is under $400. Half of the Social Security and Medicare parts is deducted before income tax.",
      "Income tax: 2026 brackets and standard deduction for your filing status (Rev. Proc. 2025-32). Other income is stacked first, so the income tax shown is the extra tax caused by the Fiverr profit; other income is treated as wages for the wage base, which is an approximation if it is not wage income.",
      "Excluded: state and local tax, credits, itemized deductions, retirement contributions, health-insurance deduction and the qualified business income deduction.",
      "Sources: Fiverr payment terms of service (20% seller fee, 80% credited); IRS Rev. Proc. 2025-32; 2026 Schedule SE; IRS Form 1099-K guidance (more than $20,000 and more than 200 transactions per platform for 2026).",
    ],
    faqs: FIVERR_FAQS,
  },
  {
    // Title, meta, H1, lead and FAQs mirror Blog.tsx exactly; the body
    // (cluster sections with every post linked) is built below from
    // POSTS + REFRESH.
    path: "/blog",
    title: "Freelancer Tax Guides 2026 — Quarterly Taxes, Deductions and 1099s",
    description:
      "12 freelancer tax guides for 2026: 15.3% self-employment tax, quarterly due dates, deductions, 1099-NEC and 1099-K thresholds, and platform fees.",
    h1: "Freelancer Tax Guides 2026",
    lead: "Plain-English guides to US freelancer taxes: quarterly estimated payments and safe harbors, the 15.3% self-employment tax, deductions, and 1099 reporting.",
    body: [],
    faqs: BLOG_INDEX_FAQS,
  },
  {
    path: "/about",
    title: "About Tax For Freelancers — methodology and sources",
    description:
      "Built by Abu Sufyan (Netizen Labs, Lahore). How 2026 figures are sourced from IRS primary documents, checked, and what the calculators exclude.",
    h1: "About Tax For Freelancers",
    lead: "Who runs this site, how its figures are sourced and checked, and what the calculators leave out.",
    body: [
      "By Abu Sufyan, Netizen Labs. Figures checked against IRS sources on December 27, 2026.",
      "Tax For Freelancers was built by Abu Sufyan, a developer based in Lahore, Pakistan, and is part of Netizen Labs, to model the moving parts of freelance income: platform fees, self-employment tax on 92.35% of net profit, the Social Security wage-base cap, the deductible half of self-employment tax, and quarterly estimated tax.",
      "Methodology: 2026 figures come from IRS primary sources, including Revenue Procedure 2025-32 (2026 standard deduction: $16,100 single, $32,200 married filing jointly, $24,150 head of household), the 2026 Schedule SE (15.3% on 92.35% of net earnings, $184,500 Social Security wage base, deductible half), IRS Publications 334 and 505, the Instructions for Forms 1099-MISC and 1099-NEC (including the $2,000 threshold for 2026 payments), and platform terms for Upwork and Fiverr fees. Worked examples are recomputed from the formula, and a page's updated date changes only on a substantive edit.",
      "Unless a page says otherwise, estimates exclude state and local taxes, tax credits, itemized deductions, retirement and HSA contributions, and income or deductions you do not enter.",
      "This site provides estimates and general information only. It is not tax advice, and the author is not a CPA, enrolled agent or tax advisor. The calculators are free, need no account, and process the numbers you enter in your browser.",
    ],
    faqs: [],
  },
  {
    path: "/contact",
    title: "Contact | Tax For Freelancers",
    description:
      "Report a wrong figure, a bug or a suggestion for Tax For Freelancers, and what to include so a correction can be checked against IRS sources.",
    h1: "Contact",
    lead: "Corrections, bug reports and suggestions — and what to include so a reported figure can be checked quickly.",
    body: [
      "If you found a wrong figure, a calculator bug, or have a suggestion for improving a tool or guide, please get in touch. Correction reports are especially welcome: every figure on this site is meant to trace back to an IRS primary source.",
      "Tax For Freelancers is run by Abu Sufyan as part of Netizen Labs, based in Lahore, Pakistan. There is no separate support inbox for this site; reach out through abusufyan.xyz (the author's own site) or netizenlabs.online (the studio behind this site). There is no guaranteed response time.",
      "Reporting a wrong figure: include the exact page URL and heading or calculator, every input value and option that produced the result, what it showed versus what you expected and how you worked that out, a link to the IRS or platform source if you have one, and the date you saw it.",
      "Please do not send tax documents, Social Security numbers, or other personal financial records — a correction report never needs them, and the calculators run in your browser without sending your inputs anywhere.",
    ],
    faqs: [],
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Tax For Freelancers",
    description:
      "Privacy Policy for Tax For Freelancers: calculators run in your browser, no account is required, and what analytics does and does not collect.",
    h1: "Privacy Policy",
    lead: "Last updated: December 27, 2026",
    body: [
      "Calculator inputs stay in your browser: income, expenses, fee percentages, filing status and similar inputs are processed entirely client-side, are not sent to our servers or stored by us, and are not attached to any account, because the site has no accounts or sign-up.",
      "Analytics: the site is set up to use Google Analytics in aggregate, only when a measurement ID is configured; when it runs it records page views and standard technical information, and Google may set cookies. Calculator inputs are never sent to analytics. Apart from analytics cookies, the site does not set cookies to track you across other websites.",
      "External links (IRS documents, platform terms, other Netizen Labs sites) have their own privacy policies. If what the site collects changes — for example advertising, accounts or a newsletter — this policy and its date will be updated before or when that change goes live; the date only changes on a substantive edit.",
      "Because calculator inputs are not collected and no accounts are required, there is no personal profile held by us to access, correct or delete. Questions go via the Contact page.",
    ],
    faqs: [],
  },
  {
    path: "/terms",
    title: "Terms of Service | Tax For Freelancers",
    description:
      "Terms of Service for Tax For Freelancers: estimates and general information only, not tax advice, and the limits of what the calculators cover.",
    h1: "Terms of Service",
    lead: "Last updated: December 27, 2026",
    body: [
      "By accessing and using Tax For Freelancers (the \"Service\"), you accept and agree to be bound by these Terms of Service. The Service provides calculators and guides that estimate potential tax liabilities and net income, for educational and informational purposes; you are responsible for the accuracy of the inputs you provide.",
      "Estimates only — not tax advice: the information provided is estimates and general information only and does not constitute financial, investment, legal, or tax advice, and using the Service does not create a professional-client relationship. Unless a page says otherwise, estimates exclude state and local taxes, tax credits, itemized deductions, and income or deductions you do not enter; the actual amount you owe may differ materially. Seek a certified public accountant (CPA) or other qualified tax professional before financial decisions, payment decisions, or filing.",
      "The Service and its original content, features, and functionality are owned by the operator and protected by intellectual property laws. The Service is provided \"as is\" and \"as available\" without warranty, and the operator is not liable for indirect, incidental, special, consequential or punitive damages arising from use of, or inability to use, the Service.",
      "These Terms may be modified at any time, effective when posted, and are governed by the laws of the operator's home jurisdiction (Pakistan). Questions go via the Contact page.",
    ],
    faqs: [],
  },
];

// Mirrors src/pages/not-found.tsx (title, meta, H1, lead, link list).
// Written to dist/404.html, not routed like the pages above. Note the
// vercel.json SPA rewrite still answers unknown paths with the
// prerendered homepage (200) unless it is changed to let Vercel serve
// this file with a 404 status — the file alone does not fix soft 404s.
const NOT_FOUND_ROUTE: SeoRoute = {
  path: "/404",
  title: "Page not found | Tax For Freelancers",
  description:
    "That page does not exist on Tax For Freelancers. Find the 1099, W-2 vs 1099, hourly rate, Upwork and Fiverr calculators and freelancer tax guides from here.",
  h1: "Page not found",
  lead: "The page you are looking for does not exist, or may have moved. The calculators and guides below are the fastest way back in.",
  body: [
    "404",
    "Home — Freelance tax overview and the self-employment tax panel.",
    "1099 tax calculator — Self-employment tax, federal income tax and quarterly payments on 1099 income.",
    "W-2 to 1099 calculator — Compare a salary offer with a contract rate after tax, expenses and benefits.",
    "Freelance hourly rate calculator — Work backwards from the take-home pay you want to the rate you need to charge.",
    "Upwork fees calculator — Upwork earnings after platform fees, then self-employment and income tax.",
    "Fiverr fee and tax calculator — Fiverr earnings after platform fees, then self-employment and income tax.",
    "Freelancer tax guides — Guides on quarterly taxes, deductions, platform fees and 1099 forms.",
    "Followed a link from one of our own pages to get here? Please report it via the Contact page with the address you came from, so the broken link can be fixed.",
  ],
  faqs: [],
  notFound: true,
};

// All five tools are linked from every prerendered page.
const NAV_LINKS: [string, string][] = [
  ["/", "Freelance Tax Calculator"],
  ["/tools/1099-tax-calculator", "1099 Tax Calculator"],
  ["/tools/w2-vs-1099-calculator", "W-2 to 1099 Calculator"],
  ["/tools/freelance-hourly-rate-calculator", "Hourly Rate Calculator"],
  ["/tools/upwork-fee-and-tax-calculator", "Upwork Fees Calculator"],
  ["/tools/fiverr-fee-and-tax-calculator", "Fiverr Fee & Tax Calculator"],
  ["/blog", "Freelancer Tax Guides"],
  ["/blog/self-employment-tax-explained-2026", "Self-Employment Tax Explained"],
  ["/blog/safe-harbor-rules-high-income-freelancers-2026", "Safe Harbor Rules"],
  ["/blog/home-office-deduction-2026", "Home Office Deduction"],
];

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Escape, then turn inline markdown links [label](/path) into anchors.
function inline(s: string): string {
  return esc(s).replace(
    /\[([^\]]+)\]\((\/[^)\s]*|https?:\/\/[^)\s]+)\)/g,
    (_m, label: string, href: string) => `<a href="${href}">${label}</a>`
  );
}

function blockHtml(block: Block): string {
  switch (block.type) {
    case "h2":
      return `<h2>${esc(block.text)}</h2>`;
    case "h3":
      return `<h3>${esc(block.text)}</h3>`;
    case "p":
      return `<p>${inline(block.text)}</p>`;
    case "callout":
      return `<p>${inline(block.text)}</p>`;
    case "ul":
      return `<ul>${block.items.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>`;
    case "table": {
      const caption = block.caption ? `<caption>${esc(block.caption)}</caption>` : "";
      const head = `<thead><tr>${block.head.map((cell) => `<th>${esc(cell)}</th>`).join("")}</tr></thead>`;
      const rows = block.rows
        .map((row) => `<tr>${row.map((cell) => `<td>${inline(cell)}</td>`).join("")}</tr>`)
        .join("");
      return `<table>${caption}${head}<tbody>${rows}</tbody></table>`;
    }
    case "link":
      return (
        `<p><a href="${esc(block.href)}">${esc(block.label)}</a>` +
        (block.text ? ` — ${esc(block.text)}` : "") +
        `</p>`
      );
    default:
      return "";
  }
}

function mergedTitle(post: BlogPost): string {
  return REFRESH[post.slug]?.title ?? post.title;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// "2026-12-27" -> "December 27, 2026" (or short month), matching the
// visible byline formatting without timezone drift.
function formatDate(iso: string, short = false): string {
  const [year, month, day] = iso.split("-").map(Number);
  const name = MONTHS[month - 1] ?? "";
  return `${short ? name.slice(0, 3) : name} ${day}, ${year}`;
}

function blogIndexBody(): string {
  const byline =
    `<p>By Abu Sufyan · Figures checked against IRS and platform sources; ` +
    `each guide shows its own updated date.</p>`;
  // Same cluster order and category normalization as Blog.tsx.
  const present: string[] = [];
  for (const post of POSTS) {
    const category = normalizeCategory(REFRESH[post.slug]?.category ?? post.category);
    if (!present.includes(category)) present.push(category);
  }
  const categories = [
    ...CLUSTER_ORDER.filter((cat) => present.includes(cat)),
    ...present.filter((cat) => !CLUSTER_ORDER.includes(cat)),
  ];
  const sections = categories
    .map((category) => {
      const rows = POSTS.filter(
        (post) =>
          normalizeCategory(REFRESH[post.slug]?.category ?? post.category) === category
      )
        .map((post) => {
          const refresh = REFRESH[post.slug];
          const description = refresh?.description ?? post.description;
          const date = refresh
            ? `Updated ${formatDate(refresh.updatedAt, true)}`
            : formatDate(post.publishedAt, true);
          const readTime = refresh?.readTime ?? post.readTime;
          return (
            `<li><a href="/blog/${post.slug}">${esc(mergedTitle(post))}</a>` +
            `<p>${esc(description)}</p>` +
            `<p>${esc(category)} · ${esc(date)} · ${readTime} min read</p></li>`
          );
        })
        .join("");
      return `<h2>${esc(category)}</h2><ul>${rows}</ul>`;
    })
    .join("");
  const tool =
    `<p><a href="/tools/1099-tax-calculator">1099 tax calculator</a> — ` +
    `Estimate self-employment tax, income tax and quarterly payments on your own profit figure.</p>`;
  return byline + sections + tool;
}

function articleBody(post: BlogPost, refresh: RefreshPost): string {
  const byline =
    `<p>By Abu Sufyan · Published ${formatDate(post.publishedAt)} · ` +
    `Updated ${formatDate(refresh.updatedAt)} · ${refresh.readTime} min read</p>`;
  const blocks = refresh.blocks.map(blockHtml).join("");
  const tool =
    `<p><a href="${esc(refresh.tool.href)}">${esc(refresh.tool.label)}</a> — ` +
    `Run the numbers in this guide on your own income.</p>`;
  return byline + blocks + tool;
}

function articleTail(post: BlogPost, refresh: RefreshPost): string {
  const sources =
    refresh.sources.length > 0
      ? `<h2>Sources</h2><ul>${refresh.sources
          .map((s) => `<li><a href="${esc(s.href)}">${esc(s.label)}</a></li>`)
          .join("")}</ul>`
      : "";
  const related = refresh.related
    .filter((slug) => slug !== post.slug)
    .map((slug) => POSTS.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => Boolean(p));
  const keepReading =
    related.length > 0
      ? `<h2>Keep reading</h2><ul>${related
          .map((p) => `<li><a href="/blog/${p.slug}">${esc(mergedTitle(p))}</a></li>`)
          .join("")}</ul>`
      : "";
  return sources + keepReading;
}

// Fallback for a post with no refresh entry yet: emit its original body
// text rather than the old title-and-description-only stub.
function legacyBody(post: BlogPost): string {
  return post.content
    .map((block) => {
      switch (block.type) {
        case "h2":
          return `<h2>${esc(block.text)}</h2>`;
        case "h3":
          return `<h3>${esc(block.text)}</h3>`;
        case "ul":
          return `<ul>${block.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;
        case "cta":
          return "";
        default:
          return `<p>${esc(block.text)}</p>`;
      }
    })
    .join("");
}

function blogRoutes(): SeoRoute[] {
  return POSTS.map((post) => {
    const refresh = REFRESH[post.slug];
    if (!refresh) {
      return {
        path: `/blog/${post.slug}`,
        title: post.title,
        description: post.description,
        h1: post.title,
        lead: post.description,
        body: [],
        htmlBody: legacyBody(post),
        faqs: [],
        article: { datePublished: post.publishedAt, dateModified: post.publishedAt },
        disclaimer: ARTICLE_DISCLAIMER,
      };
    }
    return {
      path: `/blog/${post.slug}`,
      title: refresh.title,
      description: refresh.description,
      h1: refresh.title,
      lead: refresh.lead,
      body: [],
      htmlBody: articleBody(post, refresh),
      tailHtml: articleTail(post, refresh),
      faqs: refresh.faqs,
      article: { datePublished: post.publishedAt, dateModified: refresh.updatedAt },
      disclaimer: ARTICLE_DISCLAIMER,
    };
  });
}

// Replace the first match and strip any duplicates, so each prerendered
// page ends up with exactly one title / description / OG / Twitter tag
// even if the shell template ever gains extras.
function replaceOnce(html: string, re: RegExp, replacement: string): string {
  let seen = false;
  return html.replace(re, () => {
    if (seen) return "";
    seen = true;
    return replacement;
  });
}

function renderRoute(shell: string, route: SeoRoute): string {
  const canonical = route.path === "/" ? `${SITE}/` : `${SITE}${route.path}`;
  let html = shell;
  // The shell template carries the homepage canonical; strip every
  // existing canonical and og:url before injecting this route's own,
  // otherwise pages serve two conflicting canonical tags.
  html = html.replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "");
  html = html.replace(/<meta\s+property="og:url"[^>]*>\s*/gi, "");
  if (route.notFound) {
    html = replaceOnce(
      html,
      /<meta name="robots" content="[^"]*" \/>/gi,
      `<meta name="robots" content="noindex, follow" />`
    );
  }
  html = replaceOnce(html, /<title>[^<]*<\/title>/gi, `<title>${esc(route.title)}</title>`);
  html = replaceOnce(
    html,
    /<meta name="description" content="[^"]*" \/>/gi,
    `<meta name="description" content="${esc(route.description)}" />`
  );
  html = replaceOnce(
    html,
    /<meta property="og:title" content="[^"]*" \/>/gi,
    `<meta property="og:title" content="${esc(route.title)}" />`
  );
  html = replaceOnce(
    html,
    /<meta property="og:description" content="[^"]*" \/>/gi,
    `<meta property="og:description" content="${esc(route.description)}" />`
  );
  html = replaceOnce(
    html,
    /<meta name="twitter:title" content="[^"]*" \/>/gi,
    `<meta name="twitter:title" content="${esc(route.title)}" />`
  );
  html = replaceOnce(
    html,
    /<meta name="twitter:description" content="[^"]*" \/>/gi,
    `<meta name="twitter:description" content="${esc(route.description)}" />`
  );

  const jsonLd: Record<string, unknown>[] = route.notFound
    ? []
    : [
    route.article
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: route.title,
          description: route.description,
          url: canonical,
          inLanguage: "en-US",
          datePublished: route.article.datePublished,
          dateModified: route.article.dateModified,
          author: { "@type": "Person", name: "Abu Sufyan", url: `${SITE}/about` },
          mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
        }
      : {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: route.title,
          description: route.description,
          url: canonical,
          inLanguage: "en-US",
        },
      ];
  if (route.faqs.length > 0) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: route.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  const headExtra = [
    ...(route.notFound
      ? []
      : [
          `<link rel="canonical" href="${canonical}" />`,
          `<meta property="og:url" content="${canonical}" />`,
        ]),
    ...jsonLd.map(
      (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`
    ),
  ].join("\n    ");
  if (headExtra) {
    html = html.replace("</head>", `    ${headExtra}\n  </head>`);
  }

  const faqHtml =
    route.faqs.length > 0
      ? `<h2>Frequently asked questions</h2>` +
        route.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")
      : "";
  const navHtml =
    `<nav aria-label="Calculators and guides"><ul>` +
    NAV_LINKS.filter(([href]) => href !== route.path)
      .map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`)
      .join("") +
    `</ul></nav>`;
  const bodyHtml = route.htmlBody ?? route.body.map((p) => `<p>${esc(p)}</p>`).join("");
  const staticBlock =
    `<main class="prerender-shell"><h1>${esc(route.h1)}</h1><p>${esc(route.lead)}</p>` +
    bodyHtml +
    faqHtml +
    (route.tailHtml ?? "") +
    navHtml +
    `<p>${esc(route.disclaimer ?? DISCLAIMER)}</p></main>`;
  html = html.replace('<div id="root"></div>', `<div id="root">${staticBlock}</div>`);
  return html;
}

export function prerenderPlugin(): Plugin {
  let root = "";
  let outDir = "";
  return {
    name: "freelance-tax-prerender",
    apply: "build",
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(root, config.build.outDir);
    },
    closeBundle() {
      const shellPath = path.join(outDir, "index.html");
      if (!fs.existsSync(shellPath)) return;
      const shell = fs.readFileSync(shellPath, "utf-8");

      const routes: SeoRoute[] = ROUTES.map((route) =>
        route.path === "/blog" ? { ...route, htmlBody: blogIndexBody() } : route
      );
      routes.push(...blogRoutes());

      for (const route of routes) {
        const html = renderRoute(shell, route);
        if (route.path === "/") {
          fs.writeFileSync(shellPath, html);
        } else {
          const dir = path.join(outDir, route.path);
          fs.mkdirSync(dir, { recursive: true });
          fs.writeFileSync(path.join(dir, "index.html"), html);
        }
      }
      fs.writeFileSync(
        path.join(outDir, "404.html"),
        renderRoute(shell, NOT_FOUND_ROUTE)
      );
      // eslint-disable-next-line no-console
      console.log(
        `[prerender] wrote ${routes.length} static SEO pages + 404.html`
      );
    },
  };
}
