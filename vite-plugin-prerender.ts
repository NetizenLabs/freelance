import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";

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
 * visible content block inside #root (H1, lead answer, worked example,
 * FAQ, internal links). React's createRoot().render() replaces that block
 * on load, so users get the full app and crawlers/no-JS visitors get real
 * content that matches the page topic. Vercel serves these files before
 * the SPA rewrite in vercel.json.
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
  body: string[];
  faqs: Faq[];
}

const SITE = "https://taxforfreelancers.online";
const DISCLAIMER =
  "Estimates only, based on IRS figures as of December 2026. This is not tax advice — confirm your situation with a qualified tax professional.";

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
    ],
    faqs: [SE_FAQ, SET_ASIDE_FAQ, QUARTERLY_FAQ, MISC_FAQ, TEXAS_FAQ],
  },
  {
    path: "/tools/w2-vs-1099-calculator",
    title: "W-2 vs 1099 Calculator 2026 — Which Pays More After Tax?",
    description:
      "Compare a W-2 salary with 1099 contract income after self-employment tax, benefits and expenses. A 1099 rate usually needs to be well above the W-2 hourly equivalent.",
    h1: "W-2 vs 1099 Calculator",
    lead: "As a W-2 employee your employer pays half of the 15.3% payroll tax and usually covers benefits; as a 1099 contractor you pay the full 15.3% SE tax (on 92.35% of profit) and fund your own benefits, so equal gross pay is not equal take-home pay.",
    body: [
      "Worked example: $60,000 of 1099 net profit carries $8,477.73 of SE tax in 2026, versus $4,590 of employee payroll tax (7.65%) on $60,000 of W-2 wages — before valuing health insurance, retirement match and paid leave.",
    ],
    faqs: [SE_FAQ],
  },
  {
    path: "/tools/freelance-hourly-rate-calculator",
    title: "Freelance Hourly Rate Calculator — Rate Needed After Tax & Expenses",
    description:
      "Work backwards from the salary you want to the hourly rate you must charge, accounting for self-employment tax, unpaid time, expenses and platform fees.",
    h1: "Freelance Hourly Rate Calculator",
    lead: "Your rate has to cover income tax, 15.3% self-employment tax on 92.35% of profit, business expenses, and the hours you cannot bill — holidays, admin and finding work.",
    body: [
      "Worked example: to net $60,000 of profit you must first cover $8,477.73 of SE tax plus income tax, so gross billings need to be materially higher than $60,000 even before expenses.",
    ],
    faqs: [SE_FAQ],
  },
  {
    path: "/tools/upwork-fee-and-tax-calculator",
    title: "Upwork Fee and Tax Calculator 2026 — Take-Home After Fees & SE Tax",
    description:
      "Estimate Upwork earnings after platform fees, then 2026 self-employment tax (15.3% on 92.35% of net profit) and income tax. Upwork fees are generally deductible business expenses.",
    h1: "Upwork Fee and Tax Calculator",
    lead: "Tax is figured on net profit after deductible expenses, and Upwork service fees are generally a deductible business expense — so fees reduce both your income tax and your 15.3% self-employment tax base.",
    body: [
      "Worked example: $5,000 billed with $500 of fees and no other expenses leaves $4,500 of net profit; SE tax is $4,500 × 92.35% × 15.3% = $635.83, before income tax.",
    ],
    faqs: [
      SE_FAQ,
      {
        q: "Are Upwork fees tax-deductible?",
        a: "Generally yes — platform service fees are an ordinary and necessary business expense reported on Schedule C, which lowers the net profit that both income tax and self-employment tax are figured on.",
      },
    ],
  },
  {
    path: "/tools/fiverr-fee-and-tax-calculator",
    title: "Fiverr Fee and Tax Calculator 2026 — Take-Home After Fees & SE Tax",
    description:
      "Estimate Fiverr earnings after platform fees, then 2026 self-employment tax (15.3% on 92.35% of net profit) and income tax. Fiverr fees are generally deductible.",
    h1: "Fiverr Fee and Tax Calculator",
    lead: "You are taxed on net profit, not gross Fiverr sales: deductible platform fees come off first, then 15.3% self-employment tax applies to 92.35% of what remains.",
    body: [
      "Worked example: $5,000 of Fiverr sales with $1,000 of fees leaves $4,000 of net profit; SE tax is $4,000 × 92.35% × 15.3% = $565.18, before income tax.",
    ],
    faqs: [SE_FAQ],
  },
  {
    path: "/blog",
    title: "Freelancer Tax Guides 2026 — Quarterly Taxes, Deductions & 1099s",
    description:
      "Guides on quarterly estimated taxes, self-employment tax, the 92.35% rule, safe-harbor rules, home-office deduction, 1099-NEC vs 1099-K and freelancer write-offs.",
    h1: "Freelancer Tax Guides",
    lead: "Plain-English guides to US freelancer taxes: quarterly estimated payments and safe harbors, the 15.3% self-employment tax, deductions, and 1099 reporting.",
    body: [],
    faqs: [QUARTERLY_FAQ],
  },
  {
    path: "/about",
    title: "About Tax For Freelancers — Free US Freelance Tax Calculators",
    description:
      "Tax For Freelancers builds free calculators and guides that help US freelancers estimate self-employment tax, quarterly payments and take-home pay.",
    h1: "About Tax For Freelancers",
    lead: "Free calculators and guides for US freelancers estimating self-employment tax, quarterly estimated payments, platform fees and net income after tax.",
    body: [],
    faqs: [],
  },
  {
    path: "/contact",
    title: "Contact Tax For Freelancers",
    description: "Contact Tax For Freelancers about the freelance tax calculators and guides.",
    h1: "Contact",
    lead: "Questions or corrections about the calculators and guides on Tax For Freelancers.",
    body: [],
    faqs: [],
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Tax For Freelancers",
    description: "Privacy policy for Tax For Freelancers calculators and guides.",
    h1: "Privacy Policy",
    lead: "How Tax For Freelancers handles visitor data.",
    body: [],
    faqs: [],
  },
  {
    path: "/terms",
    title: "Terms of Use | Tax For Freelancers",
    description: "Terms of use for Tax For Freelancers. Estimates only — not tax advice.",
    h1: "Terms of Use",
    lead: "Terms for using the Tax For Freelancers calculators and guides. Estimates only — not tax advice.",
    body: [],
    faqs: [],
  },
];

