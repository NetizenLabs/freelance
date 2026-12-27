// Single source for refreshed blog content, merged from the three
// Batch 2 files. Relative imports only and pure data throughout, so
// vite-plugin-prerender.ts can import this module in the Node build
// context and prerender the exact text the React pages render.
import type { RefreshPost } from "./blog-refresh-types";
import { REFRESH_A } from "./blog-refresh-a";
import { REFRESH_B } from "./blog-refresh-b";
import { REFRESH_C } from "./blog-refresh-c";
import { DAILY } from "./blog-daily";

export const REFRESH: Record<string, RefreshPost> = {
  ...REFRESH_A,
  ...REFRESH_B,
  ...REFRESH_C,
  ...DAILY,
};

export function getRefresh(slug: string): RefreshPost | undefined {
  return REFRESH[slug];
}

// Visible on /blog and mirrored verbatim into the prerendered FAQPage
// schema by vite-plugin-prerender.ts. Edit here only.
export const BLOG_INDEX_FAQS: { q: string; a: string }[] = [
  {
    q: "How much self-employment tax do freelancers pay in 2026?",
    a: "15.3% of 92.35% of your net profit: 12.4% for Social Security (only on combined wages and self-employment earnings up to the 2026 wage base of $184,500) plus 2.9% for Medicare with no cap. On $60,000 of net profit that is $60,000 × 92.35% × 15.3% = $8,477.73, before income tax. Half of SE tax is deductible when figuring adjusted gross income.",
  },
  {
    q: "When are quarterly estimated taxes due for 2026?",
    a: "April 15, June 15 and September 15, 2026, and January 15, 2027. You generally avoid an underpayment penalty by prepaying the smaller of 90% of your 2026 tax or 100% of your 2025 tax (110% if your 2025 adjusted gross income was over $150,000), split across the four due dates.",
  },
  {
    q: "How much should I set aside from each freelance payment?",
    a: "Until you know your tax bracket, setting aside roughly 25–30% of net profit — profit after platform fees and business expenses, not gross billings — is a common rule of thumb. On $60,000 of net profit, self-employment tax alone is $8,477.73 (about 14.13%), and federal income tax comes on top of that.",
  },
  {
    q: "What are the 1099 reporting thresholds for 2026 payments?",
    a: "A client generally must issue Form 1099-NEC when it pays you $2,000 or more for services in 2026. A payment platform generally issues Form 1099-K only when it processed more than $20,000 and more than 200 transactions for you. Income is taxable whether or not either form arrives.",
  },
];

// Cluster sections in reading order, shared by Blog.tsx and the
// prerendered blog index. Category labels are normalized so casing or
// "&"/"and" variants across refresh files cannot split a section.
export const CLUSTER_ORDER = [
  "1099 & Self-Employment Tax",
  "Quarterly Estimated Taxes",
  "Deductions & Records",
  "Platform Fees & Gig Work",
  "State Notes",
];

const CATEGORY_ALIASES: Record<string, string> = {
  "1099 and self-employment tax": "1099 & Self-Employment Tax",
  "1099 & self-employment tax": "1099 & Self-Employment Tax",
  "quarterly estimated taxes": "Quarterly Estimated Taxes",
  "deductions and records": "Deductions & Records",
  "deductions & records": "Deductions & Records",
  "platform fees and gig work": "Platform Fees & Gig Work",
  "platform fees & gig work": "Platform Fees & Gig Work",
  "state notes": "State Notes",
};

export function normalizeCategory(category: string): string {
  return CATEGORY_ALIASES[category.trim().toLowerCase()] ?? category;
}

// End-of-article disclaimer, rendered by BlogPost.tsx and mirrored in
// the prerendered article HTML.
export const ARTICLE_DISCLAIMER =
  "This article is general information about US federal taxes for the 2026 tax year, based on IRS and platform sources checked on December 27, 2026. It is not tax advice for your situation — confirm decisions with a qualified tax professional. State and local rules may differ.";
