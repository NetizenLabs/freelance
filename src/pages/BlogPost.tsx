import React from "react";
import { useParams, Link } from "wouter";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useSeo, useJsonLd, absoluteUrl } from "@/lib/seo";
import { getPostBySlug, POSTS, type PostBlock } from "@/lib/blog";
import { getRefresh, ARTICLE_DISCLAIMER, normalizeCategory } from "@/lib/blog-refresh";
import type { Block } from "@/lib/blog-refresh-types";
import {
  TocDesktop,
  TocMobile,
  slugifyHeading,
  type TocItem,
} from "@/components/TableOfContents";

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

// Inline markdown links: [label](/internal-path) or [label](https://…).
// Everything else renders as plain text.
function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\))/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (!match) return <React.Fragment key={i}>{part}</React.Fragment>;
    const [, label, href] = match;
    const className =
      "text-primary underline decoration-primary/40 underline-offset-2 transition-colors hover:decoration-primary";
    if (href.startsWith("/")) {
      return (
        <Link key={i} href={href} className={className}>
          {label}
        </Link>
      );
    }
    return (
      <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {label}
      </a>
    );
  });
}

function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = getPostBySlug(slug || "");
  const refresh = post ? getRefresh(post.slug) : undefined;

  const title = refresh?.title ?? post?.title;
  const description = refresh?.description ?? post?.description;
  const category = normalizeCategory(refresh?.category ?? post?.category ?? "");
  const readTime = refresh?.readTime ?? post?.readTime;
  const updatedAt = refresh?.updatedAt ?? post?.publishedAt;

  useSeo({
    title: post && title ? title : "Post Not Found | Tax For Freelancers",
    description: post && description ? description : "This blog post could not be found.",
    path: post ? `/blog/${post.slug}` : "/blog",
    ogType: "article",
  });

  const wordCount = refresh
    ? countWords(refresh.lead) +
      refresh.blocks.reduce((sum, block) => {
        if (block.type === "ul") return sum + block.items.reduce((s, item) => s + countWords(item), 0);
        if (block.type === "table")
          return (
            sum +
            block.head.reduce((s, cell) => s + countWords(cell), 0) +
            block.rows.reduce((s, row) => s + row.reduce((r, cell) => r + countWords(cell), 0), 0)
          );
        if (block.type === "link") return sum + countWords(block.label) + countWords(block.text ?? "");
        return sum + countWords(block.text);
      }, 0) +
      refresh.faqs.reduce((sum, faq) => sum + countWords(faq.q) + countWords(faq.a), 0)
    : 0;

  useJsonLd(
    post && title && description
      ? [
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: title,
            description,
            datePublished: post.publishedAt,
            dateModified: updatedAt,
            author: {
              "@type": "Person",
              name: "Abu Sufyan",
              url: absoluteUrl("/about"),
            },
            publisher: {
              "@type": "Organization",
              name: "Tax For Freelancers",
              logo: { "@type": "ImageObject", url: absoluteUrl("/favicon.svg") },
            },
            image: absoluteUrl("/opengraph.jpg"),
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": absoluteUrl(`/blog/${post.slug}`),
            },
            articleSection: category,
            ...(wordCount > 0 ? { wordCount } : {}),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
              {
                "@type": "ListItem",
                position: 3,
                name: title,
                item: absoluteUrl(`/blog/${post.slug}`),
              },
            ],
          },
          // FAQPage schema mirrors the visible FAQ section below verbatim.
          ...(refresh && refresh.faqs.length > 0
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: refresh.faqs.map((faq) => ({
                    "@type": "Question",
                    name: faq.q,
                    acceptedAnswer: { "@type": "Answer", text: faq.a },
                  })),
                },
              ]
            : []),
        ]
      : null
  );

  if (!post || !title) {
    return (
      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Post Not Found
        </h1>
        <p className="mt-4 text-muted-foreground">
          We couldn&apos;t find the article you were looking for.
        </p>
        <Link
          href="/blog"
          className="mt-6 inline-block text-primary underline decoration-primary/40 underline-offset-2 transition-colors hover:decoration-primary"
        >
          Return to blog
        </Link>
      </main>
    );
  }

  // Related posts come from the refresh data (never self); fall back to
  // same-category posts for any slug not yet refreshed.
  const relatedSlugs = (refresh?.related ?? []).filter((s) => s !== post.slug);
  const relatedPosts = (
    relatedSlugs.length > 0
      ? relatedSlugs
          .map((s) => POSTS.find((p) => p.slug === s))
          .filter((p): p is NonNullable<typeof p> => Boolean(p))
      : POSTS.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 3)
  ).map((p) => {
    const r = getRefresh(p.slug);
    return {
      slug: p.slug,
      title: r?.title ?? p.title,
      category: normalizeCategory(r?.category ?? p.category),
      readTime: r?.readTime ?? p.readTime,
    };
  });

  const tool = refresh?.tool ?? {
    href: "/tools/1099-tax-calculator",
    label: "1099 tax calculator",
  };

  // TOC from h2 blocks, with unique slugified ids.
  const headingTexts = refresh
    ? refresh.blocks.filter((b) => b.type === "h2").map((b) => (b as { text: string }).text)
    : post.content.filter((b) => b.type === "h2").map((b) => (b as { text: string }).text);
  const tocItems: TocItem[] = [];
  const seen = new Map<string, number>();
  const headingIds = headingTexts.map((text) => {
    const base = slugifyHeading(text);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count}`;
    tocItems.push({ id, text });
    return id;
  });
  let headingIndex = 0;
  const nextHeadingId = (): string | undefined => headingIds[headingIndex++];

  const renderBlock = (block: Block, idx: number): React.ReactNode => {
    switch (block.type) {
      case "h2":
        return (
          <h2
            key={idx}
            id={nextHeadingId()}
            className="text-2xl font-semibold tracking-tight text-foreground mt-12 mb-5 scroll-mt-24"
          >
            {block.text}
          </h2>
        );
      case "h3":
        return (
          <h3 key={idx} className="text-xl font-medium text-foreground mt-8 mb-4">
            {block.text}
          </h3>
        );
      case "p":
        return (
          <p key={idx} className="text-foreground/90 leading-relaxed mb-6">
            {renderInline(block.text)}
          </p>
        );
      case "ul":
        return (
          <ul key={idx} className="my-6 space-y-2 list-disc pl-6 text-foreground/90">
            {block.items.map((item, i) => (
              <li key={i} className="leading-relaxed">
                {renderInline(item)}
              </li>
            ))}
          </ul>
        );
      case "callout":
        return (
          <div
            key={idx}
            className="my-8 border-l-2 border-primary bg-muted/30 px-5 py-4 text-foreground leading-relaxed"
          >
            {renderInline(block.text)}
          </div>
        );
      case "table":
        return (
          <figure key={idx} className="my-8">
            <div className="overflow-x-auto border border-border">
              <table className="w-full border-collapse text-sm tabular-nums">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-left">
                    {block.head.map((cell, i) => (
                      <th key={i} className="px-4 py-3 font-semibold text-foreground">
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, r) => (
                    <tr
                      key={r}
                      className="border-b border-border/60 transition-colors last:border-b-0 hover:bg-muted/40"
                    >
                      {row.map((cell, c) => (
                        <td key={c} className="px-4 py-3 text-foreground/90 align-top">
                          {renderInline(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {block.caption ? (
              <figcaption className="mt-2 text-xs text-muted-foreground leading-relaxed">
                {block.caption}
              </figcaption>
            ) : null}
          </figure>
        );
      case "link":
        return (
          <p key={idx} className="my-6">
            <Link
              href={block.href}
              className="group inline-flex items-center gap-2 font-medium text-primary transition-colors hover:text-foreground"
            >
              {block.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            {block.text ? (
              <span className="block mt-1 text-sm text-muted-foreground">{block.text}</span>
            ) : null}
          </p>
        );
      default:
        return null;
    }
  };

  // Fallback renderer for any post not yet refreshed (old block model).
  const renderLegacyBlock = (block: PostBlock, idx: number): React.ReactNode => {
    switch (block.type) {
      case "h2":
        return (
          <h2
            key={idx}
            id={nextHeadingId()}
            className="text-2xl font-semibold tracking-tight text-foreground mt-12 mb-5 scroll-mt-24"
          >
            {block.text}
          </h2>
        );
      case "h3":
        return (
          <h3 key={idx} className="text-xl font-medium text-foreground mt-8 mb-4">
            {block.text}
          </h3>
        );
      case "ul":
        return (
          <ul key={idx} className="my-6 space-y-2 list-disc pl-6 text-foreground/90">
            {block.items.map((item, i) => (
              <li key={i} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        );
      case "callout":
        return (
          <div
            key={idx}
            className="my-8 border-l-2 border-primary bg-muted/30 px-5 py-4 text-foreground leading-relaxed"
          >
            {block.text}
          </div>
        );
      case "cta":
        return null;
      default:
        return (
          <p key={idx} className="text-foreground/90 leading-relaxed mb-6">
            {block.text}
          </p>
        );
    }
  };

  return (
    <main className="flex-1 container mx-auto px-4 py-8 md:py-12 max-w-6xl">
      <Link
        href="/blog"
        className="inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground mb-8"
      >
        <span className="mr-2">←</span> Back to blog
      </Link>

      <header className="border-b border-border pb-8 mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
          {category}
        </p>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground leading-tight">
          {title}
        </h1>
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
          {refresh ? refresh.lead : post.description}
        </p>
        <p className="mt-6 text-sm text-muted-foreground tabular-nums">
          By Abu Sufyan · Published {formatDate(post.publishedAt)}
          {refresh ? ` · Updated ${formatDate(refresh.updatedAt)}` : ""} · {readTime} min
          read
        </p>
      </header>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_220px] gap-12">
        <div className="min-w-0 max-w-3xl">
          <TocMobile items={tocItems} />
          <article>
            {refresh
              ? refresh.blocks.map((block, idx) => renderBlock(block, idx))
              : post.content.map((block, idx) => renderLegacyBlock(block, idx))}
          </article>

          <section className="mt-12">
            <Link
              href={tool.href}
              className="ledger-row group flex items-center justify-between gap-6 border border-border px-5 py-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span className="text-foreground">
                <span className="font-medium transition-colors group-hover:text-primary">
                  {tool.label}
                </span>
                <span className="block text-sm text-muted-foreground mt-1">
                  Run the numbers in this guide on your own income.
                </span>
              </span>
              <ArrowRight className="ledger-arrow h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
          </section>

          {refresh && refresh.faqs.length > 0 ? (
            <section className="mt-14">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-4">
                Frequently asked questions
              </h2>
              <div>
                {refresh.faqs.map((faq) => (
                  <details key={faq.q} className="group border-t border-border py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                      {faq.q}
                      <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 text-foreground/90 leading-relaxed">{faq.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          {refresh && refresh.sources.length > 0 ? (
            <section className="mt-12">
              <h2 className="text-lg font-semibold tracking-tight text-foreground mb-3">
                Sources
              </h2>
              <ul className="space-y-2 text-sm">
                {refresh.sources.map((source) => (
                  <li key={source.href}>
                    <a
                      href={source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline decoration-primary/40 underline-offset-2 transition-colors hover:decoration-primary"
                    >
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <p className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground leading-relaxed">
            {ARTICLE_DISCLAIMER}
          </p>
        </div>

        <TocDesktop items={tocItems} />
      </div>

      {relatedPosts.length > 0 ? (
        <section className="mt-16 border-t border-border pt-10 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-2">
            Keep reading
          </h2>
          <div>
            {relatedPosts.map((rp) => (
              <Link
                key={rp.slug}
                href={`/blog/${rp.slug}`}
                className="ledger-row group flex items-start justify-between gap-6 border-t border-border py-5 px-2 -mx-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div className="min-w-0">
                  <h3 className="font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
                    {rp.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                    {rp.category} · {rp.readTime} min read
                  </p>
                </div>
                <ArrowRight className="ledger-arrow mt-1 h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
