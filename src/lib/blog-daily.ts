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
      "missed-quarterly-estimated-tax-payment-penalty",
      "safe-harbor-rules-high-income-freelancers-2026",
      "how-to-pay-quarterly-taxes-texas",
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
  "missed-quarterly-estimated-tax-payment-penalty": {
    title: "Missed Quarterly Estimated Tax Payment Penalty 2026",
    description:
      "Missed a 2026 quarterly payment? The penalty is interest-like: 6% Apr-Jun, 7% Jul-Dec 2026, 8% from Jan 1, 2027, per installment. Cost per $1,000 inside.",
    updatedAt: "2026-12-29",
    readTime: 7,
    category: "Quarterly estimated taxes",
    lead: "Missing a quarterly estimated tax payment does not trigger a flat fine. The IRS charges an underpayment penalty that works like interest on the amount you were short, counted separately for each installment from its due date until you pay it or April 15, 2027, whichever comes first. For 2026 the annual rate is 6% from April through June, 7% from July through December, and 8% from January 1, 2027. So $1,000 missed on April 15, 2026 costs about $51.01 if you catch up on January 15, 2027 — and about $70.74 if you leave it until April 15, 2027. Paying the shortfall now stops the charge growing on the part you pay.",
    blocks: [
      { type: "h2", text: "What a missed quarterly payment actually costs" },
      {
        type: "p",
        text: "Each of the four 2026 installments — April 15, June 15 and September 15, 2026, and January 15, 2027 — is tested on its own. Paying extra in a later quarter does not erase an earlier shortfall; it only stops that shortfall accruing from the day the money arrives, and payments are applied to the oldest shortfall first. The exact charge is figured on Form 2210, Underpayment of Estimated Tax by Individuals, Estates, and Trusts. Most people do not file it: leave the penalty line blank and the IRS computes the amount and sends a bill, with no interest on the penalty if you pay by the date on the notice.",
      },
      {
        type: "table",
        caption: "Estimated penalty per $1,000 short, by due date and catch-up date (2026 tax year)",
        head: ["Installment due", "If caught up Jan 15, 2027", "If left until Apr 15, 2027"],
        rows: [
          ["April 15, 2026", "$51.01", "$70.74"],
          ["June 15, 2026", "$40.99", "$60.71"],
          ["September 15, 2026", "$23.78", "$43.51"],
          ["January 15, 2027", "$0 (on time)", "$19.73"],
        ],
      },
      {
        type: "p",
        text: "How these figures are computed: shortfall x annual rate x days late / 365, split at each rate change. The rates are the IRS underpayment rates for individuals: 6% for April to June 2026, 7% for July to December 2026, and 8% for January to March 2027, announced in IR-2026-144 on November 24, 2026; for this penalty the 8% rate also covers April 1 to 15, 2027. These are estimates to the cent from that formula — Form 2210 is the final computation, and it also accounts for withholding, which is generally treated as paid evenly through the year.",
      },
      { type: "h2", text: "A worked example: $3,000 due each quarter, nothing paid" },
      {
        type: "p",
        text: "Hypothetical: your required annual payment for 2026 is $12,000, so $3,000 was due on each date, and you paid nothing during the year. If you pay the full $12,000 on January 15, 2027, the fourth installment is on time and only the first three have accrued: about $347.34 in penalty. If you instead wait and pay everything with your return on April 15, 2027, the penalty is about $584.05. Catching up on January 15 saves about $236.71 — the tax itself is the same either way. Estimate your own 2026 tax first with our [1099 tax calculator](/tools/1099-tax-calculator), then compare it with the safe-harbor targets below.",
      },
      {
        type: "table",
        caption: "Hypothetical penalty on four missed $3,000 installments",
        head: ["Catch-up date", "Estimated penalty", "What stops"],
        rows: [
          ["January 15, 2027 (pay $12,000)", "$347.34", "All four installments; Q4 was never late"],
          ["April 15, 2027 (pay with return)", "$584.05", "Penalty stops accruing; tax and any late-payment charges are separate"],
        ],
      },
      { type: "h2", text: "When you owe no penalty at all" },
      {
        type: "p",
        text: "You generally avoid the penalty entirely if any one of these applies: your 2026 return shows you owe less than $1,000 after subtracting withholding and refundable credits; you paid in, on time through withholding and estimated payments, at least 90% of your 2026 tax or 100% of your 2025 tax, whichever is smaller — 110% of 2025 tax if your 2025 adjusted gross income was over $150,000, or over $75,000 if married filing separately; or you had no tax liability for 2025, were a U.S. citizen or resident for all of 2025, and that year covered a full 12 months. Our [safe harbor rules guide](/blog/safe-harbor-rules-high-income-freelancers-2026) works through the 90/100/110 choice with dollar examples.",
      },
      {
        type: "ul",
        items: [
          "Owe less than $1,000 after withholding and refundable credits: no penalty, even with no quarterly payments.",
          "Timely payments reached the smaller safe harbor (90% of 2026 tax, or 100%/110% of 2025 tax): no penalty, even if a large balance is due in April.",
          "No 2025 tax liability and the citizenship and 12-month conditions are met: no penalty.",
          "Income arrived late in the year: the annualized income installment method on Form 2210 Schedule AI may lower or remove the early-quarter penalty, because it matches required installments to when you actually earned the income.",
        ],
      },
      { type: "h2", text: "What to do now if you already missed one" },
      {
        type: "p",
        text: "Pay the shortfall as soon as you can, designated as a 2026 Form 1040-ES payment through IRS Direct Pay or your IRS online account — individual EFTPS payments ended in mid-November 2026. Every day earlier is a day of charge saved: at 7% a $1,000 shortfall costs about 19 cents a day, and at the 8% rate from January 1, 2027 about 22 cents a day. Then check the January 15, 2027 installment specifically: our [January 15, 2027 quarterly tax payment guide](/blog/january-15-2027-quarterly-tax-payment) covers who must pay it and who can skip it by filing and paying in full by February 1, 2027. Do not confuse this penalty with the failure-to-pay charge of 0.5% a month, which only starts on tax still unpaid after the April 15, 2027 filing deadline, plus interest on the unpaid balance.",
      },
      {
        type: "callout",
        text: "Estimates only, not tax advice: the tables assume the regular Form 2210 method, no withholding, and the published 6%, 7% and 8% rates. State estimated-tax penalties are separate and are not covered here. Confirm your figure on Form 2210 or with a qualified tax professional.",
      },
    ],
    faqs: [
      {
        q: "How much is the penalty for missing one quarterly tax payment?",
        a: "It is interest-like, not a flat fine: the amount you were short, times the IRS underpayment rate, times days late divided by 365, figured separately for each installment. For 2026, $1,000 missed on June 15 and caught up on January 15, 2027 costs about $40.99; left until April 15, 2027 it is about $60.71.",
      },
      {
        q: "Does paying extra next quarter fix a missed payment?",
        a: "No. Each installment is tested separately, so a bigger later payment does not erase the earlier shortfall. It does stop the penalty accruing from the day the money arrives, and payments are applied to the oldest shortfall first, which is why catching up early still saves money.",
      },
      {
        q: "Do I need to file Form 2210?",
        a: "Usually not. You can leave the estimated tax penalty line on your return blank and the IRS will figure the penalty and send a bill. File Form 2210 if you want to request a waiver, use the annualized income installment method, or show withholding on actual dates.",
      },
      {
        q: "Can the underpayment penalty be waived?",
        a: "Only in narrow cases, such as a casualty, disaster or other unusual circumstance where imposing it would be unfair, or if you retired after age 62 or became disabled in 2026 or 2025 and had reasonable cause. Ordinary cash-flow problems do not qualify. A waiver is requested on Form 2210.",
      },
      {
        q: "I will owe less than $1,000. Do I still need quarterly payments?",
        a: "Generally no penalty applies if your return shows you owe less than $1,000 after subtracting withholding and refundable credits. Estimated payments you already made do not count toward that $1,000 test; it is about withholding and credits.",
      },
    ],
    related: [
      "january-15-2027-quarterly-tax-payment",
      "safe-harbor-rules-high-income-freelancers-2026",
      "how-to-pay-quarterly-taxes-texas",
    ],
    tool: { href: "/tools/1099-tax-calculator", label: "1099 Tax Calculator" },
    sources: [
      {
        label: "IRS: Underpayment of estimated tax by individuals penalty",
        href: "https://www.irs.gov/payments/underpayment-of-estimated-tax-by-individuals-penalty",
      },
      {
        label: "IRS Publication 505, Tax Withholding and Estimated Tax",
        href: "https://www.irs.gov/publications/p505",
      },
      {
        label: "IRS: Interest rates increase for the first quarter of 2027 (IR-2026-144)",
        href: "https://www.irs.gov/newsroom/interest-rates-increase-for-the-first-quarter-of-2027",
      },
      {
        label: "IRS: Interest rates remain the same for the fourth quarter of 2026 (IR-2026-98)",
        href: "https://www.irs.gov/newsroom/interest-rates-remain-the-same-for-the-fourth-quarter-of-2026",
      },
    ],
  },

  "client-didnt-send-1099-nec": {
    title: "Client Didn't Send a 1099-NEC? The $2,000 Rule for 2026",
    description:
      "No 1099-NEC for 2026 work? Clients only must send one at $2,000 or more. You still report the income on Schedule C from your own records — here is how.",
    updatedAt: "2026-12-30",
    readTime: 6,
    category: "1099 and self-employment tax",
    lead: "If a client did not send you a Form 1099-NEC for work you did in 2026, the most likely reason is the new threshold: for payments made after December 31, 2025, a business client only has to issue a 1099-NEC when it paid you $2,000 or more for services during the year, up from $600. Below $2,000, no form is required — but the income is still taxable, and you report it on Schedule C from your own invoices and bank records, exactly as if the form had arrived.",
    blocks: [
      { type: "h2", text: "Why there may be no 1099-NEC for 2026 work" },
      {
        type: "p",
        text: "The $600 figure many freelancers remember applied to payments made before 2026. Under the December 2026 Instructions for Forms 1099-MISC and 1099-NEC, the minimum threshold for nonemployee compensation rose to $2,000 for tax years beginning after 2025. So a client who paid you $900 in 2025 owed you a form in early 2026, while a client who paid you $1,800 in 2026 owes you nothing in early 2027. The test is per client, per calendar year, and it is '$2,000 or more' — exactly $2,000 meets it, $1,999.99 does not. One exception cuts the other way: if a client withheld federal income tax from your pay under the backup withholding rules, it must issue a 1099-NEC regardless of the amount.",
      },
      {
        type: "p",
        text: "Timing is the second common reason. For 2026 payments, the client's copy to you is due by January 31, 2027 — a Sunday — so the deadline moves to Monday, February 1, 2027. A form that has not arrived in December or early January is not late yet. If February 1 passes and a client who paid you $2,000 or more still has not sent one, contact the client first and ask for it, and check whether you consented to electronic delivery in a client portal you have not logged into.",
      },
      {
        type: "table",
        caption: "Three different 2026 numbers that freelancers mix up",
        head: ["Number", "Whose rule it is", "What it decides"],
        rows: [
          ["$2,000 or more", "Your business client (payer)", "Whether the client must issue Form 1099-NEC for 2026 services"],
          ["More than $20,000 and more than 200 transactions", "Payment platform / third-party settlement organization", "Whether the platform must issue Form 1099-K (federal test, per platform)"],
          ["$400 of net earnings", "You", "Whether self-employment tax applies: SE tax is figured on 92.35% of net profit, and no SE tax is owed if net earnings are under $400"],
        ],
      },
      {
        type: "p",
        text: "None of the three numbers decides whether income is taxable. They are reporting and tax-computation thresholds. Income with no form — below $2,000 from a client, below the 1099-K test on a platform, paid in cash, or from a client who simply failed to file — still goes on your return. Our [1099-NEC vs 1099-K guide](/blog/1099-nec-vs-1099-k-2026) works through the boundary cases for both forms, including exactly $2,000 and exactly 200 transactions.",
      },
      { type: "h2", text: "Other legitimate reasons no form arrives" },
      {
        type: "ul",
        items: [
          "You were paid through a payment platform or by payment card. Those payments are reported, if at all, on Form 1099-K by the platform — the client should not also issue a 1099-NEC for the same money.",
          "The payer is not a business paying in the course of a trade or business — for example, a homeowner who hired you personally. The 1099-NEC obligation applies to business payers.",
          "You are incorporated. Payments to corporations are generally exempt from 1099-NEC reporting, with exceptions such as attorneys' fees. If you operate as an S corporation, clients generally do not send you a 1099-NEC.",
          "The client paid you $2,000 or more but is simply late, has the wrong address, or filed only with the IRS. Ask the client for your copy; you do not need to wait for it to file correctly.",
        ],
      },
      { type: "h2", text: "What to do: report it from your own records" },
      {
        type: "p",
        text: "There is no substitute form for a missing 1099-NEC. Form 4852, which some guides suggest, substitutes only for Form W-2 or Form 1099-R — IRS Topic No. 154 covers those two forms, not nonemployee compensation. For freelance income you simply report the correct amount: total your gross receipts for the year from invoices, contracts, platform reports and bank deposits, and enter that total on Schedule C, line 1. The 1099-NEC amount does not go on Form 1040 directly; Schedule C net profit flows to your return, and Schedule SE figures self-employment tax on that profit.",
      },
      {
        type: "table",
        caption: "Hypothetical: one client under the threshold, reported correctly",
        head: ["Item", "Amount"],
        rows: [
          ["Client A paid you in 2026 (no 1099-NEC required)", "$1,800"],
          ["Client B paid you in 2026 (1099-NEC received)", "$9,200"],
          ["Other freelance receipts (cash, small jobs)", "$1,000"],
          ["Schedule C, line 1 gross receipts ($1,800 + $9,200 + $1,000)", "$12,000"],
          ["Deductible business expenses (hypothetical)", "$2,000"],
          ["Net profit", "$10,000"],
          ["Self-employment tax: 15.3% of 92.35% of $10,000", "$1,412.96"],
        ],
      },
      {
        type: "p",
        text: "Notice what the example shows: leaving out the $1,800 because no form arrived would understate gross receipts by 15% and understate SE tax alone by about $254. The IRS receives copies of the forms that were issued, but your obligation covers all of the income, and a mismatch between your bank deposits and your Schedule C is exactly what records are for. Keep the invoice, contract and payment proof for every client, form or no form — the system in [how to track business expenses](/blog/track-business-expenses-freelancer) covers keeping income records alongside expenses. To estimate the tax on your full profit figure, run it through the [1099 tax calculator](/tools/1099-tax-calculator).",
      },
      { type: "h2", text: "If a form arrives late, or with the wrong amount" },
      {
        type: "p",
        text: "If you filed using correct records and a late 1099-NEC later shows the same amount, nothing changes. If it shows a different amount, check your records first: a form can include a December payment you received in January, or reimbursed expenses the client lumped in. If the form is wrong, ask the client for a corrected 1099-NEC, and if the correct income differs from what you filed, amend with Form 1040-X. Do not file a second return, and do not add the form amount on top of income you already reported — that double-counts it. If the IRS later sends a notice proposing extra tax because a form does not match your return, respond with the records showing what you actually received and reported.",
      },
      {
        type: "callout",
        text: "Estimates only, not tax advice: thresholds above are the federal 2026 rules from the IRS sources listed below. Some states set their own information-reporting thresholds, so a state form can arrive below $2,000. Confirm your situation against the current IRS instructions or with a qualified tax professional.",
      },
    ],
    faqs: [
      {
        q: "Do I have to report income if I didn't get a 1099-NEC?",
        a: "Yes. All freelance income is taxable whether or not a form was issued. For 2026, a business client only must issue a 1099-NEC at $2,000 or more, but you report every dollar of gross receipts on Schedule C, line 1, from your own records.",
      },
      {
        q: "Is the 1099-NEC threshold $600 or $2,000 for 2026?",
        a: "$2,000 or more per client for payments made in 2026. The $600 threshold applied to payments made before 2026. If backup withholding was taken from your pay, a form is required at any amount.",
      },
      {
        q: "When should I receive my 1099-NEC for 2026 work?",
        a: "Your copy is due by January 31, 2027, which is a Sunday, so the deadline moves to Monday, February 1, 2027. If a client who paid you $2,000 or more has not sent one after that date, contact the client and check any portal where you consented to electronic delivery.",
      },
      {
        q: "Where does 1099-NEC income go on my tax return?",
        a: "On Schedule C, line 1, as part of your total gross receipts — not directly on Form 1040. Expenses are deducted on Schedule C, net profit flows to your return, and Schedule SE figures self-employment tax on the profit.",
      },
      {
        q: "Is there a substitute form for a missing 1099-NEC?",
        a: "No. Form 4852 substitutes only for Form W-2 or Form 1099-R. For a missing 1099-NEC, report the correct amount from your invoices and bank records on Schedule C and keep the documentation.",
      },
    ],
    related: [
      "when-should-you-receive-your-1099",
      "1099-nec-vs-1099-k-2026",
      "1099-nec-wrong-amount-what-to-do",
      "self-employment-tax-explained-2026",
    ],
    tool: { href: "/tools/1099-tax-calculator", label: "1099 Tax Calculator" },
    sources: [
      {
        label: "IRS Instructions for Forms 1099-MISC and 1099-NEC (Rev. December 2026)",
        href: "https://www.irs.gov/pub/irs-pdf/i1099mec.pdf",
      },
      {
        label: "IRS: Am I required to file a Form 1099 or other information return?",
        href: "https://www.irs.gov/businesses/small-businesses-self-employed/am-i-required-to-file-a-form-1099-or-other-information-return",
      },
      {
        label: "IRS Instructions for Schedule C (Form 1040)",
        href: "https://www.irs.gov/instructions/i1040sc",
      },
      {
        label: "IRS Topic No. 154, Form W-2 and Form 1099-R (what to do if incorrect or not received)",
        href: "https://www.irs.gov/taxtopics/tc154",
      },
    ],
  },

  "1099-nec-wrong-amount-what-to-do": {
    title: "1099-NEC Wrong Amount? What to Do in 2026",
    description:
      "Your 2026 Form 1099-NEC shows the wrong amount? Only the client can correct it. Ask in writing, then file the true amount on Schedule C — steps and math inside.",
    updatedAt: "2026-12-31",
    readTime: 6,
    category: "1099 and self-employment tax",
    lead: "If the amount on your Form 1099-NEC for 2026 work is wrong, do not file using the form's number and do not cross it out: only the client who issued the form can correct the copy the IRS holds, by filing a corrected 1099-NEC with the CORRECTED box checked. Ask the client for that correction in writing as soon as you spot the error, and if it has not arrived by filing time, report what you actually received on Schedule C from your own invoices and bank records.",
    blocks: [
      { type: "h2", text: "First, check whether the form is really wrong" },
      {
        type: "p",
        text: "Rebuild the client's total from money you received between January 1 and December 31, 2026 — bank deposits and platform payouts, matched to invoices — before you accuse the form. Three common gaps are timing and classification, not typos: a check the client mailed in late December that you received in January (cash-basis freelancers generally report it in the year received, while the client may have counted it in 2026); reimbursed expenses the client lumped into compensation; and payments made by payment card or platform, which belong on Form 1099-K from the processor, not on a 1099-NEC from the client — see our [1099-NEC vs 1099-K guide](/blog/1099-nec-vs-1099-k-2026). If the same money appears on both a 1099-NEC and a 1099-K, report it once, as part of your real gross receipts, and keep records showing the overlap. Also check the basics: your name, your taxpayer identification number, and that the form is a 1099-NEC at all, not a 1099-MISC.",
      },
      {
        type: "table",
        caption: "What is wrong decides how the client must fix it (IRS General Instructions error types)",
        head: ["Error on your form", "IRS error type", "What to ask the client for"],
        rows: [
          ["Wrong dollar amount, code or checkbox", "Type 1", "One corrected 1099-NEC: CORRECTED box checked, right amount, everything else as on the original"],
          ["Form should never have been issued (for example, you were never paid)", "Type 1", "One corrected 1099-NEC with zero in every money box"],
          ["Your name or TIN is wrong or missing", "Type 2", "Two forms: a corrected form zeroing out the original, then a new original with the right name/TIN"],
          ["Wrong form type (1099-MISC instead of 1099-NEC, or the reverse)", "Type 2", "Two forms: a corrected form of the wrong type with zero amounts, then a new original on the right form"],
        ],
      },
      {
        type: "p",
        text: "One small-error rule is worth knowing before you argue over a few dollars. Under the de minimis safe harbor in Internal Revenue Code sections 6721(c)(3) and 6722(c)(3), a client is not required to correct a dollar amount that is off by $100 or less ($25 or less for tax withheld) — unless you elect to receive a corrected statement, in which case the client must file a corrected return and furnish you a corrected copy. The safe harbor covers dollar amounts only; a wrong name or TIN never qualifies. Even when no correction is required, you still report the correct amount, not the form's amount.",
      },
      { type: "h2", text: "Ask for the correction in writing, with your number" },
      {
        type: "p",
        text: "Email the client's accounting or accounts-payable contact — email leaves a paper trail — and be specific: the form type and tax year, the amount printed on the form, the amount you actually received in 2026, and the invoices and deposit dates behind your figure. Ask for a corrected 1099-NEC showing the right amount, furnished to you and filed with the IRS. Your copy of the original was due by February 1, 2027 (January 31 is a Sunday), so February is when to check and ask, while the client's records are still open — not in April. If the client says no form was required at all, that can be true below the $2,000 threshold for 2026 payments, covered in [client didn't send a 1099-NEC](/blog/client-didnt-send-1099-nec); a form issued voluntarily can still be corrected the same way. Save every reply.",
      },
      {
        type: "table",
        caption: "Hypothetical: form overstates one client by $4,000 — cost of filing the form's number",
        head: ["Item", "Amount"],
        rows: [
          ["1099-NEC amount printed by the client", "$18,400"],
          ["Actually received from that client in 2026 (your records)", "$14,400"],
          ["Overstatement", "$4,000"],
          ["Extra self-employment tax if you report the form's number: 15.3% of 92.35% of $4,000", "$565.18"],
          ["Extra income tax on top of that", "Depends on your bracket; the $4,000 also inflates taxable profit"],
        ],
      },
      {
        type: "p",
        text: "The example assumes the extra $4,000 flows straight to net profit because your expenses do not change. Nobody at the IRS will flag that overpayment for you — matching systems look for income you left out, not income you invented. Run your real profit figure through the [1099 tax calculator](/tools/1099-tax-calculator) to see the combined effect before you decide a difference is too small to chase.",
      },
      { type: "h2", text: "If the client won't fix it, file the true amount anyway" },
      {
        type: "p",
        text: "Do not wait past the filing deadline for a corrected form, and do not report income you never received just to match the form. Report your actual gross receipts on Schedule C, line 1, from your own records, and keep the proof: invoices, contracts, deposit records, your correction request and the client's replies. There is no substitute form for a wrong 1099-NEC — Form 4852 substitutes only for Form W-2 or Form 1099-R, and IRS Topic No. 154, the end-of-February call-the-IRS procedure many guides quote, covers those two forms, not nonemployee compensation. You cannot issue your own corrected 1099-NEC; only the payer can.",
      },
      {
        type: "p",
        text: "Because the IRS holds the client's copy, a mismatch can produce a CP2000 notice proposing extra tax. Per IRS Topic No. 652, a CP2000 is not a bill; it is a proposal. Respond by the date on the notice — generally within 30 days — marking that you disagree and sending a signed statement with copies (never originals) of the records showing what you received and reported. That response is far easier if you built the paper trail in February. Keeping income records client by client, as in [how to track business expenses](/blog/track-business-expenses-freelancer), is what makes it possible.",
      },
      { type: "h2", text: "If you already filed, or a corrected form arrives late" },
      {
        type: "p",
        text: "If a corrected 1099-NEC arrives after you filed and matches the amount you already reported, nothing changes and no amendment is needed. If the correct amount differs from what you filed — in either direction — amend with Form 1040-X; do not file a second original return, and never add the corrected amount on top of income already reported. The same logic applies in reverse: if the form understated your pay and you filed the form's lower number, your records, not the form, set the amount you owe tax on, so amend and pay the difference rather than waiting for a CP2000.",
      },
      {
        type: "callout",
        text: "Estimates only, not tax advice: correction types, the $100/$25 de minimis safe harbor and the February 1, 2027 furnishing date are the federal rules from the IRS sources below. State information-reporting rules can differ. Confirm your situation against the current IRS instructions or with a qualified tax professional.",
      },
    ],
    faqs: [
      {
        q: "Can I correct a wrong 1099-NEC myself?",
        a: "No. Only the client who issued the form can file a corrected 1099-NEC with the IRS and furnish you a corrected copy. Your job is to ask in writing with your documented figure, and to report what you actually received on Schedule C whether or not the correction arrives.",
      },
      {
        q: "What if my 1099-NEC amount is wrong and the client won't fix it?",
        a: "File on time reporting your actual gross receipts on Schedule C, line 1, and keep invoices, deposit records and your correction request. There is no substitute form for a 1099-NEC — Form 4852 covers only Form W-2 and Form 1099-R. If a CP2000 notice follows, respond by its deadline with your records; it is a proposal, not a bill.",
      },
      {
        q: "Does a small error on a 1099-NEC have to be corrected?",
        a: "Not always. Under the de minimis safe harbor (IRC sections 6721(c)(3) and 6722(c)(3)), a client need not correct a dollar amount off by $100 or less, or withholding off by $25 or less, unless you elect to receive a corrected statement. You still report the correct amount either way.",
      },
      {
        q: "My name or SSN/TIN is wrong on the 1099-NEC. Is that different?",
        a: "Yes. A wrong or missing name or TIN is an IRS Error Type 2: the client files a corrected form zeroing out the original, then a new original with the right information. The $100 de minimis safe harbor does not apply to name or TIN errors.",
      },
      {
        q: "I already filed. A corrected 1099-NEC just arrived — now what?",
        a: "If it matches what you reported, do nothing. If the correct amount differs from what you filed, amend with Form 1040-X. Do not file a second return or add the corrected amount on top of income you already reported.",
      },
    ],
    related: [
      "client-didnt-send-1099-nec",
      "1099-nec-vs-1099-k-2026",
      "track-business-expenses-freelancer",
    ],
    tool: { href: "/tools/1099-tax-calculator", label: "1099 Tax Calculator" },
    sources: [
      {
        label: "IRS Instructions for Forms 1099-MISC and 1099-NEC (Rev. December 2026)",
        href: "https://www.irs.gov/pub/irs-pdf/i1099mec.pdf",
      },
      {
        label: "IRS Topic No. 652, Notice of underreported income — CP2000",
        href: "https://www.irs.gov/taxtopics/tc652",
      },
      {
        label: "IRS Topic No. 154, Form W-2 and Form 1099-R (what to do if incorrect or not received)",
        href: "https://www.irs.gov/taxtopics/tc154",
      },
      {
        label: "IRS Instructions for Schedule C (Form 1040)",
        href: "https://www.irs.gov/instructions/i1040sc",
      },
    ],
  },

  "1099-income-under-400-self-employment-tax": {
    title: "1099 Income Under $400: Do You Owe Self-Employment Tax in 2026?",
    description:
      "Under $400 of net self-employment earnings, you owe no SE tax in 2026 — but $400 is not gross pay. The $433 profit line, filing rules and worked table inside.",
    updatedAt: "2027-01-01",
    readTime: 6,
    category: "1099 and self-employment tax",
    lead: "If your net earnings from self-employment for 2026 are under $400, you do not owe self-employment tax on that income, and that income alone does not force you to file a federal return. The catch is what $400 measures: not what a client paid you, and not exactly your profit either. Net earnings are your Schedule C profit multiplied by 92.35%, so a profit of $433 produces $399.88 of net earnings and owes $0 of self-employment tax, while a profit of $434 produces $400.80 and owes $61.32. And if you file a return for any other reason — a W-2 job, a refund, a credit — the small profit still goes on Schedule C, even though no Schedule SE tax applies.",
    blocks: [
      { type: "h2", text: "The $400 rule is about net earnings, not 1099 pay" },
      {
        type: "p",
        text: "The IRS rule has two matching halves. You must file an income tax return if your net earnings from self-employment were $400 or more, and you must pay self-employment tax at that same level. Schedule SE is where the test happens: line 4a multiplies your net profit by 92.35%, line 4c carries the result, and the 2026 Schedule SE instructions say you must file Schedule SE if line 4c is $400 or more (the one separate trigger is church employee income of $108.28 or more). Below $400 on line 4c, there is no self-employment tax to compute. Our [92.35% rule guide](/blog/92-35-rule-explained) explains why that percentage exists, and the [self-employment tax guide](/blog/self-employment-tax-explained-2026) covers the 15.3% rate that applies once you cross the line.",
      },
      {
        type: "table",
        caption: "2026 profit vs net earnings vs self-employment tax (hypothetical, single business, no other SE income)",
        head: ["Net profit (Schedule C)", "Net earnings (profit x 92.35%)", "Self-employment tax"],
        rows: [
          ["$200", "$184.70", "$0 — under $400"],
          ["$350", "$323.23", "$0 — under $400"],
          ["$400", "$369.40", "$0 — under $400"],
          ["$433", "$399.88", "$0 — under $400"],
          ["$434", "$400.80", "$61.32"],
          ["$500", "$461.75", "$70.65"],
          ["$1,000", "$923.50", "$141.30"],
        ],
      },
      {
        type: "p",
        text: "Two things in that table surprise people. First, $400 of profit is still under the line, because 92.35% of $400 is only $369.40. The real profit line is about $433. Second, crossing the line is a cliff, not a phase-in: at $434 of profit you owe 15.3% on the full $400.80 of net earnings, not just on the amount above $400. The 15.3% is 12.4% for Social Security (on net earnings up to the 2026 wage base of $184,500) plus 2.9% for Medicare, which has no cap. Use the [1099 tax calculator](/tools/1099-tax-calculator) to run your own profit figure through the same math.",
      },
      { type: "h2", text: "Gross pay is the wrong number: two examples" },
      {
        type: "p",
        text: "Because expenses come off first, a large payment can owe nothing and a small one can owe tax. Hypothetical example one: a client pays you $1,900 in 2026 — under the $2,000 Form 1099-NEC threshold, so no form is required — and you spend $1,600 on deductible business expenses. Your profit is $300, net earnings are $277.05, and self-employment tax is $0. Hypothetical example two: a client pays you $450 and you have no expenses. Profit is $450, net earnings are $415.58, and self-employment tax is $63.58 — even though $450 is far below any 1099 form threshold. That is why tracking expenses matters even for tiny side income; see [how to track business expenses](/blog/track-business-expenses-freelancer).",
      },
      { type: "h2", text: "When you must file anyway, even under $400" },
      {
        type: "p",
        text: "Under $400 of net earnings removes the self-employment filing trigger. It does not remove any other filing requirement. The IRS puts it plainly: if net earnings were less than $400, you still have to file if you meet any other filing requirement in the Form 1040 instructions. For most people that second test is total gross income against the filing threshold for their status, which generally tracks the standard deduction. For 2026 the standard deduction is $16,100 single, $32,200 married filing jointly, and $24,150 head of household — with different amounts for age 65 or older, blindness, dependents, and married filing separately, so check the chart in the current Form 1040 instructions for your exact case.",
      },
      {
        type: "ul",
        items: [
          "You have a W-2 job or other income that already requires a return — the side profit is reported on Schedule C alongside it.",
          "Your total gross income reaches the filing threshold for your filing status, even if the freelance piece is small.",
          "You want a refund of withheld tax, or you are claiming a credit that is only available on a filed return.",
          "You have other self-employment income: the $400 test applies to your combined net earnings from all self-employment, not business by business or client by client.",
          "Your state has its own filing threshold, which can be lower than the federal one — state rules are separate and are not covered here.",
        ],
      },
      {
        type: "p",
        text: "Hypothetical example: you earn $40,000 from a W-2 job in 2026 and clear $350 of freelance profit on the side. You file because of the job. The $350 goes on Schedule C and is part of your income for income-tax purposes, but net earnings of $323.23 are under $400, so no Schedule SE tax applies to it. Under $400 means no self-employment tax — it never means the income disappears from a return you are filing anyway.",
      },
      { type: "h2", text: "$400, $2,000 and $20,000 are three different numbers" },
      {
        type: "p",
        text: "Most confusion about small 1099 income comes from mixing up thresholds that do different jobs. The $400 figure is yours: it decides self-employment tax and the self-employment filing trigger. The $2,000 figure belongs to the payer: for payments made in 2026, a business must send Form 1099-NEC only when it paid you $2,000 or more for services. The Form 1099-K figures belong to payment platforms: the federal test is over $20,000 and over 200 transactions. None of the form thresholds decide whether income is taxable. If no form arrived, [what to do when a client didn't send a 1099-NEC](/blog/client-didnt-send-1099-nec) walks through reporting from your own records, and [1099-NEC vs 1099-K](/blog/1099-nec-vs-1099-k-2026) separates the two forms.",
      },
      {
        type: "table",
        caption: "Three thresholds, three jobs (2026)",
        head: ["Number", "Whose test it is", "What it decides"],
        rows: [
          ["$400 of net earnings", "Yours", "Self-employment tax and the SE filing trigger"],
          ["$2,000 paid for services", "The client's", "Whether Form 1099-NEC must be sent for 2026 payments"],
          ["Over $20,000 and over 200 transactions", "The platform's", "Whether Form 1099-K must be sent under the federal test"],
        ],
      },
      { type: "h2", text: "How to report small self-employment income when you file" },
      {
        type: "p",
        text: "Report the business on Schedule C: gross receipts on line 1 from your invoices and bank records (not just from any 1099 forms), deductible expenses in the expense section, and net profit at the bottom. If that profit times 92.35% is under $400 and you have no church employee income, you do not file Schedule SE for it. Keep the records either way — if the IRS ever asks, your invoices and expense receipts are the proof that the profit really was that small. One narrow exception worth knowing exists: the Schedule SE instructions describe optional methods that can let some low-income years count toward Social Security credits even when tax would otherwise be $0. That is an election with its own limits, so read the current instructions before using it.",
      },
      {
        type: "callout",
        text: "Estimates and general information only, not tax advice. Figures checked against IRS sources on January 1, 2027 for tax year 2026. Confirm your filing requirement in the current Form 1040 instructions, especially if you are a dependent, married filing separately, or have church employee income.",
      },
    ],
    faqs: [
      {
        q: "Do I have to file taxes if I made less than $400 self-employed in 2026?",
        a: "Not because of self-employment tax, if your net earnings (profit x 92.35%) are under $400 and you meet no other filing requirement. If you file for another reason — a W-2 job, a refund, a credit — you must include the profit on Schedule C, with no Schedule SE tax on it.",
      },
      {
        q: "Is the $400 limit on gross income or profit?",
        a: "Neither exactly. It is on net earnings: Schedule C profit multiplied by 92.35% on Schedule SE line 4c. A profit of $433 gives $399.88 of net earnings and owes $0; a profit of $434 gives $400.80 and owes $61.32 of self-employment tax.",
      },
      {
        q: "I have two small gigs. Is the $400 test per gig?",
        a: "No. The test applies to your combined net earnings from all self-employment for the year. Two gigs with $250 of profit each combine to $500 of profit, or $461.75 of net earnings, which is over $400 and owes self-employment tax.",
      },
      {
        q: "I made under $400 and got no 1099. Can I leave it off my return?",
        a: "No. Form thresholds ($2,000 for 1099-NEC in 2026) decide whether a form is sent, not whether income counts. If you file a return for any reason, report the profit on Schedule C from your own records.",
      },
      {
        q: "What if my expenses were more than my income?",
        a: "A loss means net earnings are not $400 or more, so no self-employment tax is owed on that business. If you file a return, the Schedule C loss is still reported. The Schedule SE optional methods are the only route that can turn some low or loss years into Social Security credits, and they have strict limits in the instructions.",
      },
    ],
    related: [
      "self-employment-tax-explained-2026",
      "92-35-rule-explained",
      "client-didnt-send-1099-nec",
    ],
    tool: { href: "/tools/1099-tax-calculator", label: "1099 Tax Calculator" },
    sources: [
      {
        label: "IRS Instructions for Schedule SE (Form 1040) 2026 — who must file, line 4c $400 test",
        href: "https://www.irs.gov/pub/irs-pdf/i1040sse.pdf",
      },
      {
        label: "IRS Self-Employed Individuals Tax Center — file if net earnings were $400 or more",
        href: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employed-individuals-tax-center",
      },
      {
        label: "IRS Instructions for Schedule C (Form 1040)",
        href: "https://www.irs.gov/instructions/i1040sc",
      },
    ],
  },

  "when-should-you-receive-your-1099": {
    title: "When Should You Receive Your 1099? The February 1, 2027 Deadline",
    description:
      "For 2026 pay, most 1099 forms must be furnished to you by Monday, February 1, 2027 \u2014 not January 31. Dates by form, mail vs portal, and what to do if yours is late.",
    updatedAt: "2027-01-02",
    readTime: 6,
    category: "1099 and self-employment tax",
    lead: "For money you earned in 2026, you should receive most Form 1099 copies by Monday, February 1, 2027. That covers Form 1099-NEC from clients, Form 1099-K from payment platforms, and most Forms 1099-MISC. The usual deadline is January 31, but January 31, 2027 is a Sunday, so the IRS next-business-day rule moves it to February 1. One exception matters for a few people: a Form 1099-MISC reporting box 8 or box 10 is not due to you until Tuesday, February 16, 2027. February 1 is the deadline for the payer to furnish the form \u2014 a copy mailed that day can still reach your mailbox days later, so not having it in hand on February 1 does not by itself mean anything is wrong.",
    blocks: [
      { type: "h2", text: "The 2027 dates, form by form" },
      {
        type: "table",
        caption: "When 2026 tax forms must be furnished to you (recipient copies)",
        head: ["Form", "Who sends it to you", "Due to you"],
        rows: [
          ["1099-NEC", "Each business client that paid you $2,000 or more for services in 2026", "Monday, February 1, 2027"],
          ["1099-K", "Payment app, marketplace or card processor, if the reporting test is met", "Monday, February 1, 2027"],
          ["1099-MISC, most boxes", "Payer of rent, royalties, prizes or other income", "Monday, February 1, 2027"],
          ["1099-MISC, box 8 or box 10", "Payer reporting substitute payments (box 8) or attorney gross proceeds (box 10)", "Tuesday, February 16, 2027"],
          ["W-2 (for comparison)", "Your employer, if you also had a job", "Monday, February 1, 2027"],
        ],
      },
      {
        type: "p",
        text: "The IRS instructions for Forms 1099-MISC and 1099-NEC (Rev. December 2026, for 2026 information filed in early 2027) say payee statements are due by January 31, and that if a due date falls on a Saturday, Sunday or legal holiday, the due date is the next business day. January 31, 2027 is a Sunday, hence Monday, February 1. The February 15 date for 1099-MISC box 8 or box 10 moves the same way: February 15, 2027 is a federal holiday, so those statements are due Tuesday, February 16. Form 1099-K recipient statements are likewise due January 31, so February 1 this year. Which form you should expect at all is a separate question \u2014 [1099-NEC vs 1099-K](/blog/1099-nec-vs-1099-k-2026) separates client pay from platform pay.",
      },
      { type: "h2", text: "Furnished by February 1 is not the same as in your hand" },
      {
        type: "ul",
        items: [
          "Mail: a payer that mails your copy on February 1 has met the deadline even though delivery takes several more days. Give mailed forms about a week before treating one as missing.",
          "Portal or email: with your consent, statements can be furnished electronically. Check the client or platform portal (and spam folder) \u2014 many freelancers wait on a letter for a form that was posted online in January.",
          "Old address: a form sent to the address on your Form W-9 goes where that address points. If you moved in 2026 and never updated the payer, ask for a reissue to the new address.",
          "One form per payer: there is no single combined 1099. Every client that owes you a 1099-NEC sends its own, so count forms against your client list, not against your total income.",
        ],
      },
      { type: "h2", text: "Three payers, three different answers (hypothetical)" },
      {
        type: "table",
        caption: "Hypothetical 2026 payers and whether a form is due to you by February 1, 2027",
        head: ["Payer", "2026 pay", "Form due to you?"],
        rows: [
          ["Client A (business, paid by bank transfer)", "$1,900 for services", "No \u2014 under the $2,000 Form 1099-NEC threshold for 2026 payments"],
          ["Client B (business, paid by check)", "$2,500 for services", "Yes \u2014 Form 1099-NEC by February 1, 2027"],
          ["Payment platform", "$25,000 across 250 transactions", "Yes \u2014 Form 1099-K by February 1, 2027 (over $20,000 and over 200 transactions)"],
        ],
      },
      {
        type: "p",
        text: "Two exceptions can produce a form below those lines: if federal income tax was withheld under the backup withholding rules, a form is required regardless of amount, and payment-card reporting has no dollar threshold for the processor. The reverse also happens \u2014 a client that paid you well over $2,000 through a payment app or card generally does not also send a 1099-NEC for the same money, because that payment is reported on Form 1099-K instead. If no form is coming at all, [what to do when a client didn't send a 1099-NEC](/blog/client-didnt-send-1099-nec) covers reporting from your own records.",
      },
      { type: "h2", text: "If February 1 passes and nothing arrives" },
      {
        type: "table",
        caption: "What to do, in order, for a missing 2026 form",
        head: ["When", "Step"],
        rows: [
          ["February 2\u20138, 2027", "Check portals and spam; allow mail sent February 1 to arrive. Confirm a form was actually required (thresholds above)."],
          ["Mid-February 2027", "Contact the payer directly and ask for the copy or a reissue, confirming the mailing address and your taxpayer identification number on file."],
          ["End of February 2027", "For a missing W-2 or Form 1099-R, IRS Topic no. 154 says you may call the IRS at 800-829-1040 after contacting the employer or payer. There is no substitute form for a missing 1099-NEC \u2014 Form 4852 covers only Form W-2 and Form 1099-R."],
          ["By April 15, 2027", "File on time from your own records (invoices, bank deposits, platform reports) whether or not the form arrived. A late form that later disagrees with your return is handled by amending if needed."],
        ],
      },
      {
        type: "p",
        text: "Waiting for forms also does not move your other January deadline: fourth-quarter 2026 estimated tax is due January 15, 2027, weeks before any 1099 is due to you, so that payment has to come from your own books. See the [January 15, 2027 quarterly payment guide](/blog/january-15-2027-quarterly-tax-payment), and use the [1099 tax calculator](/tools/1099-tax-calculator) to estimate the bill from your records. If a form does arrive with the wrong amount, [1099-NEC wrong amount: what to do](/blog/1099-nec-wrong-amount-what-to-do) is the correction path \u2014 only the payer can fix the IRS copy.",
      },
      {
        type: "callout",
        text: "Estimates and general information only, not tax advice. Dates checked against IRS sources on January 2, 2027 for tax year 2026 forms furnished in early 2027. State form deadlines can differ and are not covered here.",
      },
    ],
    faqs: [
      {
        q: "When should I receive my 1099 for 2026 work?",
        a: "By Monday, February 1, 2027 for Form 1099-NEC, Form 1099-K and most Forms 1099-MISC. January 31, 2027 is a Sunday, so the usual January 31 furnishing deadline moves to the next business day. A Form 1099-MISC reporting box 8 or box 10 is due February 16, 2027.",
      },
      {
        q: "Is the 1099 deadline January 31 or February 1 in 2027?",
        a: "February 1, 2027. The IRS rule is January 31, moved to the next business day when it falls on a weekend or legal holiday \u2014 and January 31, 2027 is a Sunday. The same shift applies to the W-2 you get from an employer.",
      },
      {
        q: "My 1099 has not arrived by February 2. Is it late?",
        a: "Not necessarily. February 1 is the deadline to furnish the form, so a copy mailed that day may arrive several days later, and an electronic copy may be sitting in a portal. Check both, give mail about a week, then contact the payer in mid-February if it is still missing.",
      },
      {
        q: "Can I file my taxes before my 1099 arrives?",
        a: "Yes \u2014 you report income from your own records, and the return is due April 15, 2027 whether or not every form arrived. Filing early from complete books is fine; if a form later shows a different amount than you reported, you may need to amend. There is no substitute form for a missing 1099-NEC.",
      },
      {
        q: "Why did I get a 1099-K instead of a 1099-NEC, or no form at all?",
        a: "Payments through cards, payment apps and marketplaces are reported by the platform on Form 1099-K (federal test: over $20,000 and over 200 transactions for third-party networks), not by each client on Form 1099-NEC. And a business client that paid you under $2,000 for services in 2026 generally owes no 1099-NEC. No form never means no tax \u2014 report the income either way.",
      },
    ],
    related: [
      "client-didnt-send-1099-nec",
      "1099-nec-vs-1099-k-2026",
      "1099-nec-wrong-amount-what-to-do",
    ],
    tool: { href: "/tools/1099-tax-calculator", label: "1099 Tax Calculator" },
    sources: [
      {
        label: "IRS Instructions for Forms 1099-MISC and 1099-NEC (Rev. December 2026) \u2014 January 31 furnishing, next-business-day rule",
        href: "https://www.irs.gov/pub/irs-pdf/i1099mec.pdf",
      },
      {
        label: "IRS guide to information returns \u2014 due dates to IRS and recipient by form",
        href: "https://www.irs.gov/businesses/small-businesses-self-employed/a-guide-to-information-returns",
      },
      {
        label: "IRS Topic no. 154 \u2014 Form W-2 and Form 1099-R not received by February 1, 2027",
        href: "https://www.irs.gov/taxtopics/tc154",
      },
      {
        label: "IRS Form 1099-K reporting requirements \u2014 due to merchants by January 31, $20,000/200 threshold",
        href: "https://www.irs.gov/businesses/new-1099-k-reporting-requirements-for-payment-settlement-entities",
      },
    ],
  },
};
