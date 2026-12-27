import React, { useEffect } from "react";
import { Layout } from "@/components/Layout";
import { useSeo } from "@/lib/seo";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const LINKS = [
  { title: "Home", description: "Freelance tax overview and the self-employment tax panel.", href: "/" },
  { title: "1099 tax calculator", description: "Self-employment tax, federal income tax and quarterly payments on 1099 income.", href: "/tools/1099-tax-calculator" },
  { title: "W-2 vs 1099 calculator", description: "Compare a salary offer with a contract rate after tax, expenses and benefits.", href: "/tools/w2-vs-1099-calculator" },
  { title: "Freelance hourly rate calculator", description: "Work backwards from the take-home pay you want to the rate you need to charge.", href: "/tools/freelance-hourly-rate-calculator" },
  { title: "Upwork fee and tax calculator", description: "Upwork earnings after platform fees, then self-employment and income tax.", href: "/tools/upwork-fee-and-tax-calculator" },
  { title: "Fiverr fee and tax calculator", description: "Fiverr earnings after platform fees, then self-employment and income tax.", href: "/tools/fiverr-fee-and-tax-calculator" },
  { title: "Freelancer tax guides", description: "Guides on quarterly taxes, deductions, platform fees and 1099 forms.", href: "/blog" },
];

export default function NotFound() {
  useSeo({
    title: "Page not found | Tax For Freelancers",
    description:
      "That page does not exist on Tax For Freelancers. Find the 1099, W-2 vs 1099, hourly rate, Upwork and Fiverr calculators and freelancer tax guides from here.",
  });

  // seo.ts has no robots option, so set noindex directly and restore the
  // site default when leaving this page.
  useEffect(() => {
    let el = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const previous = el?.getAttribute("content") ?? null;
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute("name", "robots");
      document.head.appendChild(el);
    }
    el.setAttribute("content", "noindex, follow");
    return () => {
      if (previous === null) {
        el?.remove();
      } else {
        el?.setAttribute("content", previous);
      }
    };
  }, []);

  return (
    <Layout
      title="Page not found"
      description="The page you are looking for does not exist, or may have moved. The calculators and guides below are the fastest way back in."
    >
      <p className="tabular-nums text-sm text-muted-foreground">404</p>
      <ul className="not-prose divide-y divide-border border-y border-border">
        {LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="ledger-row group flex items-center justify-between gap-6 py-4 px-2 -mx-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span>
                <span className="block font-medium">{link.title}</span>
                <span className="block text-sm text-muted-foreground mt-0.5">
                  {link.description}
                </span>
              </span>
              <ArrowRight className="ledger-arrow h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
          </li>
        ))}
      </ul>
      <p>
        Followed a link from one of our own pages to get here? Please report
        it via the <Link href="/contact">Contact page</Link> with the address
        you came from, so the broken link can be fixed.
      </p>
    </Layout>
  );
}
