import React, { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Shared ledger-style primitives for the tool pages: left-aligned,
// hairline rules, tabular numbers, one accent (primary), no cards,
// badges, gradients or heavy shadows. Supporting content (lead answer,
// worked tables, methodology, FAQ, links) is visible on the page, not
// prerender-only.

export function formatMoney(val: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(val);
}

export function formatMoneyWhole(val: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(val);
}

/** Brief highlight pulse whenever a result value changes. */
export function useResultPulse(value: number): boolean {
  const [pulsing, setPulsing] = useState(false);
  const previous = useRef(value);

  useEffect(() => {
    if (previous.current === value) return;
    previous.current = value;
    setPulsing(true);
    const timer = window.setTimeout(() => setPulsing(false), 650);
    return () => window.clearTimeout(timer);
  }, [value]);

  return pulsing;
}

export function LeadAnswer({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
      {children}
    </p>
  );
}

export function BylineLine() {
  return (
    <p className="mt-4 text-sm text-muted-foreground">
      By Abu Sufyan · Updated December 27, 2026 · 2026 figures checked
      against IRS sources (Rev. Proc. 2025-32; Schedule SE)
    </p>
  );
}

export function GuideSection({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="border-t border-border py-10">
      <h2 id={id} className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      {intro ? (
        <div className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
          {intro}
        </div>
      ) : null}
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function DataTable({
  caption,
  columns,
  rows,
}: {
  caption?: string;
  columns: string[];
  rows: React.ReactNode[][];
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-sm tabular-nums">
        {caption ? (
          <caption className="px-4 pt-3 text-left text-sm text-muted-foreground">
            {caption}
          </caption>
        ) : null}
        <thead>
          <tr className="border-b border-border bg-muted/40 text-left">
            {columns.map((column, i) => (
              <th
                key={column}
                scope="col"
                className={`px-4 py-3 font-medium ${
                  i > 0 ? "text-right" : ""
                }`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-b border-border transition-colors last:border-0 hover:bg-muted/40"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`px-4 py-3 ${
                    cellIndex > 0 ? "text-right" : "font-medium"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export interface GuideFaq {
  q: string;
  a: string;
}

export function FaqList({
  faqs,
  title = "Frequently asked questions",
}: {
  faqs: GuideFaq[];
  title?: string;
}) {
  return (
    <GuideSection id="faq-heading" title={title}>
      <div className="divide-y divide-border border-y border-border">
        {faqs.map((faq) => (
          <details key={faq.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-1 py-4 font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 [&::-webkit-details-marker]:hidden">
              {faq.q}
              <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <p className="max-w-3xl px-1 pb-5 leading-relaxed text-muted-foreground">
              {faq.a}
            </p>
          </details>
        ))}
      </div>
    </GuideSection>
  );
}

export function Methodology({
  items,
  sources,
}: {
  items: string[];
  sources?: string;
}) {
  return (
    <GuideSection id="methodology-heading" title="How this estimate works">
      <ul className="max-w-3xl list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {sources ? (
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Sources: {sources}
        </p>
      ) : null}
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        Estimates for general information, not tax advice. Confirm your
        figures with a qualified tax professional before filing or paying.
      </p>
    </GuideSection>
  );
}

export interface RelatedLink {
  href: string;
  label: string;
  description?: string;
}

export function RelatedLinks({
  title = "Supporting guides and calculators",
  links,
}: {
  title?: string;
  links: RelatedLink[];
}) {
  return (
    <GuideSection id="related-heading" title={title}>
      <ul className="divide-y divide-border border-y border-border">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group flex items-center justify-between gap-6 rounded-md px-2 py-4 transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <span>
                <span className="block font-medium">{link.label}</span>
                {link.description ? (
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {link.description}
                  </span>
                ) : null}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </GuideSection>
  );
}

/** Labelled money input with a visible focus ring and min=0 guard. */
export function MoneyField({
  id,
  label,
  value,
  onChange,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          $
        </span>
        <Input
          id={id}
          type="number"
          inputMode="decimal"
          min="0"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pl-7 tabular-nums transition-shadow focus-visible:ring-2 focus-visible:ring-primary/50"
        />
      </div>
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

/** One label/value line in a result ledger. */
export function ResultRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div
      className={`flex items-baseline justify-between gap-4 ${
        strong ? "border-t border-border pt-3 font-semibold" : ""
      }`}
    >
      <dt className={strong ? "" : "text-muted-foreground"}>{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}
