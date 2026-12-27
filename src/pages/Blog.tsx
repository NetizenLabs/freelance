import React from "react";
import { Link } from "wouter";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { POSTS } from "@/lib/blog";
import {
  getRefresh,
  BLOG_INDEX_FAQS,
  CLUSTER_ORDER,
  normalizeCategory,
} from "@/lib/blog-refresh";

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function Blog() {
  useSeo({
    title: "Freelancer Tax Guides 2026 — Quarterly Taxes, Deductions and 1099s",
    description:
      "12 freelancer tax guides for 2026: 15.3% self-employment tax, quarterly due dates, deductions, 1099-NEC and 1099-K thresholds, and platform fees.",
    path: "/blog",
  });

  // Refreshed metadata wins over the original post record; publishedAt
  // always comes from POSTS.
  const merged = POSTS.map((post) => {
    const refresh = getRefresh(post.slug);
    return {
      slug: post.slug,
      title: refresh?.title ?? post.title,
      description: refresh?.description ?? post.description,
      category: normalizeCategory(refresh?.category ?? post.category),
      readTime: refresh?.readTime ?? post.readTime,
      publishedAt: post.publishedAt,
      updatedAt: refresh?.updatedAt,
    };
  });

  // Any category not in CLUSTER_ORDER is appended in POSTS order, so no
  // post can silently disappear from the index.
  const categories = [
    ...CLUSTER_ORDER.filter((cat) => merged.some((p) => p.category === cat)),
    ...merged
      .map((p) => p.category)
      .filter((cat, i, all) => all.indexOf(cat) === i && !CLUSTER_ORDER.includes(cat)),
  ];

  return (
    <main className="flex-1 container mx-auto px-4 py-8 md:py-12 max-w-4xl">
      <header className="border-b border-border pb-8 mb-10">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
          Freelancer Tax Guides 2026
        </h1>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          Plain-English guides to US freelancer taxes: quarterly estimated
          payments and safe harbors, the 15.3% self-employment tax,
          deductions, and 1099 reporting.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          By Abu Sufyan · Figures checked against IRS and platform sources;
          each guide shows its own updated date.
        </p>
      </header>

      {categories.map((category) => (
        <section key={category} className="mb-12">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            {category}
          </h2>
          <div>
            {merged
              .filter((post) => post.category === category)
              .map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="ledger-row group flex items-start justify-between gap-6 border-t border-border py-5 px-2 -mx-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <div className="min-w-0">
                    <h3 className="text-lg font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {post.description}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground tabular-nums">
                      {post.category} ·{" "}
                      {post.updatedAt
                        ? `Updated ${formatDate(post.updatedAt)}`
                        : formatDate(post.publishedAt)}{" "}
                      · {post.readTime} min read
                    </p>
                  </div>
                  <ArrowRight className="ledger-arrow mt-1 h-4 w-4 shrink-0 text-muted-foreground" />
                </Link>
              ))}
          </div>
        </section>
      ))}

      <section className="border-t border-border pt-10">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-6">
          Frequently asked questions
        </h2>
        <div>
          {BLOG_INDEX_FAQS.map((faq) => (
            <details key={faq.q} className="group border-t border-border py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                {faq.q}
                <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-muted-foreground leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-12 border-t border-border pt-8">
        <Link
          href="/tools/1099-tax-calculator"
          className="ledger-row group flex items-center justify-between gap-6 border border-border px-5 py-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <span className="text-foreground">
            <span className="font-medium transition-colors group-hover:text-primary">
              1099 tax calculator
            </span>
            <span className="block text-sm text-muted-foreground mt-1">
              Estimate self-employment tax, income tax and quarterly payments
              on your own profit figure.
            </span>
          </span>
          <ArrowRight className="ledger-arrow h-4 w-4 shrink-0 text-muted-foreground" />
        </Link>
      </section>
    </main>
  );
}
