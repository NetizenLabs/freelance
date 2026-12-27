import React, { Suspense, lazy } from "react";
import { Calculator, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Router, Switch, Route, Link, useLocation } from "wouter";
import { useEffect, useState } from "react";
import { useAnalytics } from "@/lib/analytics";

function useScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    const prefersReduced = typeof window !== "undefined"
      && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, left: 0, behavior: prefersReduced ? "auto" : "smooth" });
  }, [location]);
}

// Homepage stays in the initial bundle; every other route (tools,
// blog data, statics) is code-split so first load ships far less JS.
import LandingPage from "@/pages/LandingPage";

// Route loaders shared by React.lazy and prefetching, so a chunk fetched
// on nav hover/focus or idle is the same chunk the route renders from.
const ROUTE_LOADERS: Record<string, () => Promise<{ default: React.ComponentType }>> = {
  "/tools/1099-tax-calculator": () => import("@/components/tools/layouts/Generic1099ToolLayout"),
  "/tools/upwork-fee-and-tax-calculator": () => import("@/components/tools/layouts/UpworkToolLayout"),
  "/tools/fiverr-fee-and-tax-calculator": () => import("@/components/tools/layouts/FiverrToolLayout"),
  "/tools/freelance-hourly-rate-calculator": () => import("@/pages/tools/RateCalculator"),
  "/tools/w2-vs-1099-calculator": () => import("@/pages/tools/W2vs1099"),
  "/about": () => import("@/pages/About"),
  "/terms": () => import("@/pages/Terms"),
  "/contact": () => import("@/pages/Contact"),
  "/privacy": () => import("@/pages/Privacy"),
  "/blog": () => import("@/pages/Blog"),
  "/blog-post": () => import("@/pages/BlogPost"),
};

const Generic1099ToolLayout = lazy(ROUTE_LOADERS["/tools/1099-tax-calculator"]);
const UpworkToolLayout = lazy(ROUTE_LOADERS["/tools/upwork-fee-and-tax-calculator"]);
const FiverrToolLayout = lazy(ROUTE_LOADERS["/tools/fiverr-fee-and-tax-calculator"]);
const RateCalculator = lazy(ROUTE_LOADERS["/tools/freelance-hourly-rate-calculator"]);
const W2vs1099 = lazy(ROUTE_LOADERS["/tools/w2-vs-1099-calculator"]);
const About = lazy(ROUTE_LOADERS["/about"]);
const Terms = lazy(ROUTE_LOADERS["/terms"]);
const Contact = lazy(ROUTE_LOADERS["/contact"]);
const Privacy = lazy(ROUTE_LOADERS["/privacy"]);
const Blog = lazy(ROUTE_LOADERS["/blog"]);
const BlogPost = lazy(ROUTE_LOADERS["/blog-post"]);
const NotFound = lazy(() => import("@/pages/not-found"));
const Toaster = lazy(() =>
  import("@/components/ui/toaster").then((m) => ({ default: m.Toaster }))
);

const prefetched = new Set<string>();
function prefetchRoute(href: string) {
  const key = href.startsWith("/blog/") ? "/blog-post" : href;
  const loader = ROUTE_LOADERS[key];
  if (!loader || prefetched.has(key)) return;
  prefetched.add(key);
  loader().catch(() => prefetched.delete(key));
}

// After first paint, warm the remaining route chunks during idle time so
// inner navigation is instant. Skipped on data-saver / slow connections;
// does not add to the initial bundle.
function useIdlePrefetch() {
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "")) return;
    const idle = window.requestIdleCallback?.bind(window)
      ?? ((cb: () => void) => window.setTimeout(cb, 1500));
    const handle = idle(() => {
      Object.keys(ROUTE_LOADERS).forEach((href, i) => {
        window.setTimeout(() => prefetchRoute(href), i * 150);
      });
    });
    return () => window.cancelIdleCallback?.(handle as number);
  }, []);
}

function Skel({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`rounded bg-muted motion-safe:animate-pulse ${className}`} />;
}

