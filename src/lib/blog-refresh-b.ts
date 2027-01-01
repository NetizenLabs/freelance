// Batch 2B refreshed posts. Pure data; type-only import so this file is
// safe to load from vite-plugin-prerender.ts in the Node build context.
// Figures checked 2026-12-27 against the IRS/SSA sources listed per post.
import type { RefreshPost } from "./blog-refresh-types";

export const REFRESH_B: Record<string, RefreshPost> = {
  "self-employment-tax-explained-2026": {
    title: "Self-Employment Tax 2026: 15.3% on 92.35% of Profit",
    description:
      "Self-employment tax in 2026 is 15.3% of 92.35% of net profit — $11,303.64 on $80,000. Wage base, $400 floor, half-SE deduction and QBI explained.",
    updatedAt: "2026-12-27",
    readTime: 5,
    category: "1099 & Self-Employment Tax",
    lead: "In 2026 you pay self-employment tax of 15.3% on 92.35% of your net profit — about 14.13% of profit below the Social Security wage base. On $80,000 of profit that is $11,303.64, and federal income tax comes on top of it.",
    blocks: [
      { type: "h2", text: "What the 15.3% is made of" },
      {
        type: "p",
        text: "Self-employment (SE) tax is how Social Security and Medicare taxes are collected from people who work for themselves. An employee pays 7.65% of wages and the employer pays another 7.65%; as a freelancer you are both sides, so you pay the full 15.3%. It is a separate tax from federal income tax — owing one does not reduce the other, although half of SE tax is deductible when you figure income tax, as explained below.",
      },
      {
        type: "ul",
        items: [
          "12.4% for Social Security, only up to the 2026 wage base of $184,500.",
          "2.9% for Medicare, with no cap on earnings.",
          "Plus a 0.9% Additional Medicare Tax on earnings above $200,000 if single, $250,000 if married filing jointly, or $125,000 if married filing separately.",
        ],
      },
      {
        type: "p",
        text: "The tax applies to net profit — gross receipts minus ordinary and necessary business expenses — not to what clients paid you. Every legitimate expense you deduct therefore lowers both your income tax and your SE tax. Run your own profit figure through the [1099 tax calculator](/tools/1099-tax-calculator) to see the two taxes side by side.",
      },
      { type: "h2", text: "Why only 92.35% of profit is taxed" },
      {
        type: "p",
        text: "An employer deducts its 7.65% share of payroll tax as a business expense. To put you in a similar position, Schedule SE first multiplies your net earnings by 92.35% (100% minus 7.65%) and applies the 15.3% rate to that reduced base. The mechanics, line by line, are in [the 92.35% rule explained](/blog/92-35-rule-explained).",
      },
      { type: "h2", text: "The $400 floor" },
      {
        type: "p",
        text: "Small amounts escape SE tax entirely. Schedule SE stops if line 4c — 92.35% of your combined net earnings from self-employment — is less than $400, which corresponds to about $433 of net profit from a single business. Above that line the tax applies to the whole base, not just the excess: $434 of profit produces a $400.80 base and $61.32 of SE tax. Income tax rules are separate, and profit below the SE floor can still be taxable income.",
      },
      { type: "h2", text: "The Social Security wage base, stated precisely" },
      {
        type: "p",
        text: "For 2026 the wage base is $184,500, but the cap is not applied to your raw profit. The 12.4% Social Security part applies to the smaller of your 92.35%-adjusted SE base or what is left of the $184,500 after subtracting Social Security wages from any W-2 job. So $195,000 of profit becomes a $180,082.50 base — still under the cap, and fully subject to the 12.4% part — while someone with $150,000 of W-2 wages and $60,000 of profit pays the 12.4% part on only $34,500 of the base. The 2.9% Medicare part, and the 0.9% Additional Medicare Tax above its thresholds, have no wage-base cap.",
      },
      { type: "h2", text: "SE tax by profit level in 2026" },
      {
        type: "table",
        caption:
          "Single business, no W-2 wages, no Additional Medicare Tax. SE base = profit × 92.35%; Social Security part capped at the $184,500 wage base.",
        head: ["Net profit", "SE base (× 92.35%)", "SE tax", "Half-SE deduction"],
        rows: [
          ["$10,000", "$9,235.00", "$1,412.96", "$706.48"],
          ["$25,000", "$23,087.50", "$3,532.39", "$1,766.20"],
          ["$50,000", "$46,175.00", "$7,064.78", "$3,532.39"],
          ["$80,000", "$73,880.00", "$11,303.64", "$5,651.82"],
          ["$100,000", "$92,350.00", "$14,129.55", "$7,064.78"],
          ["$150,000", "$138,525.00", "$21,194.33", "$10,597.16"],
          ["$200,000", "$184,700.00", "$28,234.30", "$14,117.15"],
        ],
      },
      {
        type: "p",
        text: "The $200,000 row shows the cap working: the base of $184,700 exceeds the wage base, so Social Security tax is $184,500 × 12.4% = $22,878.00 and Medicare tax is $184,700 × 2.9% = $5,356.30, for a total of $28,234.30. Note the effective rate falls once the cap binds, which is why a flat 14.13%-of-profit shortcut only works below the cap.",
      },
      { type: "h2", text: "The half-SE deduction" },
      {
        type: "p",
        text: "You deduct half of your SE tax — $5,651.82 on the $80,000 example — as an adjustment to income on Schedule 1, line 15. It is taken in arriving at adjusted gross income, not subtracted from AGI afterwards, and it reduces income tax only; it does not reduce the SE tax itself. The deductible half excludes any Additional Medicare Tax.",
      },
      { type: "h2", text: "Where the QBI deduction fits" },
      {
        type: "p",
        text: "Many freelancers also claim the qualified business income (QBI) deduction of up to 20% of qualified business income. It is now permanent, with 2026 taxable-income thresholds of $201,750 for most filers and $403,500 for married filing jointly before limits phase in, and a $400 minimum deduction if your aggregate QBI from businesses you materially participate in is at least $1,000. QBI reduces income tax, never SE tax — a common point of confusion when a calculator shows a lower income-tax bill than expected. Because SE tax is prepaid through quarterly estimates, pair this guide with the [safe harbor rules for estimated taxes](/blog/safe-harbor-rules-high-income-freelancers-2026) and check which forms report your income in [1099-NEC vs 1099-K](/blog/1099-nec-vs-1099-k-2026).",
      },
      {
        type: "callout",
        text: "Planning shortcut: below the wage base, reserve about 14.13% of net profit for SE tax alone, then add income tax on top. A combined 25–30% of net profit is a common rule of thumb until you know your bracket — it is a rule of thumb, not a rate the IRS publishes.",
      },
    ],
    faqs: [
      {
        q: "Is self-employment tax the same as income tax?",
        a: "No. SE tax is the 15.3% Social Security and Medicare tax on 92.35% of net profit. Federal income tax is figured separately on your taxable income, after deductions including half of SE tax and the standard deduction ($16,100 single for 2026). Most freelancers owe both.",
      },
      {
        q: "Do I pay SE tax if my profit is under $400?",
        a: "No SE tax is due if Schedule SE line 4c — 92.35% of combined net earnings — is less than $400, roughly $433 of profit from one business. The profit can still count as taxable income for income tax purposes.",
      },
      {
        q: "Does a W-2 job reduce my self-employment tax?",
        a: "It can. W-2 Social Security wages use up part of the $184,500 wage base first, so the 12.4% part of SE tax applies only to the remaining room. The 2.9% Medicare part still applies to your full 92.35%-adjusted base.",
      },
      {
        q: "Does the QBI deduction reduce self-employment tax?",
        a: "No. The up-to-20% QBI deduction reduces taxable income for income tax only. SE tax is still figured on 92.35% of net profit before any QBI deduction.",
      },
      {
        q: "When do I actually pay SE tax during the year?",
        a: "Through quarterly estimated payments — April 15, June 15 and September 15, 2026, and January 15, 2027 — combined with your estimated income tax, unless withholding from a job covers the total.",
      },
    ],
    related: [
      "1099-income-under-400-self-employment-tax",
      "solo-401k-contribution-deadline-2026-freelancer",
      "92-35-rule-explained",
      "safe-harbor-rules-high-income-freelancers-2026",
      "1099-nec-vs-1099-k-2026",
    ],
    tool: { href: "/tools/1099-tax-calculator", label: "1099 tax calculator" },
    sources: [
      {
        label: "IRS — Self-employment tax (Social Security and Medicare taxes)",
        href: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes",
      },
      {
        label: "IRS — Schedule SE (Form 1040), 2026",
        href: "https://www.irs.gov/pub/irs-pdf/f1040sse.pdf",
      },
      { label: "IRS — Topic No. 554, self-employment tax", href: "https://www.irs.gov/taxtopics/tc554" },
      {
        label: "SSA — 2026 Social Security wage base fact sheet",
        href: "https://www.ssa.gov/cola/factsheets/2026.html",
      },
      {
        label: "IRS — Rev. Proc. 2025-32 (2026 standard deduction and QBI thresholds)",
        href: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf",
      },
    ],
  },

  "92-35-rule-explained": {
    title: "The 92.35% Rule: SE Tax on $100,000 Is $14,129.55",
    description:
      "You pay SE tax on 92.35% of net profit, not 100%: on $100,000 that is $14,129.55, saving $1,170.45. Schedule SE lines and the $184,500 cap explained.",
    updatedAt: "2026-12-27",
    readTime: 5,
    category: "1099 & Self-Employment Tax",
    lead: "You do not pay the 15.3% self-employment tax on all of your profit. Schedule SE first reduces net earnings to 92.35%, so $100,000 of profit is taxed on a $92,350 base and the SE tax is $14,129.55 — $1,170.45 less than a flat 15.3% of profit.",
    blocks: [
      { type: "h2", text: "Where 92.35% comes from" },
      {
        type: "p",
        text: "Payroll tax totals 15.3%: 12.4% for Social Security and 2.9% for Medicare. For an employee, half (7.65%) comes out of wages and the employer pays the other 7.65%, which the employer deducts as a business expense. A freelancer pays both halves, so the tax law first shrinks the base by that employer-equivalent 7.65%: 100% minus 7.65% is 92.35%. The reduction is built into Schedule SE — you never claim it as a separate deduction, and it applies before any rate or cap is considered. The full picture is in [self-employment tax explained for 2026](/blog/self-employment-tax-explained-2026).",
      },
      { type: "h2", text: "Schedule SE, line by line on $100,000" },
      {
        type: "table",
        caption:
          "Hypothetical: $100,000 net nonfarm profit, no W-2 wages, no church-employee income, 2026 Schedule SE.",
        head: ["Schedule SE line", "What happens", "Amount"],
        rows: [
          ["1a / 2 / 3", "Net nonfarm profit carried from Schedule C", "$100,000.00"],
          ["4a", "Multiply line 3 by 92.35%", "$92,350.00"],
          ["4c", "Combined net earnings (stop here if under $400)", "$92,350.00"],
          ["6", "Total SE earnings subject to tax", "$92,350.00"],
          ["7", "2026 Social Security wage base", "$184,500.00"],
          ["9", "Wage base minus W-2 Social Security wages ($0 here)", "$184,500.00"],
          ["10", "Smaller of line 6 or 9, × 12.4% Social Security", "$11,451.40"],
          ["11", "Line 6 × 2.9% Medicare", "$2,678.15"],
          ["12", "Total self-employment tax", "$14,129.55"],
          ["13", "Half of line 12 — deduction in figuring AGI", "$7,064.78"],
        ],
      },
      {
        type: "p",
        text: "Two checks on the arithmetic: $92,350 × 12.4% = $11,451.40 and $92,350 × 2.9% = $2,678.15, which sum to $14,129.55. Skipping the 92.35% step would give $100,000 × 15.3% = $15,300, overstating the tax by $1,170.45. Line 13 then sends half the tax, $7,064.78, to Schedule 1 as an adjustment to income; it lowers income tax, not the SE tax on line 12.",
      },
      { type: "h2", text: "The $400 floor uses the reduced base" },
      {
        type: "p",
        text: "The stop rule on line 4c compares the already-reduced figure with $400. Profit of $433 becomes $399.88 after the 92.35% multiplier, so no SE tax is due; profit of $434 becomes $400.80 and the full base is taxed, producing $61.32. In other words the practical profit threshold for a single business is about $433, not $400 — and earnings from multiple businesses are combined before the test.",
      },
      { type: "h2", text: "How the rule interacts with the wage-base cap" },
      {
        type: "p",
        text: "The $184,500 cap for 2026 is compared with the reduced base, after W-2 Social Security wages are subtracted on line 9. With $195,000 of profit and no W-2 job, the base is $195,000 × 92.35% = $180,082.50, which is below the cap, so the entire base bears the 12.4% Social Security part: $22,330.23, plus Medicare of $5,222.39, for $27,552.62 total. Raw profit above $184,500 does not by itself mean any of it escapes the Social Security part.",
      },
      {
        type: "p",
        text: "W-2 wages change the answer more than most people expect. With $150,000 of W-2 Social Security wages and $60,000 of freelance profit, the base is $55,410 but only $34,500 of wage-base room remains, so Social Security tax is $34,500 × 12.4% = $4,278.00 while Medicare is $55,410 × 2.9% = $1,606.89 — $5,884.89 in total, with a half-SE deduction of $2,942.45. The [1099 tax calculator](/tools/1099-tax-calculator) applies the multiplier and the cap in this order.",
      },
      { type: "h2", text: "Additional Medicare Tax also uses the reduced base" },
      {
        type: "p",
        text: "The extra 0.9% Additional Medicare Tax applies to SE income above $200,000 (single), $250,000 (married filing jointly) or $125,000 (married filing separately), figured on the 92.35%-adjusted amount and coordinated with Medicare wages. That means a single freelancer needs profit well above $200,000 — roughly $216,600 — before the adjusted base alone crosses the threshold. The additional tax is computed on Form 8959, and unlike regular SE tax, none of it is included in the half-SE deduction.",
      },
      { type: "h2", text: "What the rule does not do" },
      {
        type: "ul",
        items: [
          "It does not reduce income tax directly — the half-SE deduction on line 13 is the income-tax relief.",
          "It does not apply to gross receipts: expenses come off first on Schedule C, then 92.35% applies to profit. See [how much to save on a $5,000 project](/blog/how-much-to-save-for-taxes-5000-project) for the order of operations on a single job.",
          "It does not change quarterly due dates or safe harbors; those are covered in the [safe harbor rules guide](/blog/safe-harbor-rules-high-income-freelancers-2026).",
        ],
      },
      {
        type: "callout",
        text: "Quick check for any estimate you are given: below the wage base, SE tax should come out near 14.13% of net profit (92.35% × 15.3%). A figure near 15.3% of profit means the multiplier was skipped.",
      },
    ],
    faqs: [
      {
        q: "Why is it 92.35% and not a round number?",
        a: "It is 100% minus 7.65%, the employer half of the 15.3% payroll tax. The reduction mimics the deduction an employer gets for paying its half, so a freelancer is not taxed on the full profit.",
      },
      {
        q: "Does the 92.35% rule apply to income tax too?",
        a: "No. It only sets the base for self-employment tax on Schedule SE. For income tax, the related relief is the deduction for half of SE tax, taken as an adjustment to income.",
      },
      {
        q: "Is the $400 SE-tax threshold measured before or after 92.35%?",
        a: "After. Schedule SE stops if line 4c, the 92.35%-adjusted combined net earnings, is under $400 — about $433 of profit from one business.",
      },
      {
        q: "If my profit is over $184,500, is the excess free of Social Security tax?",
        a: "Not necessarily. The cap is compared with the 92.35%-adjusted base minus W-2 Social Security wages. Profit of $195,000 produces a $180,082.50 base, still under the 2026 cap, so all of it bears the 12.4% part.",
      },
    ],
    related: [
      "1099-income-under-400-self-employment-tax",
      "self-employment-tax-explained-2026",
      "how-much-to-save-for-taxes-5000-project",
      "safe-harbor-rules-high-income-freelancers-2026",
    ],
    tool: { href: "/tools/1099-tax-calculator", label: "1099 tax calculator" },
    sources: [
      {
        label: "IRS — Schedule SE (Form 1040), 2026",
        href: "https://www.irs.gov/pub/irs-pdf/f1040sse.pdf",
      },
      { label: "IRS — Topic No. 554, self-employment tax", href: "https://www.irs.gov/taxtopics/tc554" },
      {
        label: "IRS — Self-employment tax (Social Security and Medicare taxes)",
        href: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes",
      },
      {
        label: "SSA — 2026 Social Security wage base fact sheet",
        href: "https://www.ssa.gov/cola/factsheets/2026.html",
      },
    ],
  },

  "how-much-to-save-for-taxes-5000-project": {
    title: "Taxes on a $5,000 Project: How Much to Set Aside",
    description:
      "On a $5,000 project with a 10% fee, SE tax is $635.83 on $4,500 net profit. See the full set-aside math, with and without other income, for 2026.",
    updatedAt: "2026-12-27",
    readTime: 5,
    category: "Platform Fees & Gig Work",
    lead: "On a $5,000 project with a 10% platform fee, you report $5,000 of gross income, deduct the $500 fee, and pay self-employment tax of $635.83 on the $4,500 of net profit. How much more to reserve for income tax depends on your other income — from $0 if this is your only income to about $722 in the stacking example below.",
    blocks: [
      { type: "h2", text: "First, gross is not net — and the IRS taxes net profit" },
      {
        type: "p",
        text: "A common error is treating the $4,500 that reaches your bank as the amount the IRS taxes and never reporting the $5,000. The correct reporting is gross receipts of $5,000 on Schedule C, the $500 platform fee deducted as commissions and fees, and tax figured on the $4,500 of net profit that remains (assuming no other expenses). The tax is the same either way in this simple case, but gross reporting is what matches platform records and any Form 1099-K. The reporting mechanics are in [are Upwork fees tax-deductible?](/blog/are-upwork-fees-tax-deductible). Note also that 10% is only an example fee: as of December 2026 Upwork charges a variable 0–15% per contract, so use the fee on your actual contract.",
      },
      { type: "h2", text: "Step 1: self-employment tax is $635.83" },
      {
        type: "p",
        text: "SE tax is 15.3% of 92.35% of net profit: $4,500 × 92.35% = $4,155.75, and $4,155.75 × 15.3% = $635.83. That is about 14.13% of net profit, or 12.7% of the $5,000 gross. Half of it, $317.92, is deductible in figuring adjusted gross income, which matters in step 2. The [Upwork fee and tax calculator](/tools/upwork-fee-and-tax-calculator) runs this sequence with your own fee percentage.",
      },
      { type: "h2", text: "Step 2: income tax depends on what the project stacks on" },
      {
        type: "p",
        text: "There is no single income-tax rate for one project, because income tax is figured on your whole year. Two labelled scenarios show the range. Scenario A: this is your only income. After the half-SE deduction your adjusted gross income is $4,182.08, well under the 2026 standard deduction of $16,100 for a single filer, so federal income tax is $0 and the total reserve is just the $635.83 of SE tax. Scenario B: the project stacks on top of substantial other income, so every extra dollar is taxed at your marginal rate. Assuming — as an explicit illustration, not a promise about your bracket — a 22% marginal rate and eligibility for the 20% QBI deduction on the $4,500 of profit, the extra taxable income is $4,500 − $317.92 − $900 = $3,282.08, and the extra income tax is $3,282.08 × 22% = $721.66.",
      },
      {
        type: "table",
        caption:
          "Hypothetical $5,000 project, 10% platform fee, no other expenses, single filer, 2026. Scenario B assumes a 22% marginal rate and full QBI eligibility, stated for illustration.",
        head: ["Line", "Scenario A: only income", "Scenario B: stacks on other income"],
        rows: [
          ["Gross receipts reported", "$5,000.00", "$5,000.00"],
          ["Platform fee deducted (10% example)", "−$500.00", "−$500.00"],
          ["Net profit", "$4,500.00", "$4,500.00"],
          ["SE tax (15.3% of 92.35% of profit)", "$635.83", "$635.83"],
          ["Half-SE deduction", "$317.92", "$317.92"],
          ["Federal income tax on this project", "$0.00", "$721.66"],
          ["Total to set aside", "$635.83", "$1,357.49"],
          ["As % of net profit ($4,500)", "14.1%", "30.2%"],
          ["As % of gross ($5,000)", "12.7%", "27.1%"],
        ],
      },
      {
        type: "p",
        text: "Without QBI eligibility, scenario B income tax would be $4,182.08 × 22% = $920.06 and the total reserve $1,555.89. A lower marginal bracket lowers the income-tax line proportionally. The honest answer is a range driven by your bracket, not one percentage — which is why any single effective-rate figure for a project should be treated with suspicion.",
      },
      { type: "h2", text: "The 25–30% rule, with its base stated" },
      {
        type: "p",
        text: "The familiar advice to set aside 25–30% only works if the base is consistent. Applied to net profit, it gives $1,125 to $1,350 on this project — close to scenario B. Applied to gross billings it gives $1,250 to $1,500, over-reserving when fees are large. Use net profit as the base, label it a rule of thumb, and true it up against your actual bracket and state tax: state income tax, where it applies, is extra on top of every figure above. Compare fee levels before assuming 10% in [Upwork vs Fiverr fees compared](/blog/upwork-vs-fiverr-fees-us-developers-2026), and keep the underlying rate straight with [self-employment tax explained](/blog/self-employment-tax-explained-2026).",
      },
      { type: "h2", text: "A practical routine" },
      {
        type: "ul",
        items: [
          "On payment day, move the reserve into a separate savings account — before the money mixes with spending money.",
          "Record gross, fee and net separately so Schedule C reporting is already done.",
          "Re-estimate quarterly: if your year is tracking toward scenario A, release the excess; if toward scenario B, top the reserve up.",
          "Pay through quarterly estimates rather than waiting for April, to avoid underpayment penalties.",
        ],
      },
      {
        type: "callout",
        text: "Reserve on net profit, not gross: 25–30% of the $4,500 profit is $1,125–$1,350 here. If this project is your only income, the true federal bill is the $635.83 of SE tax and the rest of the reserve comes back to you.",
      },
    ],
    faqs: [
      {
        q: "How much tax do I owe on a $5,000 freelance project?",
        a: "With a 10% platform fee and no other expenses, SE tax is $635.83 on $4,500 of net profit. Federal income tax ranges from $0 if it is your only income (the $16,100 single standard deduction covers it) to about $722 in a 22%-marginal-rate stacking example with QBI. State tax is extra.",
      },
      {
        q: "Should I set aside 25–30% of gross or net?",
        a: "Net profit — after platform fees and business expenses. On this project that is $1,125–$1,350. Using gross over-reserves whenever fees are significant, and the rule is only a rule of thumb until you know your bracket.",
      },
      {
        q: "Do I report the $5,000 or the $4,500?",
        a: "Report $5,000 of gross receipts and deduct the $500 fee on Schedule C line 10. Tax is figured on the $4,500 net profit, and gross reporting matches platform records and any 1099-K.",
      },
      {
        q: "What if my platform fee is not 10%?",
        a: "Substitute your actual fee. Upwork fees are variable at 0–15% per contract as of December 2026 and Fiverr charges sellers 20%, so net profit — and therefore SE tax at about 14.13% of profit — moves with the fee.",
      },
    ],
    related: [
      "are-upwork-fees-tax-deductible",
      "upwork-vs-fiverr-fees-us-developers-2026",
      "self-employment-tax-explained-2026",
    ],
    tool: { href: "/tools/upwork-fee-and-tax-calculator", label: "Upwork fee and tax calculator" },
    sources: [
      {
        label: "IRS — Self-employment tax (Social Security and Medicare taxes)",
        href: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes",
      },
      {
        label: "IRS — Rev. Proc. 2025-32 (2026 standard deduction and QBI thresholds)",
        href: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf",
      },
      {
        label: "IRS — Instructions for Schedule C (Form 1040)",
        href: "https://www.irs.gov/instructions/i1040sc",
      },
      { label: "Upwork — Freelancer pricing (variable 0–15% service fee)", href: "https://www.upwork.com/pricing/freelancer" },
    ],
  },

  "home-office-deduction-2026": {
    title: "Home Office Deduction 2026: Simplified vs Regular",
    description:
      "Simplified home office pays $5 per sq ft up to $1,500; the regular method paid $6,520 in our example. Eligibility, Form 8829 and line 30 for 2026.",
    updatedAt: "2026-12-27",
    readTime: 5,
    category: "Deductions & Records",
    lead: "For 2026 the simplified home office deduction pays $5 per square foot up to 300 square feet — a $1,500 maximum. The regular method, based on actual expenses, is often worth far more for renters in expensive housing: $6,520 in the worked example below, against $750 simplified for the same 150-square-foot office.",
    blocks: [
      { type: "h2", text: "Eligibility comes before arithmetic" },
      {
        type: "p",
        text: "Both methods require a specific area of your home used regularly and exclusively for your trade or business. A desk in the corner of a room that is also a guest room or dining area generally fails the exclusive-use test; a defined area does not need walls, but it does need to be used only for business. The space must also be your principal place of business, a place where you regularly meet clients in the normal course of business, or a separate structure used for the business.",
      },
      {
        type: "ul",
        items: [
          "Administrative or management work counts toward principal place if you have no other fixed location where you do that work.",
          "Storage of inventory or product samples can qualify even without exclusive use, if the home is your sole fixed business location.",
          "Licensed daycare and certain rental uses have their own rules and are outside this guide.",
          "Employees generally cannot claim the deduction; this is a self-employed Schedule C item.",
        ],
      },
      { type: "h2", text: "The simplified method: $5 per square foot" },
      {
        type: "p",
        text: "Multiply the office area by $5, capped at 300 square feet, so the deduction ranges up to $1,500. A 150-square-foot office gives $750. You still claim other business expenses such as supplies normally, you do not deduct depreciation, and there is no carryover of any unused amount to a later year. The amount goes directly on Schedule C, line 30 — no Form 8829. Exclusive and regular use are still required; simplified describes the arithmetic, not the eligibility.",
      },
      { type: "h2", text: "The regular method: actual expenses on Form 8829" },
      {
        type: "p",
        text: "The regular method deducts direct expenses of the office itself at 100% — painting or repairing only that room, for example — plus the business percentage of indirect expenses for the whole home: rent or mortgage interest, property tax, insurance, utilities and general repairs. Owners also claim depreciation on the business portion of the home. Everything is computed on Form 8829 and the result flows to Schedule C, line 30. The deduction generally cannot create a loss from the home use; excess amounts carry forward to later years, unlike the simplified method.",
      },
      {
        type: "table",
        caption:
          "Hypothetical renter: 1,000 sq ft home, 150 sq ft office (15% business use), 2026. Same office under both methods.",
        head: ["Item", "Simplified method", "Regular method"],
        rows: [
          ["Basis", "150 sq ft × $5", "15% of indirect expenses + direct expenses"],
          ["Rent ($36,000/year × 15%)", "—", "$5,400.00"],
          ["Utilities ($3,600/year × 15%)", "—", "$540.00"],
          ["Renters insurance ($1,200/year × 15%)", "—", "$180.00"],
          ["Direct office repair (100%)", "—", "$400.00"],
          ["Home office deduction", "$750.00", "$6,520.00"],
          ["Form", "Schedule C line 30 only", "Form 8829 → Schedule C line 30"],
          ["Depreciation / carryover", "None / none", "Owners claim depreciation / excess carries forward"],
        ],
      },
      {
        type: "p",
        text: "The $5,770 difference between methods reduces net profit, so below the Social Security wage base it saves roughly $5,770 × 14.13% ≈ $815 of SE tax alone, plus income tax at your marginal rate — assuming enough business profit to absorb the regular-method deduction. See the effect on your own profit in the [1099 tax calculator](/tools/1099-tax-calculator).",
      },
      { type: "h2", text: "Renters, owners and the depreciation catch" },
      {
        type: "p",
        text: "Renters usually gain most from the regular method because rent is a large indirect expense and there is no depreciation complication. Owners deduct mortgage interest and property tax by percentage, but the depreciation they claim — or could have claimed, since basis is reduced by depreciation allowed or allowable — is generally recaptured as income when the home is sold. Years using the simplified method claim no depreciation and create no such recapture for those years. You may switch methods from year to year, which makes simplified attractive in low-profit years and regular attractive when housing costs or profit are high.",
      },
      { type: "h2", text: "Records that support either method" },
      {
        type: "ul",
        items: [
          "Measurements: office square footage and total home square footage, with a simple floor plan or photos.",
          "For the regular method: lease or mortgage statements, property tax bills, insurance, utility bills and repair receipts for the whole year.",
          "Evidence of exclusive business use: photos of the workspace and a note of how the space is used.",
          "Profit records showing the deduction does not exceed the business income limit for the regular method.",
        ],
      },
      {
        type: "p",
        text: "Home office is one line in a wider deduction picture: compare it with the other items in [top tax write-offs for digital marketers](/blog/top-tax-write-offs-digital-marketers-2026) and keep the paperwork inside the system in [how to track business expenses](/blog/track-business-expenses-freelancer). Because the deduction lowers net profit, it also lowers SE tax — the rate mechanics are in [self-employment tax explained](/blog/self-employment-tax-explained-2026).",
      },
      {
        type: "callout",
        text: "Rule of comparison: if 15% of your annual housing costs is well above $1,500, price the regular method before defaulting to simplified. In high-rent cities the gap is routinely several thousand dollars of deduction.",
      },
    ],
    faqs: [
      {
        q: "How much is the simplified home office deduction in 2026?",
        a: "$5 per square foot of office space, up to 300 square feet, so the maximum is $1,500. A 150-square-foot office gives $750. It is entered on Schedule C line 30 without Form 8829.",
      },
      {
        q: "Where does the regular method go on the tax return?",
        a: "Actual expenses are computed on Form 8829 and the allowable amount flows to Schedule C, line 30. Direct office expenses are deducted at 100%; indirect home expenses at your business-use percentage.",
      },
      {
        q: "Can I claim it if I rent?",
        a: "Yes. Renters deduct the business percentage of rent, utilities and renters insurance under the regular method, or use the simplified $5-per-square-foot method. Owning is not required.",
      },
      {
        q: "Can I switch between simplified and regular each year?",
        a: "Yes, you choose annually. Simplified years claim no depreciation and have no carryover; regular-method excess over the income limit carries forward, and owners face depreciation recapture on sale for regular-method years.",
      },
      {
        q: "Does the home office deduction reduce self-employment tax?",
        a: "Yes, indirectly: it reduces Schedule C net profit, and SE tax is figured on 92.35% of that profit. A $5,770 larger deduction saves roughly $815 of SE tax below the wage base, plus income tax.",
      },
    ],
    related: [
      "top-tax-write-offs-digital-marketers-2026",
      "track-business-expenses-freelancer",
      "self-employment-tax-explained-2026",
    ],
    tool: { href: "/tools/1099-tax-calculator", label: "1099 tax calculator" },
    sources: [
      {
        label: "IRS — Simplified option for home office deduction",
        href: "https://www.irs.gov/businesses/small-businesses-self-employed/simplified-option-for-home-office-deduction",
      },
      { label: "IRS — Topic No. 509, business use of home", href: "https://www.irs.gov/taxtopics/tc509" },
      {
        label: "IRS — Instructions for Schedule C (Form 1040)",
        href: "https://www.irs.gov/instructions/i1040sc",
      },
    ],
  },
};
