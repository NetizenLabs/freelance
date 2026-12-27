// Shared contract for the refreshed blog posts (Batch 2A/2B/2C).
// Pure types only — no runtime code, no imports — so every module that
// imports this file stays safe to load from vite-plugin-prerender.ts
// in the Node build context.

export type Block =
  | { type: "h2" | "h3" | "p" | "callout"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
  | { type: "link"; href: string; label: string; text?: string };

export interface RefreshPost {
  title: string;
  description: string;
  updatedAt: string;
  readTime: number;
  category: string;
  lead: string;
  blocks: Block[];
  faqs: { q: string; a: string }[];
  related: string[];
  tool: { href: string; label: string };
  sources: { label: string; href: string }[];
}