// Ledger skeleton shaped like the page it stands in for, tall enough that
// the footer stays below the fold until real content swaps in — no
// centered "Loading…" with the footer jumping down the page.
function RouteFallback() {
  const [location] = useLocation();
  const isTool = location.startsWith("/tools/");
  const isBlogIndex = location === "/blog";
  const isBlogPost = location.startsWith("/blog/");

  return (
    <main
      className="flex-1 container mx-auto px-4 py-10 sm:py-14 max-w-5xl w-full min-h-[calc(100dvh-4rem)]"
      aria-busy="true"
      aria-label="Loading page"
      role="status"
    >
      <span className="sr-only">Loading page…</span>
      {/* Breadcrumb + eyebrow + title + intro, matching inner pages */}
      <Skel className="h-4 w-40 mb-8" />
      <Skel className="h-3 w-28 mb-4" />
      <Skel className="h-10 w-3/4 max-w-xl mb-3" />
      <Skel className="h-10 w-1/2 max-w-md mb-6" />
      <Skel className="h-4 w-full max-w-2xl mb-2" />
      <Skel className="h-4 w-5/6 max-w-xl mb-10" />

      {isTool && (
        <>
          {/* Calculator panel: inputs left, ledger results right */}
          <div className="rounded-xl border border-border bg-card p-5 sm:p-7 mb-12">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="space-y-2">
                    <Skel className="h-3 w-32" />
                    <Skel className="h-11 w-full" />
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="flex items-center justify-between gap-6 border-b border-border pb-3">
                    <Skel className="h-4 w-36" />
                    <Skel className="h-4 w-20" />
                  </div>
                ))}
                <Skel className="h-12 w-full" />
              </div>
            </div>
          </div>
          {/* Method / worked example / FAQ rows below the panel */}
          <Skel className="h-6 w-56 mb-5" />
          <div className="grid gap-8 sm:grid-cols-3 mb-12">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skel className="h-4 w-24" />
                <Skel className="h-4 w-full" />
                <Skel className="h-4 w-5/6" />
                <Skel className="h-4 w-4/6" />
              </div>
            ))}
          </div>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="border-t border-border py-5">
              <Skel className="h-5 w-2/3 max-w-lg" />
            </div>
          ))}
        </>
      )}

      {isBlogIndex && (
        <div>
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="border-t border-border py-6 space-y-2">
              <Skel className="h-3 w-24" />
              <Skel className="h-6 w-3/4 max-w-xl" />
              <Skel className="h-4 w-full max-w-2xl" />
              <Skel className="h-3 w-36" />
            </div>
          ))}
        </div>
      )}

      {isBlogPost && (
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_220px]">
          <div className="space-y-3 max-w-2xl">
            <Skel className="h-4 w-64 mb-8" />
            {Array.from({ length: 4 }).map((_, s) => (
              <div key={s} className="space-y-3 pb-8">
                <Skel className="h-7 w-2/3 max-w-md mb-4" />
                <Skel className="h-4 w-full" />
                <Skel className="h-4 w-full" />
                <Skel className="h-4 w-11/12" />
                <Skel className="h-4 w-4/5" />
              </div>
            ))}
          </div>
          <div className="hidden lg:block space-y-3">
            <Skel className="h-3 w-24 mb-4" />
            {Array.from({ length: 6 }).map((_, i) => (
              <Skel key={i} className="h-4 w-40" />
            ))}
          </div>
        </div>
      )}

      {!isTool && !isBlogIndex && !isBlogPost && (
        <div className="space-y-3 max-w-2xl">
          {Array.from({ length: 14 }).map((_, i) => (
            <Skel key={i} className={`h-4 ${i % 4 === 3 ? "w-3/5" : "w-full"}`} />
          ))}
        </div>
      )}
    </main>
  );
}

const TOOL_LINKS = [
  { href: "/tools/1099-tax-calculator", label: "1099 calculator", short: "1099" },
  { href: "/tools/w2-vs-1099-calculator", label: "W-2 vs 1099 calculator", short: "W-2 vs 1099" },
  { href: "/tools/freelance-hourly-rate-calculator", label: "Freelance hourly rate calculator", short: "Hourly rate" },
  { href: "/tools/upwork-fee-and-tax-calculator", label: "Upwork fee and tax calculator", short: "Upwork" },
  { href: "/tools/fiverr-fee-and-tax-calculator", label: "Fiverr fee and tax calculator", short: "Fiverr" },
];

