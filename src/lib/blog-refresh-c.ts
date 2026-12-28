// Batch 2C refreshed posts. Pure data; type-only import so this file is
// safe to load from vite-plugin-prerender.ts in the Node build context.
// Figures checked 2026-12-27 against the IRS/platform sources listed per post.
import type { RefreshPost } from "./blog-refresh-types";

export const REFRESH_C: Record<string, RefreshPost> = {
  "top-tax-write-offs-digital-marketers-2026": {
    title: "7 Tax Write-Offs for Digital Marketers in 2026",
    description:
      "Mileage pays 72.5¢ a mile in early 2026 and 76¢ from July. Seven marketer write-offs with Schedule C lines, allocation rules and records to keep.",
    updatedAt: "2026-12-27",
    readTime: 5,
    category: "Deductions & Records",
    lead: "The write-offs that move a marketer's tax bill most in 2026 are mileage at 72.5¢ per mile for January–June and 76¢ from July, the home office deduction, and software and ad spend — each deducted on a specific Schedule C line, and only for its business-use share.",
    blocks: [
      {
        type: "p",
        text: "You pay income tax and 15.3% self-employment tax on net profit, so every deductible dollar saves tax twice over: roughly 14.13¢ of SE tax below the wage base, plus income tax at your marginal rate. The catch is allocation — mixed personal and business costs are deductible only for the business portion, and several popular claims are narrower than they sound. Test the combined effect in the [1099 tax calculator](/tools/1099-tax-calculator).",
      },
      { type: "h2", text: "1. Business mileage — two rates in 2026" },
      {
        type: "p",
        text: "Driving to clients, shoots, events and suppliers is deductible at the standard mileage rate, which changes mid-year in 2026: 72.5¢ per mile from January 1 to June 30, and 76¢ per mile from July 1 to December 31. A single annual rate will misstate the deduction. Commuting from home to a regular workplace is not deductible; travel between business locations generally is, and if your home is your principal place of business, trips from home to temporary client sites generally count.",
      },
      {
        type: "table",
        caption:
          "Hypothetical: 2,000 business miles in each half of 2026, standard mileage method, Schedule C line 9 (car and truck expenses).",
        head: ["Period", "Miles", "Rate", "Deduction"],
        rows: [
          ["Jan 1 – Jun 30, 2026", "2,000", "72.5¢", "$1,450.00"],
          ["Jul 1 – Dec 31, 2026", "2,000", "76¢", "$1,520.00"],
          ["Full year", "4,000", "split rate", "$2,970.00"],
        ],
      },
      {
        type: "p",
        text: "Keep a contemporaneous log — date, miles, destination and business purpose for each trip — because mileage is a substantiation-heavy deduction. The log system is covered in [how to track business expenses](/blog/track-business-expenses-freelancer).",
      },
      { type: "h2", text: "2. Home office (Schedule C line 30)" },
      {
        type: "p",
        text: "A regularly and exclusively used workspace qualifies for either the simplified deduction of $5 per square foot up to $1,500, or the regular method based on actual housing costs via Form 8829. For renters in expensive housing the regular method is often several thousand dollars larger. The full comparison is in the [home office deduction guide](/blog/home-office-deduction-2026) — do not claim both a home office percentage of internet and the same internet bill again under utilities.",
      },
      { type: "h2", text: "3. Software and subscriptions (lines 18 / 27a)" },
      {
        type: "p",
        text: "SEO tools, design suites, email platforms, hosting, analytics and project tools used in the business are deductible, typically as office expenses (line 18) or other expenses (line 27a) — pick a consistent home for each category. The overbroad version of this claim is that every subscription is fully deductible: a tool also used personally is deductible only for its business share, and a subscription bought mainly for a client who reimburses you is handled under advertising and reimbursements below, not double-counted.",
      },
      { type: "h2", text: "4. Advertising and client ad spend (line 8)" },
      {
        type: "p",
        text: "Ads promoting your own services go on line 8, advertising. Client ad spend needs care: if a client reimburses you for media you bought on their behalf, the reimbursement is gross income and the spend is a deductible expense — reporting only the net understates both. If the client pays the platform directly, neither side is yours to report.",
      },
      { type: "h2", text: "5. Education that maintains your current skills (line 27a)" },
      {
        type: "p",
        text: "Courses, certifications and conferences that maintain or improve skills in your existing marketing business are deductible. Education that qualifies you for a new trade or business, or meets minimum requirements to enter the field, is not — a first marketing qualification taken to start freelancing is a different case from advanced training once you are operating. Keep invoices and a note of how the training relates to current client work.",
      },
      { type: "h2", text: "6. Travel and business meals (lines 24a / 24b)" },
      {
        type: "p",
        text: "Travel away from your tax home primarily for business — conferences, client engagements — supports deductions for transport and lodging on line 24a. Business meals are generally 50% deductible on line 24b, and entertainment is not deductible. A trip that is primarily personal does not become deductible because you answered email during it; document the business purpose, dates and who you met.",
      },
      { type: "h2", text: "7. Internet, phone and health insurance — three different treatments" },
      {
        type: "p",
        text: "Deduct the business-use percentage of internet and mobile phone bills: 60% business use of a $1,200 annual phone bill is a $720 deduction, and the percentage should reflect actual use you could explain, not a round guess applied to every bill. A dedicated business line is a business expense; the personal share of a shared line is not. Health insurance is different again: self-employed health insurance premiums are an above-the-line deduction on Schedule 1, not a Schedule C expense, so they reduce income tax but not SE tax. Eligibility is month-by-month — generally no deduction for months you were eligible for a subsidized employer plan, including through a spouse — and the deduction is limited by earned income from the business under which the plan is established, which is narrower than simply capping it at net profit.",
      },
      { type: "h2", text: "Two more lines marketers forget" },
      {
        type: "ul",
        items: [
          "Contract labor (line 11): subcontracted designers, writers and editors. If you pay an unincorporated contractor $2,000 or more for services in 2026, you generally must issue Form 1099-NEC.",
          "Commissions and fees (line 10): marketplace and payment-platform fees, covered in [are Upwork fees tax-deductible?](/blog/are-upwork-fees-tax-deductible).",
        ],
      },
      {
        type: "callout",
        text: "Allocation is where deductions are won or lost: business share only, no double-counting between home office and utilities, reimbursements reported gross, and a mileage log split at July 1 for the 2026 rate change.",
      },
    ],
    faqs: [
      {
        q: "What is the 2026 standard mileage rate?",
        a: "It is split: 72.5¢ per business mile from January 1 to June 30, 2026, and 76¢ per mile from July 1 to December 31, 2026. Log miles by date so each trip gets the right rate.",
      },
      {
        q: "Are all my software subscriptions fully deductible?",
        a: "Only the business-use share. Tools used partly for personal purposes are deductible in proportion to business use, and client-reimbursed costs are reported as income with the expense deducted, not netted away.",
      },
      {
        q: "Is health insurance a Schedule C write-off?",
        a: "No. Self-employed health insurance is an above-the-line deduction on Schedule 1. It reduces income tax but not self-employment tax, is tested month by month against employer-plan eligibility, and is limited by earned income from the business.",
      },
      {
        q: "Where do platform fees go?",
        a: "Schedule C line 10, commissions and fees. Report gross receipts first, then deduct Upwork, Fiverr or payment-processing fees, so net profit is what gets taxed.",
      },
      {
        q: "Can I deduct a course that helps me change careers?",
        a: "Generally no. Education must maintain or improve skills in your current business; training that qualifies you for a new trade or business is not deductible as a business expense.",
      },
    ],
    related: [
      "solo-401k-contribution-deadline-2026-freelancer",
      "home-office-deduction-2026",
      "track-business-expenses-freelancer",
      "are-upwork-fees-tax-deductible",
    ],
    tool: { href: "/tools/1099-tax-calculator", label: "1099 tax calculator" },
    sources: [
      {
        label: "IRS — Standard mileage rates (2026 split rate)",
        href: "https://www.irs.gov/tax-professionals/standard-mileage-rates",
      },
      {
        label: "IRS — Instructions for Schedule C (Form 1040)",
        href: "https://www.irs.gov/instructions/i1040sc",
      },
      {
        label: "IRS — Simplified option for home office deduction",
        href: "https://www.irs.gov/businesses/small-businesses-self-employed/simplified-option-for-home-office-deduction",
      },
      {
        label: "IRS — Am I required to file a Form 1099? ($2,000 threshold for 2026)",
        href: "https://www.irs.gov/businesses/small-businesses-self-employed/am-i-required-to-file-a-form-1099-or-other-information-return",
      },
    ],
  },

  "track-business-expenses-freelancer": {
    title: "How to Track Freelance Business Expenses in 2026",
    description:
      "Track every deduction: a $60,000 example with $11,070 of expenses cuts SE tax to $6,913.59. Schedule C lines, mileage logs and retention periods.",
    updatedAt: "2026-12-27",
    readTime: 5,
    category: "Deductions & Records",
    lead: "Expense tracking pays for itself in tax: in the example below, $11,070 of tracked expenses on $60,000 of gross income leaves $48,930 of net profit and $6,913.59 of self-employment tax. Missing just the $2,970 mileage deduction would add about $420 of SE tax alone.",
    blocks: [
      { type: "h2", text: "Separate the money first" },
      {
        type: "p",
        text: "Open a dedicated business checking account and put business spending on a dedicated card. All client income lands in the business account; all business expenses leave from it. This does not by itself create deductions, but it creates a clean audit trail and makes the monthly review below a categorization exercise instead of a reconstruction. For an LLC, keeping business and personal funds separate also supports the separateness of the entity — commingling is one factor courts look at, not an automatic loss of liability protection, and a sole proprietor has no veil to pierce in the first place. The practical reason to separate is substantiation.",
      },
      { type: "h2", text: "A three-tier system that survives busy months" },
      {
        type: "ul",
        items: [
          "Tier 1 — capture: every business cost on the business card or account; photograph paper receipts the day you get them into a dated folder.",
          "Tier 2 — import: accounting software or a disciplined spreadsheet fed by bank and card transactions, with categories mapped to Schedule C lines from the start. Choose tools on current pricing and features; product names and plans in this space change often, so verify before committing.",
          "Tier 3 — monthly review: fifteen minutes on a fixed day to categorize transactions, attach receipts, update the mileage log and note the business purpose of anything ambiguous while you still remember it.",
        ],
      },
      { type: "h2", text: "Categories mapped to Schedule C lines" },
      {
        type: "table",
        caption:
          "Hypothetical year: $60,000 gross receipts. Expense categories use the Schedule C line each belongs on; home office uses the simplified method at the $1,500 maximum.",
        head: ["Category (Schedule C line)", "Example amount", "Record to keep"],
        rows: [
          ["Gross receipts (line 1)", "$60,000.00", "Invoices, 1099-NEC / 1099-K, platform reports"],
          ["Commissions and fees (line 10)", "−$3,000.00", "Platform fee statements, not just the 1099-K"],
          ["Advertising (line 8)", "−$1,200.00", "Ad platform invoices"],
          ["Office / software (lines 18 / 27a)", "−$2,400.00", "Subscription receipts, business-use note"],
          ["Car and truck — mileage (line 9)", "−$2,970.00", "Contemporaneous mileage log (see below)"],
          ["Home office, simplified (line 30)", "−$1,500.00", "Office and home square footage"],
          ["Net profit (line 31)", "$48,930.00", "Profit-and-loss statement tying to the above"],
          ["SE tax on that profit (15.3% of 92.35%)", "$6,913.59", "Schedule SE"],
        ],
      },
      {
        type: "p",
        text: "Check the mileage line: 2,000 miles at 72.5¢ in the first half of 2026 is $1,450 and 2,000 miles at 76¢ in the second half is $1,520, totalling $2,970. Losing that one deduction raises profit to $51,900 and SE tax by $2,970 × 14.13% ≈ $420, before income tax. See how each line moves the total in the [1099 tax calculator](/tools/1099-tax-calculator), and which deductions belong on which line in [top tax write-offs for digital marketers](/blog/top-tax-write-offs-digital-marketers-2026).",
      },
      { type: "h2", text: "The mileage log" },
      {
        type: "p",
        text: "Mileage needs more than a yearly total. Record each business trip close to when it happens: date, miles driven, destination and business purpose. A log reconstructed in April from memory is weaker evidence than one kept during the year, and in 2026 the date also decides the rate — 72.5¢ through June 30, 76¢ from July 1. Note your odometer at the start and end of the year so business miles can be checked against total miles.",
      },
      { type: "h2", text: "Receipts: what proves an expense" },
      {
        type: "p",
        text: "For each expense you should be able to show amount, date, payee and business purpose. Bank and card statements prove payment but not purpose, so keep the invoice or receipt and add a one-line purpose note for anything a stranger could not decode. Digital copies are acceptable if they are legible and retrievable. Lodging expenses need documentary evidence regardless of amount, and other expenses of $75 or more generally do too, with narrow exceptions — the safe habit is to keep the receipt for everything you deduct. Platform fees deserve the same treatment: download annual fee reports rather than deriving fees from a 1099-K, as explained in [are Upwork fees tax-deductible?](/blog/are-upwork-fees-tax-deductible).",
      },
      { type: "h2", text: "How long to keep records" },
      {
        type: "ul",
        items: [
          "Income tax records: generally at least 3 years from the date you filed the return they support.",
          "Employment tax records, if you ever have employees: at least 4 years after the tax becomes due or is paid, whichever is later.",
          "Property records: until the limitations period expires for the year you dispose of the property — relevant to home office depreciation and equipment.",
          "Keep the return itself, plus Forms W-9 from contractors you pay and copies of any 1099s you issue, with the year's file.",
        ],
      },
      {
        type: "p",
        text: "If you pay unincorporated subcontractors $2,000 or more for services in 2026, collect Form W-9 before the first payment and expect to issue Form 1099-NEC; contractor records belong in the same system as expenses, on line 11. The home office records in the [home office deduction guide](/blog/home-office-deduction-2026) — measurements, lease, utility bills — complete the set.",
      },
      { type: "h2", text: "End of year in one sitting" },
      {
        type: "p",
        text: "With monthly reviews done, year-end is reconciliation, not archaeology: tie gross receipts to invoices and information returns, confirm every expense category maps to a Schedule C line, total the mileage log by rate period, and export a profit-and-loss statement. Any gap you find in January is a process fix for the new year, while the amounts are still small.",
      },
      {
        type: "callout",
        text: "The shoebox test still works: for every deduction, could you show a stranger the amount, date and business purpose from your records alone, three years later? If not, fix the record now, not at filing time.",
      },
    ],
    faqs: [
      {
        q: "How long should freelancers keep expense records?",
        a: "Generally at least 3 years from filing the return they support, 4 years for employment tax records, and property records until the limitations period expires for the year of disposal. Keeping the return and contractor W-9s with each year's file is a sound habit.",
      },
      {
        q: "What must a mileage log show?",
        a: "Date, miles, destination and business purpose for each trip, recorded close to the time of travel. In 2026 the date also sets the rate: 72.5¢ per mile through June 30 and 76¢ from July 1.",
      },
      {
        q: "Are bank statements enough proof of expenses?",
        a: "They prove payment, not business purpose. Keep invoices or receipts and a short purpose note, especially for lodging at any amount and other expenses of $75 or more, which generally require documentary evidence.",
      },
      {
        q: "Do I need accounting software?",
        a: "No — a spreadsheet with Schedule C-mapped categories and a monthly review works. Software mainly automates imports and categorization. Verify current product names and pricing before choosing, as plans in this market change frequently.",
      },
      {
        q: "Which Schedule C line do platform fees go on?",
        a: "Line 10, commissions and fees, after reporting gross receipts on line 1. Keep the platform's annual fee report as substantiation rather than relying on a 1099-K, which does not itemize fees.",
      },
    ],
    related: [
      "top-tax-write-offs-digital-marketers-2026",
      "home-office-deduction-2026",
      "are-upwork-fees-tax-deductible",
    ],
    tool: { href: "/tools/1099-tax-calculator", label: "1099 tax calculator" },
    sources: [
      {
        label: "IRS — Instructions for Schedule C (Form 1040)",
        href: "https://www.irs.gov/instructions/i1040sc",
      },
      {
        label: "IRS — Standard mileage rates (2026 split rate)",
        href: "https://www.irs.gov/tax-professionals/standard-mileage-rates",
      },
      { label: "IRS — Publication 334, Tax Guide for Small Business", href: "https://www.irs.gov/publications/p334" },
      {
        label: "IRS — Am I required to file a Form 1099? ($2,000 threshold for 2026)",
        href: "https://www.irs.gov/businesses/small-businesses-self-employed/am-i-required-to-file-a-form-1099-or-other-information-return",
      },
    ],
  },

  "upwork-vs-fiverr-fees-us-developers-2026": {
    title: "Upwork vs Fiverr Fees 2026: 0–15% vs 20% Compared",
    description:
      "Upwork charges 0–15% per contract in Dec 2026; Fiverr charges sellers 20%. On $5,000, SE tax ranges from $565.18 to $706.48 — full table inside.",
    updatedAt: "2026-12-27",
    readTime: 5,
    category: "Platform Fees & Gig Work",
    lead: "As of December 2026, Upwork's freelancer service fee is variable — 0% to 15% per contract, shown when you submit a proposal or receive an offer and locked for that contract — while Fiverr credits sellers 80% of the purchase amount, a flat 20% fee. On a $5,000 project that is the difference between keeping $5,000 and keeping $4,000 before tax.",
    blocks: [
      { type: "h2", text: "The fee structures, dated and sourced" },
      {
        type: "p",
        text: "Upwork no longer charges a single flat rate to freelancers: its pricing page lists a variable service fee of 0–15% per contract, applied to earnings including bonuses, with the percentage disclosed up front and fixed for the life of the contract. Direct Contracts, where you bring your own client, are priced separately at 5%. Fiverr's payment terms credit the seller 80% of each purchase amount — a 20% seller fee — including on extras and tips. Do not confuse that with Fiverr's buyer service fee, which the buyer pays on top and which is not your income or your deduction. Platform pricing changes, so treat these as December 2026 figures and check the fee on your own contract before quoting a client.",
      },
      { type: "h2", text: "A $5,000 project at every fee level" },
      {
        type: "table",
        caption:
          "Hypothetical $5,000 project, no other expenses. Net profit is after the platform fee; SE tax is 15.3% of 92.35% of net profit, before income tax.",
        head: ["Platform and fee", "Fee", "Net profit", "SE tax", "Kept after SE tax"],
        rows: [
          ["Upwork at 0%", "$0.00", "$5,000.00", "$706.48", "$4,293.52"],
          ["Upwork at 5%", "$250.00", "$4,750.00", "$671.15", "$4,078.85"],
          ["Upwork at 10%", "$500.00", "$4,500.00", "$635.83", "$3,864.17"],
          ["Upwork at 15%", "$750.00", "$4,250.00", "$600.51", "$3,649.49"],
          ["Fiverr at 20%", "$1,000.00", "$4,000.00", "$565.18", "$3,434.82"],
        ],
      },
      {
        type: "p",
        text: "Two lessons hide in the table. First, the fee gap matters more than the tax gap: moving from a 20% fee to a 10% fee on $5,000 keeps $500 more profit, costs $70.65 more SE tax, and still leaves you $429.35 ahead after SE tax. A bigger fee always reduces your tax bill and reduces your take-home by more. Second, the old comparison of flat 10% versus 20% is now a range: an Upwork contract priced at 15% is much closer to Fiverr than one priced at 0–5%. Run your contract's actual percentage through the [Upwork fee and tax calculator](/tools/upwork-fee-and-tax-calculator) or the [Fiverr fee and tax calculator](/tools/fiverr-fee-and-tax-calculator).",
      },
      { type: "h2", text: "How the fees are taxed" },
      {
        type: "p",
        text: "On both platforms you report gross earnings as income and deduct the platform fee on Schedule C, line 10, commissions and fees. Tax — SE tax and income tax — is figured on the net profit that remains. Reporting only the net amount that reached your bank understates gross receipts and can clash with platform records or a Form 1099-K, which reports gross processed amounts and does not itemize fees. The reporting walkthrough is in [are Upwork fees tax-deductible?](/blog/are-upwork-fees-tax-deductible), and the form thresholds are in [1099-NEC vs 1099-K](/blog/1099-nec-vs-1099-k-2026).",
      },
      { type: "h2", text: "Beyond the headline fee" },
      {
        type: "ul",
        items: [
          "Withdrawal and transfer costs vary by method and change over time; check current platform terms rather than relying on old figures, and record any business transfer fees as expenses.",
          "Discovery value differs: Fiverr's gig model can deliver buyers without proposals, which is what the 20% partly pays for; Upwork work is typically proposal- and relationship-driven, suiting longer engagements.",
          "Pricing power matters more than fee percentage: a $6,000 Fiverr order net of 20% leaves $4,800, more than a $5,000 Upwork contract at 10% leaving $4,500.",
          "Set-aside discipline is identical either way — see [how much to save on a $5,000 project](/blog/how-much-to-save-for-taxes-5000-project).",
        ],
      },
      { type: "h2", text: "Verdict without the superlative" },
      {
        type: "p",
        text: "For the same gross price, a lower fee always wins after tax, and Upwork's 0–15% range sits below Fiverr's 20% on every contract in the table. But contracts are not priced in a vacuum: if Fiverr's marketplace brings you work you would not otherwise win, or lets you charge more for productized services, the higher fee can still produce higher net profit. Compare net profit after fee and tax on realistic prices for your work, not fee percentages in isolation.",
      },
      {
        type: "callout",
        text: "December 2026 snapshot: Upwork 0–15% per contract, locked at proposal or offer; Fiverr 20% seller fee. Quote clients from the fee on your contract, not from a remembered flat rate.",
      },
    ],
    faqs: [
      {
        q: "What does Upwork charge freelancers in 2026?",
        a: "A variable service fee of 0–15% per contract as of December 2026, disclosed when you submit a proposal or receive an offer and locked for that contract, applied to earnings including bonuses. Direct Contracts are priced separately at 5%.",
      },
      {
        q: "What does Fiverr charge sellers?",
        a: "Fiverr credits sellers 80% of the purchase amount, a 20% fee, including on extras and tips. The separate buyer service fee is paid by the buyer and is not the seller's income or deduction.",
      },
      {
        q: "Are platform fees tax-deductible on both platforms?",
        a: "Yes. Report gross earnings as income and deduct Upwork or Fiverr fees on Schedule C line 10, commissions and fees. SE tax and income tax are then figured on net profit.",
      },
      {
        q: "Does a higher fee ever help by lowering my taxes?",
        a: "No. On $5,000, moving from a 20% fee to a 10% fee raises SE tax by $70.65 but keeps $500 more profit, leaving you $429.35 ahead after SE tax. Lower fees always leave more take-home at the same gross price.",
      },
    ],
    related: [
      "are-upwork-fees-tax-deductible",
      "how-much-to-save-for-taxes-5000-project",
      "1099-nec-vs-1099-k-2026",
    ],
    tool: { href: "/tools/upwork-fee-and-tax-calculator", label: "Upwork fee and tax calculator" },
    sources: [
      {
        label: "Upwork — Freelancer pricing (variable 0–15% service fee)",
        href: "https://www.upwork.com/pricing/freelancer",
      },
      {
        label: "Fiverr — Payment Terms of Service (seller credited 80%)",
        href: "https://www.fiverr.com/legal-portal/legal-terms/payment-terms-of-service",
      },
      {
        label: "IRS — Instructions for Schedule C (Form 1040)",
        href: "https://www.irs.gov/instructions/i1040sc",
      },
    ],
  },

  "are-upwork-fees-tax-deductible": {
    title: "Are Upwork Fees Tax-Deductible? Schedule C Line 10",
    description:
      "Yes: report $50,000 gross, deduct $5,000 of Upwork fees on Schedule C line 10, and pay tax on the net. 1099-K reconciliation explained for 2026.",
    updatedAt: "2026-12-27",
    readTime: 5,
    category: "Platform Fees & Gig Work",
    lead: "Yes. Upwork service fees are an ordinary and necessary business expense: report your gross earnings as income, deduct the fees on Schedule C, line 10 (commissions and fees), and pay income tax and self-employment tax only on the net profit that remains.",
    blocks: [
      { type: "h2", text: "Gross reporting is the rule, not net reporting" },
      {
        type: "p",
        text: "Many freelancers report only what reached their bank account. That understates gross receipts and invites a mismatch, because platforms report gross processed amounts to the IRS on Form 1099-K when thresholds are met, and the form does not itemize the fees taken out. Correct reporting shows both sides: gross on line 1, fees on line 10. Net profit — the figure SE tax and income tax are actually figured on — is identical, but the return now reconciles with third-party records, and your books show the true scale of the business. The same treatment applies to Fiverr's 20% seller fee and to payment-processing fees generally, whatever the processor's current pricing; record the fees you actually paid rather than estimating a percentage. Compare the fee structures in [Upwork vs Fiverr fees compared](/blog/upwork-vs-fiverr-fees-us-developers-2026).",
      },
      { type: "h2", text: "A $50,000 year, reconciled" },
      {
        type: "table",
        caption:
          "Hypothetical: $50,000 of Upwork billings at a 10% example fee, $500 of client refunds, $2,000 of other expenses. Upwork's actual fee is variable at 0–15% per contract as of December 2026.",
        head: ["Schedule C line", "Item", "Amount"],
        rows: [
          ["Line 1", "Gross receipts (matches platform gross / 1099-K box 1a in this example)", "$50,000.00"],
          ["Line 2", "Returns and allowances (refunds to clients)", "−$500.00"],
          ["Line 3 / 5", "Balance / gross profit (no cost of goods sold)", "$49,500.00"],
          ["Line 10", "Commissions and fees (Upwork service fees)", "−$5,000.00"],
          ["Other lines", "Other business expenses", "−$2,000.00"],
          ["Line 31", "Net profit", "$42,500.00"],
          ["Schedule SE", "SE tax: 15.3% of 92.35% of $42,500", "$6,005.06"],
        ],
      },
      {
        type: "p",
        text: "Note what the refunds do: they reduce gross receipts on line 2 rather than appearing as an expense, and if a refund happens in a later year than the original income, the timing follows your accounting method. The $5,000 of fees is never taxed — it is deducted before profit is struck — and at roughly 14.13% it saves about $706 of SE tax compared with a world where the fee was not deductible, plus income tax. Model your own fee level in the [Upwork fee and tax calculator](/tools/upwork-fee-and-tax-calculator).",
      },
      { type: "h2", text: "Reconciling with Form 1099-K" },
      {
        type: "p",
        text: "For 2026, a third-party settlement organization generally issues Form 1099-K only when it processed more than $20,000 and more than 200 transactions for you — both conditions, per platform — while payment-card transactions have no threshold, and some states set lower thresholds of their own. Three reconciliation points follow. First, box 1a is gross: it includes amounts later taken as fees and can include refunds, sales tax collected and personal payments that are not business income, so it will rarely equal your taxable profit and should not be copied onto the return as profit. Second, fees are not itemized on the form; substantiate line 10 from the platform's annual earnings or transaction report. Third, income is taxable whether or not a 1099-K arrives, and the same payment should not be counted twice if a client also issued a 1099-NEC — the overlap mechanics are in [1099-NEC vs 1099-K](/blog/1099-nec-vs-1099-k-2026).",
      },
      { type: "h2", text: "What else belongs on line 10" },
      {
        type: "ul",
        items: [
          "Marketplace service fees: Upwork's variable 0–15% per contract, Fiverr's 20% seller fee.",
          "Payment-processing fees charged to you as the seller, at the amounts actually billed.",
          "Referral or lead-generation commissions paid for work obtained.",
          "Not line 10: subcontractor pay (line 11, contract labor), advertising (line 8), or software subscriptions (lines 18 / 27a).",
        ],
      },
      {
        type: "p",
        text: "Keep the platform's annual report, fee invoices and bank records together so line 10 can be rebuilt without the platform's help; the filing system is in [how to track business expenses](/blog/track-business-expenses-freelancer). And when a single project lands, the set-aside arithmetic that follows from gross-minus-fee reporting is worked through in [how much to save on a $5,000 project](/blog/how-much-to-save-for-taxes-5000-project).",
      },
      {
        type: "callout",
        text: "Report gross, deduct fees on line 10, tax the net. If your Schedule C line 1 is lower than a 1099-K box 1a with no explanation in your records, that gap is exactly what a notice asks about.",
      },
    ],
    faqs: [
      {
        q: "Where do Upwork fees go on Schedule C?",
        a: "Line 10, commissions and fees. Report gross earnings on line 1 first, then deduct the fees, so net profit on line 31 is what income tax and SE tax are figured on.",
      },
      {
        q: "Can I just report the net amount I received?",
        a: "That understates gross receipts and can mismatch platform records or a Form 1099-K, which reports gross amounts without itemizing fees. Gross reporting with a line 10 deduction gives the same net profit and reconciles cleanly.",
      },
      {
        q: "Will I get a 1099-K from Upwork for 2026?",
        a: "Generally only if the platform processed more than $20,000 and more than 200 transactions for you in 2026 — both conditions, per platform — though some states set lower thresholds. Income is taxable whether or not the form arrives.",
      },
      {
        q: "Are Fiverr and payment-processing fees deductible the same way?",
        a: "Yes. Fiverr's 20% seller fee and processing fees charged to you are deducted on Schedule C line 10 at the amounts actually paid, after reporting gross receipts.",
      },
      {
        q: "How do refunds fit in?",
        a: "Client refunds are returns and allowances on Schedule C line 2, reducing gross receipts, rather than a business expense. In the example, $500 of refunds takes $50,000 of gross receipts to a $49,500 balance before fees and expenses.",
      },
    ],
    related: [
      "upwork-vs-fiverr-fees-us-developers-2026",
      "1099-nec-vs-1099-k-2026",
      "track-business-expenses-freelancer",
    ],
    tool: { href: "/tools/upwork-fee-and-tax-calculator", label: "Upwork fee and tax calculator" },
    sources: [
      {
        label: "IRS — Instructions for Schedule C (Form 1040)",
        href: "https://www.irs.gov/instructions/i1040sc",
      },
      {
        label: "IRS — New 1099-K reporting requirements (more than $20,000 and 200 transactions)",
        href: "https://www.irs.gov/businesses/new-1099-k-reporting-requirements-for-payment-settlement-entities",
      },
      {
        label: "IRS — FS-2025-08, 1099-K threshold guidance",
        href: "https://www.irs.gov/pub/taxpros/fs-2025-08.pdf",
      },
      {
        label: "Upwork — Freelancer pricing (variable 0–15% service fee)",
        href: "https://www.upwork.com/pricing/freelancer",
      },
    ],
  },
};
