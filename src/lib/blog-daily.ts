// Daily posts published under the 2026-12-27 keyword-validation rules.
// Pure data, relative imports only, so vite-plugin-prerender.ts can
// import this module in the Node build context exactly like the
// Batch 2 refresh files.
import type { RefreshPost } from "./blog-refresh-types";

export const DAILY: Record<string, RefreshPost> = {
  "january-15-2027-quarterly-tax-payment": {
    title: "January 15, 2027 Quarterly Tax Payment (Q4 2026)",
    description:
      "The Q4 2026 estimated tax payment is due Friday, January 15, 2027. Who must pay, who can skip by filing by February 1, and safe-harbor catch-up examples.",
    updatedAt: "2026-12-27",
    readTime: 6,
    category: "Quarterly estimated taxes",
    lead: "The fourth-quarter 2026 estimated tax payment is due Friday, January 15, 2027, and it covers income earned from September 1 through December 31, 2026. If you file your 2026 return by February 1, 2027 and pay the full balance you owe, the IRS lets you skip this January payment entirely. Otherwise, January 15 is your last chance to top up to a safe harbor — 90% of your 2026 tax, or 100% of your 2025 tax (110% if your 2025 adjusted gross income was over $150,000) — before the underpayment penalty keeps accruing at 8% a year in early 2027.",
    blocks: [
      { type: "h2", text: "What the January 15, 2027 payment actually covers" },
      {
        type: "p",
        text: "Estimated tax periods are not calendar quarters. The payment due January 15, 2027 is the fourth installment for the 2026 tax year, and it covers income you earned from September 1 to December 31, 2026 — the longest of the four periods. The full 2026 schedule was April 15, June 15 and September 15, 2026, plus this January 15, 2027 date. When you pay, designate it as a 2026 Form 1040-ES payment, not a 2027 payment, or the IRS will credit it to the wrong year.",
      },
      {
        type: "table",
        caption: "2026 estimated tax due dates (federal)",
        head: ["Installment", "Income period", "Due date"],
        rows: [
          ["1st", "Jan 1 – Mar 31, 2026", "April 15, 2026"],
          ["2nd", "Apr 1 – May 31, 2026", "June 15, 2026"],
          ["3rd", "Jun 1 – Aug 31, 2026", "September 15, 2026"],
          ["4th", "Sep 1 – Dec 31, 2026", "January 15, 2027"],
        ],
      },
      { type: "h2", text: "Who must make the January payment — and who can skip it" },
      {
        type: "p",
        text: "You generally have to pay estimated tax for 2026 if both of these are true: you expect to owe at least $1,000 after subtracting withholding and refundable credits, and your withholding plus credits will be less than the smaller of 90% of your 2026 tax or 100% of the tax on your 2025 return (110% if your 2025 adjusted gross income was more than $150,000, or more than $75,000 if married filing separately). The 2025 return must cover a full 12 months for the prior-year safe harbor to count. Our [safe harbor rules guide](/blog/safe-harbor-rules-high-income-freelancers-2026) works through the 90/100/110 choice in detail.",
      },
      {
        type: "table",
        caption: "January 15, 2027: pay or skip?",
        head: ["Your situation", "January 15 payment"],
        rows: [
          [
            "You will owe under $1,000 for 2026 after withholding and credits",
            "No estimated payment required",
          ],
          [
            "Withholding alone already reaches 90% of 2026 tax or 100%/110% of 2025 tax",
            "No January payment needed to avoid the penalty",
          ],
          [
            "You file your 2026 return by February 1, 2027 and pay the full balance",
            "Skip the January payment — the IRS waives the fourth installment",
          ],
          [
            "None of the above, and earlier installments were short",
            "Pay on January 15 to stop the penalty growing on the Q4 shortfall",
          ],
        ],
      },
      {
        type: "p",
        text: "The February 1 option exists because January 31, 2027 falls on a Sunday. It only helps if you can genuinely finish the return that early — you need your 1099 forms and final expense numbers in hand, and the full balance paid with the return. If any piece is missing, paying the January installment on time is the safer move; the payment is credited against your 2026 bill either way.",
      },
      { type: "h2", text: "How much to pay on January 15: safe-harbor catch-up examples" },
      {
        type: "p",
        text: "Work backwards from a safe harbor, subtract what you already paid in the first three installments (plus any withholding), and the remainder is your January amount. Three hypothetical examples, assuming no withholding:",
      },
      {
        type: "table",
        caption: "Hypothetical January 15 catch-up amounts",
        head: ["Example", "Safe-harbor target", "Paid Apr–Sep", "Pay Jan 15, 2027"],
        rows: [
          [
            "2025 tax was $12,000 (AGI under $150,000)",
            "100% of 2025 tax = $12,000",
            "$7,500 (3 × $2,500)",
            "$4,500",
          ],
          [
            "2025 tax was $40,000 (AGI over $150,000)",
            "110% of 2025 tax = $44,000",
            "$30,000 (3 × $10,000)",
            "$14,000",
          ],
          [
            "2026 tax will be about $20,000",
            "90% of 2026 tax = $18,000",
            "$13,500 (3 × $4,500)",
            "$4,500",
          ],
        ],
      },
      {
        type: "p",
        text: "One limit to catch-up payments: the underpayment penalty is figured separately for each installment period. A big January payment stops the penalty from growing on the fourth-quarter shortfall, but it does not erase penalty that already accrued on short April, June or September installments. Withholding is the exception — tax withheld from a W-2 paycheck is treated as paid evenly across the year, so increasing withholding late in December can still fix earlier periods in a way a January estimated payment cannot. To estimate your full-year 2026 tax before choosing a target, run your numbers through the [1099 tax calculator](/tools/1099-tax-calculator), which includes the quarterly split.",
      },
      { type: "h2", text: "How to pay (EFTPS no longer works for individuals)" },
      {
        type: "ul",
        items: [
          "IRS Direct Pay or your IRS online account: choose Form 1040-ES and tax year 2026. Both are free from a bank account and give immediate confirmation.",
          "EFTPS closed to individual payments in mid-November 2026, so do not rely on a saved EFTPS schedule for this installment — check that any payment you think you scheduled actually went through.",
          "By mail: send Form 1040-ES voucher 4 with a check or money order, postmarked by January 15, 2027. Keep the certified-mail receipt.",
          "Paying early is fine. A payment made in late December 2026 still counts as the fourth 2026 installment as long as you designate it that way.",
        ],
      },
      { type: "h2", text: "State payments due the same day" },
      {
        type: "p",
        text: "California's fourth installment is also due January 15, 2027, and it is 30% of the year's California estimate — see [California quarterly estimated taxes](/blog/quarterly-estimated-taxes-california-2026) for the 30/40/0/30 schedule. Texas has no personal income tax, so Texas freelancers owe only the federal payment; the [Texas quarterly taxes guide](/blog/how-to-pay-quarterly-taxes-texas) covers that setup. Other states set their own dates and percentages, so check your state revenue department before assuming January 15 applies.",
      },
      { type: "h2", text: "If you miss January 15" },
      {
        type: "p",
        text: "Pay as soon as you can rather than waiting for April. The underpayment penalty is essentially interest on the shortfall, and the rate for individuals rises to 8% a year for the first quarter of 2027, compounded daily. Every week of delay adds penalty on the unpaid amount, while a late payment still counts toward your 2026 balance. If your income arrived unevenly during 2026 — most of it in the fall, for example — Form 2210 Schedule AI (the annualized income installment method) may reduce the penalty by matching installments to when the income was actually earned.",
      },
      {
        type: "callout",
        text: "Estimates only: these examples use hypothetical figures and federal rules for the 2026 tax year. Your required payment depends on your full return, so confirm your number against IRS Publication 505 or with a qualified tax professional.",
      },
    ],
    faqs: [
      {
        q: "Is the January 15, 2027 payment for 2026 or 2027 taxes?",
        a: "It is the fourth installment for the 2026 tax year, covering income earned September 1 to December 31, 2026. Designate it as a 2026 Form 1040-ES payment so it is credited to the right year.",
      },
      {
        q: "Can I skip the January estimated tax payment if I file early?",
        a: "Yes. If you file your 2026 return by February 1, 2027 (January 31 is a Sunday) and pay the full amount you owe with the return, you do not have to make the January 15 payment and no fourth-quarter penalty applies.",
      },
      {
        q: "What if I owe less than $1,000 for 2026?",
        a: "No estimated tax payment is required if your total 2026 tax minus withholding and refundable credits is under $1,000. You still pay the balance when you file.",
      },
      {
        q: "What happens if I miss the January 15, 2027 deadline?",
        a: "Pay as soon as possible. The underpayment penalty accrues like interest on the shortfall — 8% a year for individuals in the first quarter of 2027 — until the amount is paid or April 15, 2027, whichever comes first.",
      },
      {
        q: "Does a bigger January payment fix short payments from earlier in 2026?",
        a: "Only partly. The penalty is figured per installment period, so a January catch-up stops further penalty on the fourth-quarter shortfall but does not erase penalty already accrued on short April, June or September installments. W-2 withholding is treated as paid evenly all year, which is why late-December withholding increases can fix earlier periods.",
      },
    ],
    related: [
      "safe-harbor-rules-high-income-freelancers-2026",
      "how-to-pay-quarterly-taxes-texas",
      "quarterly-estimated-taxes-california-2026",
    ],
    tool: { href: "/tools/1099-tax-calculator", label: "1099 Tax Calculator" },
    sources: [
      {
        label: "IRS Publication 505, Tax Withholding and Estimated Tax",
        href: "https://www.irs.gov/publications/p505",
      },
      {
        label: "IRS Form 1040-ES, Estimated Tax for Individuals",
        href: "https://www.irs.gov/forms-pubs/about-form-1040-es",
      },
      {
        label: "IRS: Estimated taxes — who must pay and due dates",
        href: "https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes",
      },
      {
        label: "IRS newsroom: interest rates increase for the first quarter of 2027 (8%)",
        href: "https://www.irs.gov/newsroom/interest-rates-increase-for-the-first-quarter-of-2027",
      },
    ],
  },
};