const NAV_LINKS = [
  ...TOOL_LINKS.map((t) => ({ href: t.href, label: t.short })),
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

const NAV_LINK_CLASS =
  "ledger-link hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm";
const FOOTER_LINK_CLASS =
  "ledger-link text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm";

// Setup wouter base to handle nested deploy paths if needed
const base = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

function MainLayout() {
  useAnalytics();
  useScrollToTop();
  useIdlePrefetch();
  const [location] = useLocation();
  const isNavActive = (href: string) =>
    location === href || (href === "/blog" && location.startsWith("/blog/"));
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col font-sans transition-colors duration-200">
      <header
        data-scrolled={scrolled}
        className="site-header border-b border-border bg-background sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4 max-w-5xl">
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md shrink-0"
          >
            <div className="bg-primary/10 p-2 rounded-lg text-primary">
              <Calculator className="h-5 w-5" />
            </div>
            <span className="font-semibold tracking-tight text-lg">Tax For Freelancers</span>
          </Link>

          {/* Desktop navigation: all five tools, blog, about */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-5 text-sm font-medium text-muted-foreground">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={() => prefetchRoute(link.href)}
                onFocus={() => prefetchRoute(link.href)}
                aria-current={isNavActive(link.href) ? "page" : undefined}
                className={`${NAV_LINK_CLASS} ${isNavActive(link.href) ? "text-foreground font-semibold" : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 shrink-0">
            <ThemeToggle />
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:text-foreground hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <nav id="mobile-nav" aria-label="Mobile" className="mobile-nav lg:hidden border-t border-border bg-background">
            <ul className="container mx-auto px-4 max-w-5xl py-2 divide-y divide-border">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onMouseEnter={() => prefetchRoute(link.href)}
                    onFocus={() => prefetchRoute(link.href)}
                    aria-current={isNavActive(link.href) ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`ledger-row flex items-center justify-between py-3 px-2 -mx-2 rounded-md text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                      isNavActive(link.href) ? "text-foreground font-semibold" : "font-medium text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <Suspense fallback={<RouteFallback />}>
      <Switch>
        <Route path="/" component={LandingPage} />
        <Route path="/tools/1099-tax-calculator" component={Generic1099ToolLayout} />
        <Route path="/tools/upwork-fee-and-tax-calculator" component={UpworkToolLayout} />
        <Route path="/tools/fiverr-fee-and-tax-calculator" component={FiverrToolLayout} />
        <Route path="/tools/w2-vs-1099-calculator" component={W2vs1099} />
        <Route path="/tools/freelance-hourly-rate-calculator" component={RateCalculator} />
        <Route path="/about" component={About} />
        <Route path="/terms" component={Terms} />
        <Route path="/contact" component={Contact} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={BlogPost} />
        <Route component={NotFound} />
      </Switch>
      </Suspense>

      <footer className="border-t border-border bg-muted/20 py-12 mt-auto">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 mb-8 text-sm md:grid-cols-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1.15fr)_minmax(0,0.65fr)_minmax(0,0.85fr)_minmax(0,0.95fr)]">
            <div className="col-span-2 space-y-4 md:col-span-4 lg:col-span-1">
              <Link href="/" className="inline-flex items-center gap-2 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md">
                <div className="bg-primary/10 p-1.5 rounded-md text-primary">
                  <Calculator className="h-4 w-4" />
                </div>
                <span className="font-semibold tracking-tight">Tax For Freelancers</span>
              </Link>
              <p className="text-sm text-muted-foreground">
                Free calculators for US freelance tax: 1099 income, quarterly payments and take-home pay.
              </p>
              <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} Tax For Freelancers
              </p>
            </div>
            <div className="min-w-0 space-y-3">
                <h4 className="font-semibold text-foreground">Tools</h4>
                <ul className="space-y-2">
                  {TOOL_LINKS.map((tool) => (
                    <li key={tool.href}>
                      <Link href={tool.href} onMouseEnter={() => prefetchRoute(tool.href)} onFocus={() => prefetchRoute(tool.href)} className={FOOTER_LINK_CLASS}>{tool.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="min-w-0 space-y-3">
                <h4 className="font-semibold text-foreground">Pages</h4>
                <ul className="space-y-2">
                  <li><Link href="/about" onMouseEnter={() => prefetchRoute("/about")} onFocus={() => prefetchRoute("/about")} className={FOOTER_LINK_CLASS}>About</Link></li>
                  <li><Link href="/blog" onMouseEnter={() => prefetchRoute("/blog")} onFocus={() => prefetchRoute("/blog")} className={FOOTER_LINK_CLASS}>Blog</Link></li>
                  <li><Link href="/contact" onMouseEnter={() => prefetchRoute("/contact")} onFocus={() => prefetchRoute("/contact")} className={FOOTER_LINK_CLASS}>Contact</Link></li>
                </ul>
              </div>
              <div className="min-w-0 space-y-3">
                <h4 className="font-semibold text-foreground">Legal</h4>
                <ul className="space-y-2">
                  <li><Link href="/privacy" onMouseEnter={() => prefetchRoute("/privacy")} onFocus={() => prefetchRoute("/privacy")} className={FOOTER_LINK_CLASS}>Privacy Policy</Link></li>
                  <li><Link href="/terms" onMouseEnter={() => prefetchRoute("/terms")} onFocus={() => prefetchRoute("/terms")} className={FOOTER_LINK_CLASS}>Terms of Service</Link></li>
                </ul>
              </div>
              <div className="min-w-0 space-y-3">
                <h4 className="font-semibold text-foreground">Network</h4>
                <ul className="space-y-2">
                  <li><a href="https://wtkpro.site" target="_blank" rel="noopener noreferrer" className={FOOTER_LINK_CLASS}>WebToolkit Pro</a></li>
                  <li><a href="https://tradeconvert.pro" target="_blank" rel="noopener noreferrer" className={FOOTER_LINK_CLASS}>TradeConvert</a></li>
                  <li><a href="https://www.severancecalculator.xyz" target="_blank" rel="noopener noreferrer" className={FOOTER_LINK_CLASS}>Severance Pay</a></li>
                  <li><a href="https://abusufyan.xyz" target="_blank" rel="noopener noreferrer" className={FOOTER_LINK_CLASS}>Abu Sufyan</a></li>
                  <li><a href="https://netizenlabs.online" target="_blank" rel="noopener noreferrer" className={FOOTER_LINK_CLASS}>Netizen Labs</a></li>
                  <li><a href="https://getstudynova.online" target="_blank" rel="noopener noreferrer" className={FOOTER_LINK_CLASS}>StudyNova</a></li>
                  <li><a href="https://quranhub.xyz" target="_blank" rel="noopener noreferrer" className={FOOTER_LINK_CLASS}>QuranHub</a></li>
                  <li><a href="https://slabreachcalculator.site" target="_blank" rel="noopener noreferrer" className={FOOTER_LINK_CLASS}>SLA Breach Calc</a></li>
                </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border">
            <p className="text-xs text-muted-foreground max-w-3xl leading-relaxed mb-3">
              Design method adapted from{" "}
              <a href="https://github.com/heydamir/unslop" target="_blank" rel="noopener noreferrer" className="ledger-link underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm">
                unslop by Damir Sokolovsky
              </a>{" "}
              (CC BY 4.0).
            </p>
            <p className="text-xs text-muted-foreground max-w-3xl leading-relaxed">
              Disclaimer: Estimates and general information only, not tax advice. State and local taxes are excluded unless a page says otherwise. Confirm your situation with a qualified tax professional before filing or making payment decisions.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router base={base}>
      <MainLayout />
      <Suspense fallback={null}>
        <Toaster />
      </Suspense>
    </Router>
  );
}

export default App;
