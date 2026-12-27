import "../../styles/light/legal.css";
import "../../styles/dark/legal.css";

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { PageIntro } from "@/components/PageIntro";
import { ogImage } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description:
    "The ground rules for using the Rivet Studio website: what this site is, how estimates and pricing work, acceptable use, and the limits of liability.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Terms of use — Rivet Studio",
    description: "The ground rules for using this site, in plain English. Project work is governed by a signed proposal and agreement.",
    url: "/terms",
    images: [ogImage],
  },
};

const sections = [
  {
    id: "short-version",
    title: "The short version",
    body: (
      <>
        <p>
          This website is a showcase for Rivet Studio. By using it, you agree to these terms. If you hire us, the
          signed proposal and master agreement for that project govern the work — these terms only cover your use of
          the site.
        </p>
        <p>
          The numbers, timelines, case studies, names, and quotes on this site are sample launch content for this
          studio concept unless a signed proposal says otherwise.
        </p>
      </>
    ),
  },
  {
    id: "what-this-site-is",
    title: "What this site is — and isn’t",
    body: (
      <>
        <ul>
          <li>
            <strong>An introduction.</strong> We describe our services, process, and pricing approach so you can
            decide whether to talk to us. Nothing here is a binding offer.
          </li>
          <li>
            <strong>Estimates are ballparks.</strong> The Build Sheet output, pricing pages, and typical ranges are
            estimates based on similar projects. Your fixed quote comes only in a written proposal after we understand
            the scope.
          </li>
          <li>
            <strong>Not professional advice.</strong> Nothing on the site is legal, financial, medical, or security
            advice. Talk to the right professional for your situation.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "engagements",
    title: "Engagements, pricing, and payment",
    body: (
      <>
        <p>
          Project work begins only when both sides sign a written proposal or statement of work. That document
          defines scope, deliverables, dates, the fixed fee, payment schedule, and ownership.
        </p>
        <p>
          As a summary of how we usually work: projects are billed 50% to reserve dates, 25% at blueprint approval,
          and 25% before launch; Sprints are paid up front; Partner plans are billed monthly in advance. Fees are in
          USD and exclude applicable taxes and third-party costs such as hosting, domains, and licences.
        </p>
        <p>
          Scope changes are priced in writing before work starts. If the parties can&apos;t agree on a change, either
          side may proceed under the original scope or end the engagement under the terms of the signed agreement.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>You may browse this site, use the Build Sheet estimator, and send us a project brief. You agree not to:</p>
        <ul>
          <li>Use the site in a way that breaks the law or infringes someone else&apos;s rights.</li>
          <li>Submit false, misleading, or abusive content through the contact form, or spam it with automated requests.</li>
          <li>Attempt to probe, scan, overload, or bypass the security or rate limits of the site or its hosting.</li>
          <li>Scrape or bulk-copy the site&apos;s copy, design, or code without written permission.</li>
          <li>Impersonate Rivet Studio or another person when contacting us.</li>
        </ul>
      </>
    ),
  },
  {
    id: "ownership",
    title: "Content and intellectual property",
    body: (
      <>
        <p>
          The site&apos;s design, copy, layout, illustrations, code, name, and wordmark are owned by Rivet Studio or
          used with permission, and are protected by applicable intellectual-property laws. Client names, logos,
          quotes, and metrics shown here are illustrative sample launch content for this concept.
        </p>
        <p>
          You get no licence to copy, modify, or redistribute the site&apos;s content beyond normal browsing and
          sharing links. In a client engagement, ownership of project deliverables is set out in the signed
          agreement — typically yours once fees are paid.
        </p>
      </>
    ),
  },
  {
    id: "third-parties",
    title: "Third-party links and tools",
    body: (
      <>
        <p>
          The site may link to third-party sites or mention tools such as Next.js, Shopify, Resend, or Vercel. Those
          services have their own terms and privacy practices, and we don&apos;t control them. A mention isn&apos;t an
          endorsement or a guarantee of how they&apos;ll perform on your project.
        </p>
      </>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimers",
    body: (
      <>
        <p>
          This site is provided &ldquo;as is&rdquo; and &ldquo;as available.&rdquo; To the fullest extent permitted by
          law, we disclaim all warranties, express or implied, including merchantability, fitness for a particular
          purpose, and non-infringement. We don&apos;t promise that the site will be uninterrupted, error-free, or
          free of harmful components, or that any result described in sample case studies will be repeated.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <>
        <p>
          To the fullest extent permitted by law, Rivet Studio and its team won&apos;t be liable for indirect,
          incidental, special, consequential, or punitive damages, or for lost profits, revenue, data, or goodwill,
          arising from your use of this site.
        </p>
        <p>
          Our total liability for any claim relating to the site will not exceed one hundred U.S. dollars (US$100).
          Nothing in these terms limits liability that cannot be limited by law. Liability under a signed client
          agreement is governed by that agreement.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law and changes",
    body: (
      <>
        <p>
          These terms are governed by the laws of the State of Texas, without regard to its conflict-of-law rules.
          If we have a dispute, let&apos;s talk first: email{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> and give us 30 days to work it out. If we
          can&apos;t, state or federal courts located in Travis County, Texas will have exclusive jurisdiction.
        </p>
        <p>
          We may update these terms as the site changes. The date below shows the current version; continuing to use
          the site after an update means you accept the revised terms.
        </p>
        <p>
          Questions? Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or{" "}
          <Link href="/contact">send a brief</Link>.
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Legal"
        crumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
        meta="Terms of use / plain English · rev. 2026.1"
        title={
          <>
            Ground rules,
            <br />
            briefly.
          </>
        }
        lead="The terms that apply when you browse this site or use its tools. Short sentences, few definitions, and no 40-page exhibit list."
      />

      <section className="section section--white legal-page" aria-label="Terms of use">
        <div className="container legal-layout">
          <nav className="legal-toc" aria-label="On this page">
            <p className="legal-toc__label">On this page</p>
            <ol>
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <span>{section.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="legal-body">
            <div className="legal-body__note">
              <strong>Sample document</strong>
              These terms are launch-ready sample content for the Rivet Studio concept site. Have a qualified lawyer
              adapt them to your entity, contracts, and jurisdiction before relying on them.
            </div>

            <p className="legal-body__updated">Last updated · December 2026 · Covers use of this website only</p>

            {sections.map((section, index) => (
              <section key={section.id} id={section.id} className="legal-section" aria-labelledby={`${section.id}-title`}>
                <span className="legal-section__num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 id={`${section.id}-title`}>{section.title}</h2>
                {section.body}
              </section>
            ))}

            <div className="legal-foot">
              <p>Using the site means you&apos;re okay with these terms.</p>
              <div className="legal-foot__links">
                <Link href="/contact" className="text-link">
                  Contact us
                  <ArrowUpRight size={15} aria-hidden="true" strokeWidth={2} />
                </Link>
                <Link href="/privacy" className="text-link">
                  Read the privacy note
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
