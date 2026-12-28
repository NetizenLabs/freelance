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

  "solo-401k-contribution-deadline-2026-freelancer": {
    title: "Solo 401(k) Contribution Deadline 2026 for Freelancers",
    description:
      "Elect solo 401(k) employee deferrals by December 31, 2026; fund the employer share by April 15, 2027, or October 15 on extension. 2026 limits and examples.",
    updatedAt: "2026-12-28",
    readTime: 7,
    category: "Deductions and records",
    lead: "A solo 401(k) has two 2026 deadlines, not one. If your plan already exists, your employee elective deferral for 2026 must be elected by Thursday, December 31, 2026 — the money itself can be deposited later. The employer contribution can wait until April 15, 2027, or October 15, 2027 if you file a timely extension. The one exception: a sole proprietor with no employees opening a brand-new plan may, for the plan's first year only, adopt it and make the employee deferral as late as April 15, 2027, with no extension allowed for that piece. For 2026 the employee limit is $24,500 and the overall limit is $72,000, before catch-up contributions.",
    blocks: [
      { type: "h2", text: "The 2026 solo 401(k) deadlines in one table" },
      {
        type: "table",
        caption: "Solo 401(k) deadlines for the 2026 tax year (calendar-year sole proprietor)",
        head: ["Date", "What must happen", "Who it applies to"],
        rows: [
          ["December 31, 2026", "Elect your 2026 employee deferral in writing under an existing plan", "Sole proprietors and single-member LLC owners with a plan already adopted"],
          ["Last 2026 payroll", "Deferral withheld from 2026 W-2 wages", "S-corporation and C-corporation owners who pay themselves a salary"],
          ["April 15, 2027", "Deposit 2026 contributions if you do not extend; last day to adopt a first-year plan and make first-year employee deferrals", "Sole proprietors; the first-year rule is sole proprietors with no employees only"],
          ["October 15, 2027", "Deposit the 2026 employer contribution with a timely filed extension", "Sole proprietors on extension"],
        ],
      },
      {
        type: "p",
        text: "The split exists because the two halves are different kinds of contribution. The employee half is an elective deferral — pay you choose to put into the plan instead of taking — so the choice has to be made while the year's pay is still yours to direct. The employer half is a nonelective (profit-sharing) contribution the business decides on after the year's profit is known, so the IRS lets it be paid by the return due date, including extensions, and still count for 2026.",
      },
      { type: "h2", text: "December 31, 2026: elect the employee deferral" },
      {
        type: "p",
        text: "For a sole proprietor there is no payroll to withhold from, so the election is a written record in your plan files: the dollar amount (or percentage of net earnings), and whether it is pre-tax or Roth if your plan offers both. Date it on or before December 31, 2026 and keep it with the plan document. The deposit can follow in 2027, by the return due date including extensions, as long as the plan was adopted by year-end. Miss the election and no extension brings the 2026 employee deferral back — that is up to $24,500 of contribution room gone, even though the employer window stays open.",
      },
      {
        type: "p",
        text: "If you run an S corporation and pay yourself W-2 wages, the rule is stricter in practice: the plan must be adopted and the deferral elected before the last 2026 payroll runs, because the deferral has to come out of an actual 2026 paycheck. Once the final paycheck is paid, there is no 2026 salary left to defer.",
      },
      { type: "h2", text: "The first-year exception: April 15, 2027 for a brand-new plan" },
      {
        type: "p",
        text: "SECURE 2.0 created a narrow exception for people starting late. A sole proprietor who owns the whole unincorporated business and is its only employee can adopt a new solo 401(k) after year-end and, for the first plan year only, elect and deposit employee deferrals for 2026 as late as April 15, 2027 — the return due date without regard to extensions. Three limits matter: it is first-year only, so 2027 deferrals follow the normal December 31 election rule; an extension to October does not move this April 15 date; and it does not cover S corporations or businesses with other employees. If you already adopted a plan during 2026, this exception is not yours to use for 2026 — elect by December 31.",
      },
      { type: "h2", text: "2026 contribution limits" },
      {
        type: "table",
        caption: "Solo 401(k) limits for 2026 (IRS Notice 2025-67)",
        head: ["Limit", "2026 amount"],
        rows: [
          ["Employee elective deferral", "$24,500"],
          ["Catch-up contribution, age 50 or over", "$8,000 more"],
          ["Catch-up contribution, ages 60 to 63", "$11,250 instead of $8,000"],
          ["Overall annual additions (employee + employer, excluding catch-up)", "$72,000, and no more than 100% of compensation"],
          ["Compensation that can be counted", "$360,000"],
        ],
      },
      {
        type: "p",
        text: "The $24,500 employee limit is per person across all 401(k) plans, not per plan. If you also defer into a W-2 employer's 401(k) in 2026, the two deferrals share the one $24,500 ceiling, even though the employer contribution to your solo plan is figured separately from your side business's earnings. Your plan document can also set lower limits than the IRS maximums, so check it before assuming the full amounts are available.",
      },
      { type: "h2", text: "How much can you contribute on $80,000 of profit?" },
      {
        type: "p",
        text: "For a sole proprietor, the employer contribution is up to 25% of compensation, but compensation means net earnings after deducting one-half of self-employment tax and the contribution itself. The IRS Publication 560 rate table turns that circular 25% into an effective 20% of net earnings after the half-SE-tax deduction. Two hypothetical examples, both under age 50, no W-2 job, no other plan, and assuming the full employee deferral is elected by December 31, 2026:",
      },
      {
        type: "table",
        caption: "Hypothetical maximum solo 401(k) contributions, 2026",
        head: ["Step", "$80,000 net profit", "$150,000 net profit"],
        rows: [
          ["Self-employment tax: 15.3% of 92.35% of profit", "$11,303.64", "$21,194.33"],
          ["One-half of SE tax", "$5,651.82", "$10,597.16"],
          ["Employer maximum: 20% of (profit − half SE tax)", "$14,869.64", "$27,880.57"],
          ["Employee deferral maximum", "$24,500", "$24,500"],
          ["Combined maximum", "$39,369.64", "$52,380.57"],
        ],
      },
      {
        type: "p",
        text: "Neither example hits the $72,000 overall cap; the binding limits are the $24,500 deferral ceiling and the 20%-effective employer formula. Run your own profit figure through the [1099 tax calculator](/tools/1099-tax-calculator) first to see the self-employment tax line, then apply the steps above — and use the Publication 560 worksheet for your final number, because spouse participation, other employees, or a partial year change the computation. How the 15.3% rate and the 92.35% base work is covered in [self-employment tax explained for 2026](/blog/self-employment-tax-explained-2026).",
      },
      { type: "h2", text: "What the contribution does — and does not — reduce" },
      {
        type: "ul",
        items: [
          "Pre-tax employee deferrals and employer contributions reduce your federal income tax for 2026. They do not reduce self-employment tax: Schedule SE is figured on net profit before retirement contributions.",
          "Roth deferrals, if your plan allows them, are taxed in 2026 and qualified withdrawals in retirement are tax-free. The December 31 election should say which type you chose.",
          "A contribution you plan to deposit in 2027 for 2026 still needs cash set aside. Keep it separate from the money for the [January 15, 2027 quarterly tax payment](/blog/january-15-2027-quarterly-tax-payment) so one deadline does not eat the other.",
          "Retirement contributions sit alongside, not inside, Schedule C deductions. Compare them with the expense side in [top tax write-offs for digital marketers](/blog/top-tax-write-offs-digital-marketers-2026) when you plan year-end moves.",
          "Once plan assets reach $250,000 at year-end, an annual Form 5500-EZ filing is generally required for a one-participant plan.",
        ],
      },
      { type: "h2", text: "Year-end checklist before December 31, 2026" },
      {
        type: "ul",
        items: [
          "Confirm the plan document is adopted and signed in 2026, or confirm you qualify for the first-year April 15, 2027 exception and calendar that date instead.",
          "Write and date the employee deferral election: amount, pre-tax or Roth, tax year 2026.",
          "Add up any 2026 deferrals into a W-2 employer's plan so the combined total stays within $24,500 plus any catch-up you qualify for.",
          "Estimate net profit, compute the employer maximum with the 20%-effective formula, and decide the employer amount once final profit is known in early 2027.",
          "Tell the plan custodian in writing which tax year each 2027 deposit belongs to, so a 2026 contribution is not coded as 2027.",
        ],
      },
      {
        type: "callout",
        text: "Estimates only: the examples are hypothetical and assume a calendar-year sole proprietor with no employees and no other retirement plan. Confirm your deadlines and amounts against IRS Publication 560 or with a qualified tax professional before electing or depositing.",
      },
    ],
    faqs: [
      {
        q: "Can I open a solo 401(k) in 2027 and still contribute for 2026?",
        a: "Only under the SECURE 2.0 first-year exception: a sole proprietor with no employees can adopt a new plan and make first-year employee deferrals for 2026 by April 15, 2027, with no extension. If you already had a plan in 2026, the employee deferral had to be elected by December 31, 2026.",
      },
      {
        q: "Does the money have to be deposited by December 31, 2026?",
        a: "No. For an existing plan, December 31, 2026 is the election deadline for the employee deferral. The deposit can be made by the return due date including extensions. The employer contribution is due by April 15, 2027, or October 15, 2027 on a timely extension.",
      },
      {
        q: "What is the maximum solo 401(k) contribution for 2026?",
        a: "The employee deferral limit is $24,500, plus an $8,000 catch-up at age 50 or over ($11,250 at ages 60 to 63). Employee and employer contributions together cannot exceed $72,000 excluding catch-up, or 100% of compensation if that is lower.",
      },
      {
        q: "Why is the employer contribution 20% and not 25% for a sole proprietor?",
        a: "The limit is 25% of compensation, and for a self-employed person compensation is net earnings after one-half of self-employment tax and after the contribution itself. Solving that circle gives an effective 20% of net earnings after the half-SE-tax deduction, which is the rate in the IRS Publication 560 table.",
      },
      {
        q: "Does a solo 401(k) contribution reduce self-employment tax?",
        a: "No. Pre-tax contributions reduce federal income tax, but self-employment tax is computed on net profit before retirement contributions, so the 15.3% SE tax on 92.35% of profit is unchanged.",
      },
    ],
    related: [
      "self-employment-tax-explained-2026",
      "top-tax-write-offs-digital-marketers-2026",
      "january-15-2027-quarterly-tax-payment",
    ],
    tool: { href: "/tools/1099-tax-calculator", label: "1099 Tax Calculator" },
    sources: [
      {
        label: "IRS: One-participant 401(k) plans",
        href: "https://www.irs.gov/retirement-plans/one-participant-401k-plans",
      },
      {
        label: "IRS Publication 560, Retirement Plans for Small Business",
        href: "https://www.irs.gov/publications/p560",
      },
      {
        label: "IRS: 401(k) and profit-sharing plan contribution limits (2026)",
        href: "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits",
      },
      {
        label: "IRS Issue Snapshot: deductibility of employer contributions made after year-end (SECURE 2.0 first-year rule)",
        href: "https://www.irs.gov/retirement-plans/issue-snapshot-deductibility-of-employer-contributions-to-a-401k-plan-made-after-the-end-of-the-tax-year",
      },
    ],
  },
};