const NAV_LINKS: [string, string][] = [
  ["/", "Freelance Tax Calculator"],
  ["/tools/1099-tax-calculator", "1099 Tax Calculator"],
  ["/tools/w2-vs-1099-calculator", "W-2 vs 1099 Calculator"],
  ["/tools/freelance-hourly-rate-calculator", "Hourly Rate Calculator"],
  ["/tools/upwork-fee-and-tax-calculator", "Upwork Fee & Tax Calculator"],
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

function parseBlogPosts(src: string): { slug: string; title: string; description: string }[] {
  const posts: { slug: string; title: string; description: string }[] = [];
  const re = /\{\s*slug:\s*"([^"]+)"[\s\S]*?title:\s*"([^"]+)"[\s\S]*?description:\s*"([^"]+)"/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src)) !== null) {
    posts.push({ slug: m[1], title: m[2], description: m[3] });
  }
  return posts;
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

  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": route.path.startsWith("/blog/") ? "Article" : "WebPage",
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
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    ...jsonLd.map(
      (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`
    ),
  ].join("\n    ");
  html = html.replace("</head>", `    ${headExtra}\n  </head>`);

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
  const staticBlock =
    `<main><h1>${esc(route.h1)}</h1><p>${esc(route.lead)}</p>` +
    route.body.map((p) => `<p>${esc(p)}</p>`).join("") +
    faqHtml +
    navHtml +
    `<p>${esc(DISCLAIMER)}</p></main>`;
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

      const routes: SeoRoute[] = [...ROUTES];
      const blogPath = path.resolve(root, "src/lib/blog.ts");
      if (fs.existsSync(blogPath)) {
        for (const post of parseBlogPosts(fs.readFileSync(blogPath, "utf-8"))) {
          routes.push({
            path: `/blog/${post.slug}`,
            title: post.title,
            description: post.description,
            h1: post.title,
            lead: post.description,
            body: [],
            faqs: [],
          });
        }
      }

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
      // eslint-disable-next-line no-console
      console.log(`[prerender] wrote ${routes.length} static SEO pages`);
    },
  };
}
