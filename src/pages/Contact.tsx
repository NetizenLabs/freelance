import React from "react";
import { Layout } from "@/components/Layout";
import { useSeo } from "@/lib/seo";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";

export default function Contact() {
  useSeo({
    title: "Contact | Tax For Freelancers",
    description:
      "Report a wrong figure, a bug or a suggestion for Tax For Freelancers, and what to include so a correction can be checked against IRS sources.",
    path: "/contact",
  });

  return (
    <Layout
      title="Contact"
      description="Corrections, bug reports and suggestions — and what to include so a reported figure can be checked quickly."
    >
      <p>
        If you found a wrong figure, a calculator bug, or have a suggestion
        for improving a tool or guide, please get in touch. Correction
        reports are especially welcome: every figure on this site is meant
        to trace back to an IRS primary source, and a report that shows one
        does not is exactly what keeps the site accurate.
      </p>

      <h2>Where to reach us</h2>
      <p>
        Tax For Freelancers is run by Abu Sufyan as part of Netizen Labs,
        based in Lahore, Pakistan. There is no separate support inbox for
        this site; reach out through either of these:
      </p>
      <ul className="not-prose divide-y divide-border border-y border-border">
        <li>
          <a
            href="https://abusufyan.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="ledger-row group flex items-center justify-between gap-6 py-4 px-2 -mx-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <span>
              <span className="block font-medium">Abu Sufyan</span>
              <span className="block text-sm text-muted-foreground mt-0.5">
                abusufyan.xyz — the author&apos;s own site
              </span>
            </span>
            <ArrowUpRight className="ledger-arrow h-4 w-4 shrink-0 text-muted-foreground" />
          </a>
        </li>
        <li>
          <a
            href="https://netizenlabs.online"
            target="_blank"
            rel="noopener noreferrer"
            className="ledger-row group flex items-center justify-between gap-6 py-4 px-2 -mx-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <span>
              <span className="block font-medium">Netizen Labs</span>
              <span className="block text-sm text-muted-foreground mt-0.5">
                netizenlabs.online — the studio behind this site
              </span>
            </span>
            <ArrowUpRight className="ledger-arrow h-4 w-4 shrink-0 text-muted-foreground" />
          </a>
        </li>
      </ul>
      <p>
        This is a small, independently run site, so there is no guaranteed
        response time. Messages with enough detail to act on (below) get
        checked first.
      </p>

      <h2>Reporting a wrong figure</h2>
      <p>
        To get a correction checked and fixed fast, include as much of this
        as you can:
      </p>
      <ul>
        <li>
          <strong>The page:</strong> the exact URL, and the heading or
          calculator where the figure appears.
        </li>
        <li>
          <strong>What you entered:</strong> every input value and option
          (filing status, fee percentage, expenses) that produced the
          result.
        </li>
        <li>
          <strong>What it showed vs. what you expected:</strong> both
          numbers, and how you worked out the expected one.
        </li>
        <li>
          <strong>Your source:</strong> a link to the IRS form, publication
          or revenue procedure (or the platform&apos;s own terms) that
          supports the expected figure, if you have one.
        </li>
        <li>
          <strong>When you saw it:</strong> the date, in case the page has
          already been updated since.
        </li>
      </ul>
      <p>
        Please do not send tax documents, Social Security numbers, or other
        personal financial records — a correction report never needs them,
        and the calculators themselves run in your browser without sending
        your inputs anywhere. See the <Link href="/privacy">Privacy Policy</Link>{" "}
        and <Link href="/about">About page</Link> for how figures are
        sourced and checked.
      </p>
    </Layout>
  );
}
