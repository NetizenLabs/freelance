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
const Generic1099ToolLayout = lazy(() => import("@/components/tools/layouts/Generic1099ToolLayout"));
const UpworkToolLayout = lazy(() => import("@/components/tools/layouts/UpworkToolLayout"));
const FiverrToolLayout = lazy(() => import("@/components/tools/layouts/FiverrToolLayout"));
const RateCalculator = lazy(() => import("@/pages/tools/RateCalculator"));
const W2vs1099 = lazy(() => import("@/pages/tools/W2vs1099"));
const About = lazy(() => import("@/pages/About"));
const Terms = lazy(() => import("@/pages/Terms"));
const Contact = lazy(() => import("@/pages/Contact"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const NotFound = lazy(() => import("@/pages/not-found"));
const Toaster = lazy(() =>
  import("@/components/ui/toaster").then((m) => ({ default: m.Toaster }))
);

function RouteFallback() {
  return (
    <main className="flex-1 container mx-auto px-4 py-14 max-w-5xl w-full min-h-[60vh]" aria-busy="true">
      <p className="text-muted-foreground">Loading…</p>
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
                      <Link href={tool.href} className={FOOTER_LINK_CLASS}>{tool.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="min-w-0 space-y-3">
                <h4 className="font-semibold text-foreground">Pages</h4>
                <ul className="space-y-2">
                  <li><Link href="/about" className={FOOTER_LINK_CLASS}>About</Link></li>
                  <li><Link href="/blog" className={FOOTER_LINK_CLASS}>Blog</Link></li>
                  <li><Link href="/contact" className={FOOTER_LINK_CLASS}>Contact</Link></li>
                </ul>
              </div>
              <div className="min-w-0 space-y-3">
                <h4 className="font-semibold text-foreground">Legal</h4>
                <ul className="space-y-2">
                  <li><Link href="/privacy" className={FOOTER_LINK_CLASS}>Privacy Policy</Link></li>
                  <li><Link href="/terms" className={FOOTER_LINK_CLASS}>Terms of Service</Link></li>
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
