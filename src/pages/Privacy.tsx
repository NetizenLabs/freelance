import React from "react";
import { Layout } from "@/components/Layout";
import { useSeo } from "@/lib/seo";
import { Link } from "wouter";

export default function Privacy() {
  useSeo({
    title: "Privacy Policy | Tax For Freelancers",
    description:
      "Privacy Policy for Tax For Freelancers: calculators run in your browser, no account is required, and what analytics does and does not collect.",
    path: "/privacy",
  });

  return (
    <Layout title="Privacy Policy" description="Last updated: December 27, 2026">
      <h2>Calculator inputs stay in your browser</h2>
      <p>
        The calculators on Tax For Freelancers are client-side: the numbers
        you enter — income, expenses, fee percentages, filing status and
        similar inputs — are processed entirely in your browser. They are
        not sent to our servers, not stored by us, and not attached to any
        account, because the site has no accounts or sign-up. Closing or
        reloading the page discards what you typed unless your own browser
        restores it.
      </p>

      <h2>Analytics</h2>
      <p>
        The site is set up to use Google Analytics to understand, in
        aggregate, which pages are visited and which devices and browsers
        visitors use. Analytics only loads when a measurement ID is
        configured for the site; when it runs, it records page views (page
        path, page title and URL) and standard technical information that
        Google Analytics collects, and Google may set cookies for that
        purpose. Calculator inputs are never sent to analytics. You can
        block or clear these cookies in your browser settings, or use
        Google&apos;s analytics opt-out tools, without affecting the
        calculators.
      </p>

      <h2>Cookies</h2>
      <p>
        Apart from any analytics cookies described above, the site does not
        set cookies to track you across other websites.
      </p>

      <h2>External links</h2>
      <p>
        Pages link to external sites — IRS documents, platform terms, and
        other Netizen Labs sites among them. Those sites have their own
        privacy policies, and this policy does not cover what they collect
        when you visit them.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If what the site collects changes — for example if advertising,
        accounts or a newsletter are ever added — this Privacy Policy will
        be updated to describe it before or when that change goes live, and
        the date at the top of this page will change. The date only changes
        on a substantive edit.
      </p>

      <h2>Your rights and contact</h2>
      <p>
        Because we do not collect your calculator inputs or require
        accounts, there is no personal profile held by us to access, correct
        or delete. To clear analytics cookies, use your browser&apos;s
        privacy settings. For questions about this Privacy Policy, reach
        out via the <Link href="/contact">Contact page</Link>. See also the{" "}
        <Link href="/terms">Terms of Service</Link>.
      </p>
    </Layout>
  );
}
