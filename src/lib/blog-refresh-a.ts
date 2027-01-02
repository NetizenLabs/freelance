import type { RefreshPost } from "./blog-refresh-types";

export const REFRESH_A: Record<string, RefreshPost> = {
  "1099-nec-vs-1099-k-2026": {
    title: "1099-NEC vs 1099-K in 2026: $2,000 and $20,000 Rules",
    description:
      "For 2026 payments, Form 1099-NEC starts at $2,000, while a third-party 1099-K needs over $20,000 and over 200 transactions. Here is how to report both.",
    updatedAt: "2026-12-27",
    readTime: 6,
    category: "1099 and self-employment tax",
    lead: "For payments made in 2026, a business client generally must issue Form 1099-NEC when it pays you $2,000 or more for services. A third-party payment network generally issues Form 1099-K only when it processes more than $20,000 and more than 200 transactions for you in the year. Both thresholds decide whether a form is issued — neither decides whether the income is taxable.",
    blocks: [
      { type: "h2", text: "The two thresholds, side by side" },
      {
        type: "p",
        text: "The old $600 figure no longer applies to 2026 service payments. Under the December 2026 instructions for Forms 1099-MISC and 1099-NEC, the payer threshold for nonemployee compensation is $2,000 or more per payee for payments after December 31, 2025. Payments made in 2025 were still filed under the $600 rule in early 2026, which is why forms you received at the start of 2026 can look different from the forms due for 2026 work. The 1099-K rule moved the other way: the $600 third-party reporting rule was repealed retroactively, restoring the federal test of more than $20,000 and more than 200 transactions per payee, per third-party settlement organization.",
      },
      {
        type: "p",
        text: "Note the wording carefully, because the two tests are not symmetrical. The NEC test is '$2,000 or more' — exactly $2,000 meets it. The 1099-K test is strict on both prongs: more than $20,000 and more than 200 transactions. Exactly $20,000, or exactly 200 transactions, does not meet the federal third-party test. The table below works through the boundary cases with exact figures.",
      },
      {
        type: "table",
        caption: "Worked threshold examples for 2026 payments (exact rules; assumes the payer is a business paying for services, or a third-party settlement organization)",
        head: ["Situation", "Form required?", "Why"],
        rows: [
          ["Direct client pays you $1,800 for services", "No 1099-NEC required", "$1,800 is below the $2,000-or-more threshold; income is still taxable"],
          ["Direct client pays you exactly $2,000 for services", "1099-NEC required", "'$2,000 or more' includes exactly $2,000"],
          ["Platform processes $20,000 across 300 transactions", "No federal 1099-K required", "Amount is not more than $20,000, even though transactions exceed 200"],
          ["Platform processes $20,001 across exactly 200 transactions", "No federal 1099-K required", "Transactions are not more than 200, even though amount exceeds $20,000"],
          ["Platform processes $20,001 across 201 transactions", "1099-K required", "Both prongs are exceeded: more than $20,000 and more than 200"],
          ["You receive $50 of royalties", "1099-MISC may be required", "Royalties keep a much lower $10 threshold; the $2,000 rule is not blanket"],
        ],
      },
      { type: "h2", text: "What Form 1099-NEC reports" },
      {
        type: "p",
        text: "Form 1099-NEC reports nonemployee compensation: money a business pays an independent contractor for services, including parts and materials connected with those services, and including attorneys' fees reported in box 1a. It is the form a direct client issues when they pay you by check, bank transfer, or direct deposit outside a payment platform. The obligation sits with the payer, not with you — but the practical consequence lands on your return, because the IRS receives a copy and can match it against the gross receipts on your Schedule C.",
      },
      {
        type: "p",
        text: "Do not treat $2,000 as universal. Several 1099-MISC categories also moved to at least $2,000 for 2026, including rents, prizes and awards, and medical payments. But royalties and broker substitute payments keep a $10 threshold, and fishing boat proceeds and backup-withholding amounts are reportable at any amount. One category is unsettled in IRS primary sources as of December 2026: gross proceeds to an attorney (1099-MISC box 10) is at least $600 in the December 2026 instructions, while other IRS guide pages describe $2,000 for 2026. Until the IRS reconciles that conflict, do not rely on a single definitive box-10 number.",
      },
      { type: "h2", text: "What Form 1099-K reports" },
      {
        type: "p",
        text: "Form 1099-K is issued by a payment settlement entity — a payment app, card processor, marketplace, or freelance platform — and reports the gross amount it processed for you: before platform fees, with fees not itemized on the form. You need platform statements to know what you kept and can deduct. The federal threshold applies per platform, so $15,000 through each of two platforms does not combine into a $30,000 test; and payment-card transactions have no federal threshold at all. Some states set lower thresholds, so a form below $20,000 is not automatically an error.",
      },
      { type: "h2", text: "Avoiding double-counted income" },
      {
        type: "p",
        text: "The classic error is the same payment appearing on both forms: a client pays through a payment platform, the platform counts it toward a 1099-K, and the client also issues a 1099-NEC. Payments made through a third-party network are meant to be reported on the 1099-K, not duplicated on an NEC. You owe tax on the income once. Worked example, with exact figures: suppose your records show $30,000 of gross receipts for the year — $12,000 from direct clients who issued 1099-NECs, and $18,000 processed by a platform that issued a 1099-K. One direct client also issued a $3,000 NEC for work that was actually paid through the platform, so that $3,000 is already inside the $18,000. Your Schedule C gross receipts are $12,000 + $18,000 = $30,000, not $33,000. Report the correct $30,000, keep the invoices and platform statements that prove the overlap, and ask the client for a corrected NEC showing zero or the corrected amount.",
      },
      {
        type: "p",
        text: "The same gross-versus-net discipline applies to platform fees. If the 1099-K shows $18,000 and the platform kept $540 in fees, you report $18,000 of gross receipts and deduct the $540 as a business expense; you do not report only the $17,460 that reached your bank. Our guide to [whether platform fees are tax-deductible](/blog/are-upwork-fees-tax-deductible) walks through the Schedule C lines, and [how to track business expenses](/blog/track-business-expenses-freelancer) covers the records that make this reconciliation painless.",
      },
      { type: "h2", text: "No form does not mean no tax" },
      {
        type: "p",
        text: "A missing form changes nothing. Income below either threshold, cash payments, and payments from clients who failed to file are all taxable and belong on Schedule C. The thresholds are reporting rules for payers and platforms; your tax is computed on net profit after deductible expenses. Run a profit figure through the [1099 tax calculator](/tools/1099-tax-calculator), and read [self-employment tax explained](/blog/self-employment-tax-explained-2026) for how 15.3% applies to 92.35% of net earnings.",
      },
      {
        type: "callout",
        text: "Exact rules vs rules of thumb: the $2,000, $20,000, 200-transaction, and $10 figures above are exact 2026 reporting thresholds from IRS sources. Any percentage set-aside you use for saving toward the tax bill is a planning rule of thumb, not a threshold — keep the two separate.",
      },
      { type: "h2", text: "If a form is wrong or missing" },
      {
        type: "ul",
        items: [
          "Wrong amount on a 1099-NEC: contact the payer and ask for a corrected form; file using your correct records either way and keep documentation of the discrepancy.",
          "Duplicate NEC plus 1099-K for the same payment: report the income once, keep proof of overlap, and request a corrected NEC from the client.",
          "No form received: report the income from your own records. Do not wait for a form to decide whether income counts.",
          "Form received below a threshold: it may reflect a lower state 1099-K threshold or a payer filing voluntarily; reconcile it against your records instead of ignoring it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the 1099-NEC threshold $600 or $2,000 for 2026?",
        a: "For payments made in 2026, it is $2,000 or more per payee for services. The $600 threshold applied to payments made before 2026, including 2025 payments filed in early 2026.",
      },
      {
        q: "Will I get a 1099-K for $5,000 of platform income in 2026?",
        a: "Not under the federal third-party test, which requires more than $20,000 and more than 200 transactions per platform. Some states set lower thresholds, and the $5,000 is taxable whether or not a form is issued.",
      },
      {
        q: "What if I receive both a 1099-NEC and a 1099-K for the same payment?",
        a: "Report the income once on Schedule C, keep records proving the overlap, and ask the client for a corrected 1099-NEC. Payments through a third-party network belong on the 1099-K.",
      },
      {
        q: "Does the $2,000 threshold apply to every 1099-MISC box?",
        a: "No. Many MISC categories moved to $2,000 for 2026, but royalties and broker substitute payments remain at $10, and some amounts are reportable at any amount. IRS sources conflict on gross proceeds to an attorney (box 10), so check the current instructions for that category.",
      },
      {
        q: "Are platform fees already subtracted on Form 1099-K?",
        a: "No. The 1099-K shows gross transactions and does not itemize fees. Report the gross amount and deduct platform fees separately as a business expense.",
      },
    ],
    related: [
      "when-should-you-receive-your-1099",
      "client-didnt-send-1099-nec",
      "1099-nec-wrong-amount-what-to-do",
      "track-business-expenses-freelancer",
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
        label: "IRS Fact Sheet FS-2025-08: Form 1099-K threshold",
        href: "https://www.irs.gov/pub/taxpros/fs-2025-08.pdf",
      },
      {
        label: "IRS FAQs on the Form 1099-K threshold under the One, Big, Beautiful Bill",
        href: "https://www.irs.gov/newsroom/irs-issues-faqs-on-form-1099-k-threshold-under-the-one-big-beautiful-bill-dollar-limit-reverts-to-20000",
      },
    ],
  },

  "how-to-pay-quarterly-taxes-texas": {
    title: "Quarterly Taxes in Texas 2026: Dates and How to Pay",
    description:
      "Texas has no personal income tax, but federal estimates are still due Apr 15, Jun 15, Sep 15 and Jan 15. Here is how Texas freelancers pay in 2026.",
    updatedAt: "2026-12-27",
    readTime: 6,
    category: "State notes",
    lead: "Texas levies no personal income tax, so there is no Texas estimated-tax payment and no state income tax return for a Texas freelancer. The federal obligation remains in full: estimated payments for 2026 are due April 15, June 15, and September 15, 2026, and January 15, 2027, paid to the IRS through IRS Direct Pay or your IRS online account.",
    blocks: [
      { type: "h2", text: "What 'no state income tax' does and does not cover" },
      {
        type: "p",
        text: "Texas is a no-personal-income-tax state, and the state's own business guidance is explicit that there is no corporate or personal income tax. For a sole-proprietor freelancer, that removes an entire layer: no state estimated payments, no state income tax return, and no state safe-harbor calculation. What it does not remove is federal income tax, federal self-employment tax, or separate Texas obligations that are not income taxes. If you operate through an LLC or corporation, Texas franchise (margin) tax is a separate system with its own rules — check the Texas Comptroller's current guidance for your entity rather than assuming a threshold or a filing exemption from an old article. If you sell taxable goods or services, sales and use tax collection is separate again. Neither changes the federal quarterly schedule below.",
      },
      { type: "h2", text: "The four 2026 federal due dates" },
      {
        type: "p",
        text: "Federal estimated tax is pay-as-you-go: because no employer withholds from freelance income, you remit during the year. The periods are uneven — the second 'quarter' covers only April and May — which is why the June payment arrives sooner than new freelancers expect. If a due date falls on a weekend or federal holiday, it moves to the next business day.",
      },
      {
        type: "table",
        caption: "Federal estimated-tax due dates for the 2026 tax year (exact dates)",
        head: ["Installment", "Income period", "Due date"],
        rows: [
          ["Q1", "January 1 – March 31, 2026", "April 15, 2026"],
          ["Q2", "April 1 – May 31, 2026", "June 15, 2026"],
          ["Q3", "June 1 – August 31, 2026", "September 15, 2026"],
          ["Q4", "September 1 – December 31, 2026", "January 15, 2027"],
        ],
      },
      { type: "h2", text: "How much to pay: exact tax vs set-aside rule of thumb" },
      {
        type: "p",
        text: "Your federal bill has two exact components. Self-employment tax is 15.3% (12.4% Social Security up to the 2026 wage base of $184,500, plus 2.9% Medicare with no cap) applied to 92.35% of net earnings. Federal income tax is then computed on taxable income after deductions, including the deduction for one-half of self-employment tax and, for 2026, a standard deduction of $16,100 for single filers. Worked example with exact figures: on $60,000 of net profit, the self-employment base is $60,000 × 92.35% = $55,410, and self-employment tax is $55,410 × 15.3% = $8,477.73 — before any federal income tax. Split evenly, the self-employment portion alone is about $2,119.43 per quarter. Run your own profit figure through the [1099 tax calculator](/tools/1099-tax-calculator) to combine both components, and see [self-employment tax explained](/blog/self-employment-tax-explained-2026) for the full mechanics.",
      },
      {
        type: "table",
        caption: "Worked example: $60,000 net profit, Texas freelancer (exact SE tax; set-aside range is a labelled rule of thumb)",
        head: ["Line", "Calculation", "Amount"],
        rows: [
          ["Net profit (hypothetical)", "Given", "$60,000.00"],
          ["Self-employment base", "$60,000 × 92.35%", "$55,410.00"],
          ["Self-employment tax (exact)", "$55,410 × 15.3%", "$8,477.73"],
          ["SE tax per quarter if split evenly", "$8,477.73 ÷ 4", "$2,119.43"],
          ["Rule-of-thumb total set-aside", "25%–30% of net profit", "$15,000–$18,000"],
          ["Rule-of-thumb set-aside per quarter", "Above ÷ 4", "$3,750–$4,500"],
        ],
      },
      {
        type: "p",
        text: "The 25% to 30% set-aside is a planning rule of thumb applied to net profit — profit after deductible expenses, not gross invoices — and in Texas it only has to cover federal tax, which is why it sits lower than the range a California freelancer needs. It is not an IRS figure and it does not replace the estimate worksheet in Form 1040-ES. If your income is much higher, much lower, or arrives unevenly, the exact calculation and the safe-harbor rules below matter more than the percentage.",
      },
      { type: "h2", text: "How to pay now that EFTPS has closed to individuals" },
      {
        type: "p",
        text: "Older guides, including the previous version of this post, told individuals to enroll in the Electronic Federal Tax Payment System (EFTPS) and wait for a PIN by mail. That route is gone. New individual EFTPS enrollments ended October 17, 2025, and individual EFTPS payments ended in mid-November 2026 — the IRS page gives November 12, 2026, while EFTPS.gov gave November 13, a one-day discrepancy in primary sources that does not change what you do now. Businesses making EIN payments continue on EFTPS; individuals use the replacements the IRS names: IRS Direct Pay as a guest, or an IRS Online Account for Individuals. Pay from a checking or savings account, select the estimated-tax form and tax year carefully (a payment applied to the wrong year is a common and avoidable mess), and keep the confirmation number with your records for Form 2210 at filing time.",
      },
      { type: "h2", text: "Safe harbor: the penalty shield" },
      {
        type: "p",
        text: "You generally avoid an underpayment penalty if your withholding plus timely estimated payments reach at least 90% of the tax shown on your 2026 return, or 100% of the tax shown on your 2025 return — 110% if your 2025 adjusted gross income was more than $150,000, or more than $75,000 if married filing separately. The prior-year return must cover a full 12 months. There is also a de minimis exception: no penalty if you owe less than $1,000 after withholding and credits. Our [safe harbor rules guide](/blog/safe-harbor-rules-high-income-freelancers-2026) works through the 90/100/110 choice with dollar examples; Texas freelancers use the same federal rules, just with no state layer on top. For contrast, see how different the calendar looks in [California quarterly estimated taxes](/blog/quarterly-estimated-taxes-california-2026), where the state schedule is 30/40/0/30.",
      },
      {
        type: "callout",
        text: "Texas planning advantage, stated plainly: one payment system, four federal dates, no state estimate. The risk is not complexity — it is assuming 'no state income tax' means 'no quarterly tax at all' and meeting the full federal bill plus an underpayment charge in April.",
      },
      { type: "h2", text: "Common Texas pitfalls" },
      {
        type: "ul",
        items: [
          "Skipping estimates because Texas has no income tax, then owing federal income tax, self-employment tax, and an underpayment charge together in April.",
          "Applying the 25%–30% rule of thumb to gross invoices instead of net profit, which over-saves when expenses are high and under-saves when a client pays late in December.",
          "Trying to enroll in EFTPS as an individual in 2026; use IRS Direct Pay or your IRS online account instead.",
          "Assuming an LLC or corporation has no Texas filing duties because there is no income tax; franchise tax and sales tax are separate systems — verify your entity's obligations with the Comptroller.",
          "Forgetting the January 15, 2027 Q4 payment because the tax year has ended; it is part of the 2026 schedule.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do Texas freelancers pay quarterly state taxes?",
        a: "No. Texas has no personal income tax, so there is no state estimated payment or state income tax return for an individual freelancer. Federal estimated taxes are still due four times a year.",
      },
      {
        q: "When are federal quarterly taxes due for 2026?",
        a: "April 15, June 15, and September 15, 2026, and January 15, 2027. If a date falls on a weekend or federal holiday, it moves to the next business day.",
      },
      {
        q: "Can I still use EFTPS to pay as an individual?",
        a: "No. New individual enrollments ended October 17, 2025, and individual EFTPS payments ended in mid-November 2026. Individuals now use IRS Direct Pay or an IRS Online Account; EFTPS continues for business EIN payments.",
      },
      {
        q: "How much should a Texas freelancer set aside?",
        a: "As a labelled rule of thumb, 25% to 30% of net profit covers federal income and self-employment tax for many freelancers. The exact figure depends on profit, deductions, and credits — on $60,000 of net profit, self-employment tax alone is exactly $8,477.73.",
      },
      {
        q: "Does an LLC in Texas owe anything if there is no income tax?",
        a: "Possibly. Texas franchise (margin) tax is separate from income tax and applies by entity and revenue rules. Check current Texas Comptroller guidance for your entity instead of relying on a threshold quoted in an old article.",
      },
    ],
    related: [
      "january-15-2027-quarterly-tax-payment",
      "safe-harbor-rules-high-income-freelancers-2026",
      "quarterly-estimated-taxes-california-2026",
    ],
    tool: { href: "/tools/1099-tax-calculator", label: "1099 Tax Calculator" },
    sources: [
      {
        label: "Texas.gov: Why Texas — no corporate or personal income tax",
        href: "https://gov.texas.gov/business/page/why-texas",
      },
      {
        label: "IRS Fact Sheet FS-2026-02: EFTPS sunset and replacement payment options",
        href: "https://www.irs.gov/pub/taxpros/fs-2026-02.pdf",
      },
      {
        label: "IRS Publication 505, Tax Withholding and Estimated Tax",
        href: "https://www.irs.gov/publications/p505",
      },
      {
        label: "IRS Topic No. 554, Self-Employment Tax",
        href: "https://www.irs.gov/taxtopics/tc554",
      },
    ],
  },

  "quarterly-estimated-taxes-california-2026": {
    title: "California Quarterly Taxes 2026: 30/40/0/30 Schedule",
    description:
      "California estimated tax for 2026 is 30% on Apr 15, 40% on Jun 15, 0% on Sep 15 and 30% on Jan 15. Here is the FTB schedule with worked dollar amounts.",
    updatedAt: "2026-12-27",
    readTime: 6,
    category: "State notes",
    lead: "California does not split estimated tax into four equal payments. For 2026, the Franchise Tax Board schedule is 30% due April 15, 40% due June 15, 0% due September 15, and 30% due January 15, 2027 — so 70% of your estimated California tax is due by mid-June, on top of separate federal payments to the IRS.",
    blocks: [
      { type: "h2", text: "The 30/40/0/30 schedule, exactly" },
      {
        type: "p",
        text: "The front-loaded split is the single most important fact in California estimated tax, and it is where freelancers moving from another state get caught. The percentages apply to your total estimated California tax for the year, not to your income. There is no September state installment at all: the 0% line is real, and it means cash you might have reserved for a September state payment should already have gone out in April and June. The federal schedule runs in parallel on the same four dates, but federal required installments are generally built around four equal 25% shares of the required annual payment, subject to the annualized-income method if your income is uneven. Two systems, same dates, different shapes — budget them separately.",
      },
      {
        type: "table",
        caption: "Worked example: $8,000 estimated California tax plus $12,000 federal required annual payment (exact percentages and sums)",
        head: ["Due date", "California (30/40/0/30)", "Federal (25% each)", "Combined cash due"],
        rows: [
          ["April 15, 2026", "30% × $8,000 = $2,400", "$3,000", "$5,400"],
          ["June 15, 2026", "40% × $8,000 = $3,200", "$3,000", "$6,200"],
          ["September 15, 2026", "0% × $8,000 = $0", "$3,000", "$3,000"],
          ["January 15, 2027", "30% × $8,000 = $2,400", "$3,000", "$5,400"],
          ["Total", "$8,000", "$12,000", "$20,000"],
        ],
      },
      {
        type: "p",
        text: "Read the cumulative line, not just the installments: by June 15 you have paid $2,400 + $3,200 = $5,600 of the $8,000 California estimate, which is 70% of the state total, while only half the federal required amount is due. A freelancer who saves evenly month by month and pays 'a quarter each quarter' underpays California in June even if the annual total eventually matches, because the underpayment charge is computed installment by installment. If your income genuinely arrives late in the year, California has an annualized installment method comparable in spirit to the federal one; it requires records by period, which is another reason to [track business expenses and income by month](/blog/track-business-expenses-freelancer) rather than reconstructing the year in January.",
      },
      { type: "h2", text: "Two payments, two systems" },
      {
        type: "p",
        text: "Federal estimates go to the IRS, estimated on Form 1040-ES and paid through IRS Direct Pay or your IRS online account — individual EFTPS payments ended in mid-November 2026, so older instructions to enroll in EFTPS no longer apply to individuals. California estimates go to the Franchise Tax Board, estimated on Form 540-ES and paid through FTB Web Pay or the other FTB payment channels. A payment sent to the wrong agency does not count for the other one, and neither agency forwards it for you. Estimate the federal side first with the [1099 tax calculator](/tools/1099-tax-calculator) — self-employment tax is 15.3% on 92.35% of net earnings, plus federal income tax — then estimate the California side on your California taxable income, which is not simply your federal number copied across: California does not conform to every federal deduction and exclusion.",
      },
      { type: "h2", text: "California rates without the double-count" },
      {
        type: "p",
        text: "California income tax is progressive, and the top of the scale is where sloppy articles go wrong. You will see a top marginal rate of 13.3% quoted for very high incomes; that figure already includes the 1% Mental Health Services Tax on income over $1 million. Adding another 1% on top to reach 14.4% double-counts the same tax — the previous version of this post made exactly that error, and it has been removed. There is also no separate employee payroll tax to stack onto self-employment income in that calculation; your Social Security and Medicare burden is the federal self-employment tax, accounted for on the federal side. For most freelancers the practical point is simpler: your California marginal bracket, not the top rate, drives your estimate, so work from the FTB rate schedules for your filing status and income rather than from a headline percentage.",
      },
      { type: "h2", text: "Safe harbors, federal and California" },
      {
        type: "p",
        text: "Both systems let you avoid an underpayment charge by paying enough, on time, under a safe harbor instead of guessing the final bill exactly. Federally, that is generally 90% of the current year's tax or 100% of the prior year's tax, rising to 110% when prior-year adjusted gross income exceeded $150,000 ($75,000 married filing separately), with a de minimis exception if you owe less than $1,000 after withholding and credits. Our [safe harbor rules guide](/blog/safe-harbor-rules-high-income-freelancers-2026) explains the federal choice in full. California has its own version of the 90/100/110 structure, with an important high-income limit: at California AGI of $1 million or more ($500,000 married filing separately), the prior-year safe harbor is unavailable and you must pay based on the current year. Confirm the current FTB thresholds and exceptions on the FTB estimated-tax page before relying on them, because the state figures are the ones this site cannot compute for you.",
      },
      {
        type: "callout",
        text: "Exact vs rule of thumb: 30/40/0/30 and the dollar splits in the table are exact. Any single 'set aside X% of every invoice' figure for California is a rule of thumb that hides your bracket, deductions, and the June spike — this post deliberately does not give one. Estimate from last year's tax or a current-year projection instead.",
      },
      { type: "h2", text: "A workable California routine" },
      {
        type: "ul",
        items: [
          "In January, take last year's California tax and federal tax as your starting safe-harbor targets, adjusted for any income change you already know about.",
          "Calendar all four dates with both amounts: California 30/40/0/30, federal generally 25% each — June is your largest combined payment.",
          "Move money to a separate tax savings account as invoices are paid, sized from your estimate rather than a generic invoice percentage.",
          "Re-estimate after June 15 and again in December; if income jumped, increase the January installment and consider the annualized method with period records.",
          "Keep FTB and IRS confirmation numbers separately; you will need both payment histories when you file.",
        ],
      },
      {
        type: "p",
        text: "If you are comparing states or relocating, the contrast with [quarterly taxes in Texas](/blog/how-to-pay-quarterly-taxes-texas) is instructive: no state income tax and only the federal schedule. And if a single large project is what pushed your estimate up, [how much to save on a $5,000 project](/blog/how-much-to-save-for-taxes-5000-project) shows the per-project arithmetic before you annualize it.",
      },
    ],
    faqs: [
      {
        q: "What are California's 2026 estimated tax percentages and dates?",
        a: "30% due April 15, 2026; 40% due June 15, 2026; 0% due September 15, 2026; and 30% due January 15, 2027, per the Franchise Tax Board schedule.",
      },
      {
        q: "Is there really no September California payment?",
        a: "Correct — the September installment is 0% of estimated California tax. A federal installment is still generally due September 15, so the date is not payment-free overall.",
      },
      {
        q: "Is California's top rate 13.3% or 14.4%?",
        a: "The commonly quoted 13.3% top rate already includes the 1% Mental Health Services Tax on income over $1 million. Adding 1% again to get 14.4% double-counts it.",
      },
      {
        q: "Can I pay California and federal estimates in one payment?",
        a: "No. Federal estimates go to the IRS (Form 1040-ES, paid via Direct Pay or IRS online account) and California estimates go to the FTB (Form 540-ES, paid via FTB Web Pay or other FTB channels).",
      },
      {
        q: "What if most of my income arrives late in the year?",
        a: "Look at the annualized installment method in both systems, which bases required installments on income actually earned in each period. It needs period-by-period records, so track income monthly.",
      },
    ],
    related: [
      "safe-harbor-rules-high-income-freelancers-2026",
      "how-to-pay-quarterly-taxes-texas",
      "how-much-to-save-for-taxes-5000-project",
    ],
    tool: { href: "/tools/1099-tax-calculator", label: "1099 Tax Calculator" },
    sources: [
      {
        label: "California FTB: Estimated tax payments",
        href: "https://www.ftb.ca.gov/pay/estimated-tax-payments.html",
      },
      {
        label: "IRS Publication 505, Tax Withholding and Estimated Tax",
        href: "https://www.irs.gov/publications/p505",
      },
      {
        label: "IRS Fact Sheet FS-2026-02: EFTPS sunset and replacement payment options",
        href: "https://www.irs.gov/pub/taxpros/fs-2026-02.pdf",
      },
    ],
  },

  "safe-harbor-rules-high-income-freelancers-2026": {
    title: "Safe Harbor Rules 2026: 90%, 100% and 110% Explained",
    description:
      "Pay 90% of 2026 tax, or 100% of 2025 tax — 110% if 2025 AGI topped $150,000 — on time, and the underpayment penalty is off the table. Worked examples inside.",
    updatedAt: "2026-12-27",
    readTime: 6,
    category: "Quarterly estimated taxes",
    lead: "You generally avoid the federal underpayment penalty if your withholding and timely estimated payments reach the smaller of 90% of your 2026 tax or 100% of your 2025 tax — 110% of 2025 tax if your 2025 adjusted gross income was more than $150,000. Meet one of those targets on schedule and a large April balance costs you no penalty, only the tax itself.",
    blocks: [
      { type: "h2", text: "What a safe harbor actually protects" },
      {
        type: "p",
        text: "Estimated tax is pay-as-you-go, and the underpayment charge is essentially interest on the amount you should have paid by each due date but did not. A safe harbor replaces the unknowable final bill with a knowable target: pay enough, by each installment date, measured against either this year's tax or last year's, and the charge does not apply even if your income — and final tax — turns out far higher. It protects you from the penalty, never from the tax. The balance is still due with your return, so safe-harbor planning is penalty planning and cash-flow planning at the same time. Estimate the current-year side with the [1099 tax calculator](/tools/1099-tax-calculator) before deciding which target is cheaper.",
      },
      { type: "h2", text: "The three percentages" },
      {
        type: "ul",
        items: [
          "90% of the tax shown on your 2026 return — the current-year target; best when income falls or you can estimate accurately.",
          "100% of the tax shown on your 2025 return — the prior-year target, available when 2025 AGI was $150,000 or less ($75,000 or less if married filing separately).",
          "110% of the tax shown on your 2025 return — required instead of 100% when 2025 AGI was more than $150,000 (more than $75,000 married filing separately).",
        ],
      },
      {
        type: "p",
        text: "Conditions matter. The prior-year return must cover a full 12 months; a short tax year does not give you a prior-year target. Withholding is generally treated as paid evenly across the year even if it happens late, which makes increasing W-2 withholding — if you also have a job — a legitimate catch-up tool that estimated payments are not. And there is a floor below which none of this matters: if you owe less than $1,000 after withholding and credits, no underpayment penalty applies. That $1,000 de minimis rule is exact, and it is the reason small side incomes often need no quarterly payments at all.",
      },
      { type: "h2", text: "Worked example: choosing the cheaper target" },
      {
        type: "p",
        text: "Suppose your 2025 return showed $60,000 of total tax and AGI above $150,000, so your prior-year target for 2026 is 110% × $60,000 = $66,000, paid as four timely installments of $16,500. Now compare the current-year target under two outcomes. If 2026 tax ends at $80,000, 90% is $72,000 — the $66,000 prior-year target is cheaper, and you would owe the remaining $80,000 − $66,000 = $14,000 with your return, penalty-free. If 2026 tax ends at $70,000, 90% is $63,000 — cheaper than $66,000, so a good current-year estimate saves $3,000 of in-year cash. The decision rule is exact arithmetic, not a rule of thumb: compute both targets, pay the smaller on schedule, and reserve cash for the April difference.",
      },
      {
        type: "table",
        caption: "Worked safe-harbor comparison (exact figures; prior-year tax $60,000, prior AGI over $150,000)",
        head: ["Scenario", "90% of 2026 tax", "110% of 2025 tax", "Cheaper target", "Due with return"],
        rows: [
          ["2026 tax = $80,000", "$72,000", "$66,000", "$66,000 (prior year)", "$14,000"],
          ["2026 tax = $70,000", "$63,000", "$66,000", "$63,000 (current year)", "$7,000"],
          ["2026 tax = $100,000", "$90,000", "$66,000", "$66,000 (prior year)", "$34,000"],
        ],
      },
      { type: "h2", text: "Due dates and the cost of missing" },
      {
        type: "p",
        text: "Safe-harbor amounts must be paid by the installment dates: April 15, June 15, and September 15, 2026, and January 15, 2027, for the 2026 tax year. Paying the full annual target in January does not retroactively cover April, June, and September — the charge runs from each due date until the payment or the return due date. The rate is the federal short-term rate plus three percentage points, reset quarterly and compounded daily. For 2026 the individual underpayment rates are 7% in Q1, 6% in Q2, 7% in Q3, and 7% in Q4; the rate rises to 8% for Q1 2027. As a labelled approximation only — Form 2210 computes the exact charge with daily compounding — underpaying one installment by $10,000 for a full quarter at 7% costs roughly $10,000 × 7% × 3/12 ≈ $175. Small enough to be survivable, large enough that paying the safe-harbor amount on time is usually the better trade.",
      },
      {
        type: "table",
        caption: "Federal underpayment interest rates, individuals (exact published rates)",
        head: ["Period", "Annual rate"],
        rows: [
          ["Q1 2026 (Jan 1 – Mar 31)", "7%"],
          ["Q2 2026 (Apr 1 – Jun 30)", "6%"],
          ["Q3 2026 (Jul 1 – Sep 30)", "7%"],
          ["Q4 2026 (Oct 1 – Dec 31)", "7%"],
          ["Q1 2027 (Jan 1 – Mar 31)", "8%"],
        ],
      },
      { type: "h2", text: "Uneven income: the annualized method" },
      {
        type: "p",
        text: "Equal installments assume even income. If most of your profit arrives in the fourth quarter — a December product launch, a year-end contract — the annualized income installment method on Form 2210 Schedule AI bases each required installment on income actually earned in that period, so early installments can legitimately be smaller. It is more record-keeping, and it only helps if your records prove the timing, which is why monthly bookkeeping matters; see [how to track business expenses](/blog/track-business-expenses-freelancer). The same logic applies at state level with state-specific schedules: [California's 30/40/0/30 schedule](/blog/quarterly-estimated-taxes-california-2026) front-loads state payments regardless of the federal pattern, while [Texas freelancers](/blog/how-to-pay-quarterly-taxes-texas) have no state installment at all. Federal safe harbor never substitutes for a state one.",
      },
      {
        type: "callout",
        text: "Exact vs rule of thumb: 90%, 100%, 110%, the $150,000/$75,000 AGI thresholds, the $1,000 de minimis rule, and the 7/6/7/7 and 8% rates are exact published figures. Any 'set aside a percentage of each invoice' advice is a cash-flow rule of thumb layered on top — useful for saving, irrelevant to whether the penalty applies.",
      },
      { type: "h2", text: "A practical safe-harbor routine" },
      {
        type: "ul",
        items: [
          "When you file your 2025 return, write down total tax and AGI; that fixes your 100% or 110% target for all of 2026.",
          "Divide the target into four installments and calendar April 15, June 15, September 15, 2026, and January 15, 2027.",
          "Re-estimate current-year tax mid-year; switch to the 90% target only if it is clearly smaller and your estimate is solid.",
          "Reserve separately for the April balance — safe harbor removes the penalty, not the bill.",
          "Pay through IRS Direct Pay or your IRS online account; individual EFTPS payments ended in mid-November 2026.",
        ],
      },
    ],
    faqs: [
      {
        q: "What are the safe harbor percentages for 2026 estimated tax?",
        a: "90% of 2026 tax, or 100% of 2025 tax — 110% of 2025 tax if 2025 AGI was more than $150,000, or more than $75,000 if married filing separately. Pay the smaller target on time to avoid the underpayment penalty.",
      },
      {
        q: "Do I need quarterly payments if I will owe less than $1,000?",
        a: "Generally no penalty applies if you owe less than $1,000 after withholding and credits. That de minimis exception is separate from the 90/100/110 safe harbors.",
      },
      {
        q: "When are the 2026 estimated tax installments due?",
        a: "April 15, June 15, and September 15, 2026, and January 15, 2027. Safe-harbor amounts must be paid by each date; paying everything in January does not cover earlier installments.",
      },
      {
        q: "What does missing a safe harbor cost?",
        a: "An interest-based charge on the underpaid amount from the due date. Individual rates for 2026 are 7% in Q1, 6% in Q2, 7% in Q3, and 7% in Q4, rising to 8% in Q1 2027, compounded daily and computed exactly on Form 2210.",
      },
      {
        q: "My income is mostly in December. Must I pay equal installments?",
        a: "Not necessarily. The annualized income installment method (Form 2210 Schedule AI) bases required installments on income earned in each period, if your records support the timing.",
      },
    ],
    related: [
      "missed-quarterly-estimated-tax-payment-penalty",
      "january-15-2027-quarterly-tax-payment",
      "how-to-pay-quarterly-taxes-texas",
    ],
    tool: { href: "/tools/1099-tax-calculator", label: "1099 Tax Calculator" },
    sources: [
      {
        label: "IRS Publication 505, Tax Withholding and Estimated Tax",
        href: "https://www.irs.gov/publications/p505",
      },
      {
        label: "IRS Revenue Ruling 2026-15: Q4 2026 interest rates",
        href: "https://www.irs.gov/pub/irs-drop/rr-26-15.pdf",
      },
      {
        label: "IRS: Interest rates remain the same for the fourth quarter of 2026 (IR-2026-98)",
        href: "https://www.irs.gov/newsroom/interest-rates-remain-the-same-for-the-fourth-quarter-of-2026",
      },
      {
        label: "IRS: Interest rates increase for the first quarter of 2027",
        href: "https://www.irs.gov/newsroom/interest-rates-increase-for-the-first-quarter-of-2027",
      },
      {
        label: "IRS Fact Sheet FS-2026-02: EFTPS sunset and replacement payment options",
        href: "https://www.irs.gov/pub/taxpros/fs-2026-02.pdf",
      },
    ],
  },
};
