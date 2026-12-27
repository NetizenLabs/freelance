import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { QUARTER_DATES, money, quarterlySplit } from "@/components/TaxEnrichment";

const SS_CAP = 184500;
const PRESETS = [5000, 25000, 60000, 100000];

export default function SeTaxPanel() {
  const [profitInput, setProfitInput] = useState<string>("60000");
  const [copied, setCopied] = useState(false);

  const profit = Math.max(0, parseFloat(profitInput) || 0);
  const taxable = profit * 0.9235;
  const ssTax = Math.min(taxable, SS_CAP) * 0.124;
  const medicareTax = taxable * 0.029;
  const seTax = ssTax + medicareTax;
  const quarters = quarterlySplit(seTax);
  const effective = profit > 0 ? (seTax / profit) * 100 : 0;
  const ssShare = seTax > 0 ? (ssTax / seTax) * 100 : 0;

  const today = new Date();
  const nextIdx = QUARTER_DATES.findIndex(
    (q) => new Date(q.iso + "T23:59:59") >= today
  );

  const copySchedule = async () => {
    const lines = [
      `Self-employment tax estimate on ${money(profit)} net profit: ${money(seTax)}`,
      ...QUARTER_DATES.map(
        (q, i) => `${q.label} due ${q.date}: ${money(quarters[i])}`
      ),
      "Self-employment tax only; federal income tax is additional. Estimate, not tax advice.",
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-baseline justify-between gap-4 mb-1">
        <h2 className="font-semibold tracking-tight">Self-employment tax</h2>
        <span className="text-sm text-muted-foreground tabular-nums">
          2026 figures
        </span>
      </div>
      <p className="text-sm text-muted-foreground mb-5">
        15.3% of 92.35% of net profit, before income tax.
      </p>

      <Label htmlFor="se-profit" className="mb-2 block">
        Net freelance profit
      </Label>
      <div className="relative mb-3">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          $
        </span>
        <Input
          id="se-profit"
          type="number"
          inputMode="decimal"
          min="0"
          value={profitInput}
          onChange={(e) => setProfitInput(e.target.value)}
          className="pl-7 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
      </div>
      <div className="flex flex-wrap gap-2 mb-6" aria-label="Preset profit amounts">
        {PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setProfitInput(String(p))}
            aria-pressed={profit === p}
            className={`preset-chip rounded-md border px-3 py-1.5 text-sm tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
              profit === p
                ? "border-primary bg-primary/10 text-foreground font-medium"
                : "border-border text-muted-foreground hover:text-foreground hover:bg-muted/60"
            }`}
          >
            ${p / 1000}k
          </button>
        ))}
      </div>

      <dl className="space-y-2 text-sm tabular-nums">
        <div className="result-row flex justify-between gap-4 px-2 -mx-2 py-1 rounded-md">
          <dt className="text-muted-foreground">Taxable earnings (92.35%)</dt>
          <dd>{money(taxable)}</dd>
        </div>
        <div className="result-row flex justify-between gap-4 px-2 -mx-2 py-1 rounded-md">
          <dt className="text-muted-foreground">Social Security (12.4%)</dt>
          <dd>{money(ssTax)}</dd>
        </div>
        <div className="result-row flex justify-between gap-4 px-2 -mx-2 py-1 rounded-md">
          <dt className="text-muted-foreground">Medicare (2.9%)</dt>
          <dd>{money(medicareTax)}</dd>
        </div>
      </dl>

      <div
        aria-hidden="true"
        className="mt-4 flex h-2 overflow-hidden rounded-sm bg-muted"
      >
        <div className="split-bar bg-primary" style={{ width: `${ssShare}%` }} />
        <div className="split-bar bg-muted-foreground/50" style={{ width: `${100 - ssShare}%` }} />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Social Security part is capped at the $184,500 wage base; Medicare is
        not capped.
      </p>

      <div className="mt-6 border-t border-border pt-5 flex items-end justify-between gap-4">
        <div>
          <div className="text-sm text-muted-foreground">Self-employment tax</div>
          <div
            key={seTax}
            className="result-value inline-block text-4xl font-semibold tracking-tight tabular-nums px-1 -mx-1"
          >
            {money(seTax)}
          </div>
          <div className="text-sm text-muted-foreground tabular-nums mt-1">
            {effective.toFixed(2)}% of profit · {money(seTax / 2)} deductible
            half
          </div>
        </div>
        <button
          type="button"
          onClick={copySchedule}
          className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted/60 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {copied ? (
            <Check className="copied-check h-4 w-4" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
          <span aria-live="polite" className={copied ? "copied-label" : undefined}>
            {copied ? "Schedule copied" : "Copy schedule"}
          </span>
        </button>
      </div>

      <ol className="mt-6 grid grid-cols-2 sm:grid-cols-4 border border-border rounded-lg overflow-hidden divide-x divide-border">
        {QUARTER_DATES.map((q, i) => (
          <li
            key={q.label}
            className={`quarter-cell px-3 py-3 ${i === nextIdx ? "bg-primary/5" : ""} ${
              i >= 2 ? "border-t border-border sm:border-t-0" : ""
            }`}
          >
            <div className="text-xs text-muted-foreground">
              {q.label} · {q.date}
              {i === nextIdx ? (
                <span className="text-primary font-medium"> · next</span>
              ) : null}
            </div>
            <div className="font-medium tabular-nums mt-1">{money(quarters[i])}</div>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-muted-foreground">
        Quarterly split of self-employment tax only. Federal income tax is
        additional; estimates only, not tax advice.
      </p>
    </div>
  );
}
