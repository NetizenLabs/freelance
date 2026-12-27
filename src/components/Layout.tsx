import React from "react";
import { Link } from "wouter";

/**
 * Ledger shell for statics and blog pages: breadcrumb, left-aligned
 * semibold H1, lead description, hairline, then prose in foreground
 * (not muted) with tabular table figures. Props unchanged so existing
 * callers (About/Contact/Privacy/Terms/Blog/BlogPost) keep working.
 */
export function Layout({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <main className="flex-1 container mx-auto px-4 py-10 md:py-14 max-w-4xl w-full">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-8">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link
              href="/"
              className="ledger-link hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="text-border">
            /
          </li>
          <li aria-current="page" className="text-foreground">
            {title}
          </li>
        </ol>
      </nav>

      <header className="border-b border-border pb-8 mb-10">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
          {title}
        </h1>
        {description && (
          <p className="text-muted-foreground text-lg leading-relaxed mt-3 max-w-2xl">
            {description}
          </p>
        )}
      </header>

      <div className="ledger-prose prose prose-gray dark:prose-invert max-w-none prose-p:text-foreground prose-li:text-foreground prose-strong:text-foreground prose-h2:text-2xl prose-h2:font-semibold prose-h2:tracking-tight prose-h3:text-xl prose-h3:font-medium prose-a:text-primary prose-a:underline-offset-4 prose-table:tabular-nums prose-td:tabular-nums prose-th:tabular-nums">
        {children}
      </div>
    </main>
  );
}
