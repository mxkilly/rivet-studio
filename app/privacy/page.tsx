import "../../styles/light/legal.css";
import "../../styles/dark/legal.css";

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { PageIntro } from "@/components/PageIntro";
import { ogImage } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy note",
  description:
    "How Rivet Studio handles the information you share through this site: what we collect, why, where it goes, and how to ask us to delete it.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Privacy note — Rivet Studio",
    description: "What we collect, why we collect it, and how to have it removed. Written in plain English.",
    url: "/privacy",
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
          We collect only what you choose to send us, use it to reply to your project inquiry, and never sell it.
          This site sets no advertising cookies and runs no third-party analytics or tracking pixels.
        </p>
        <p>
          <strong>One honest caveat:</strong> in this site&apos;s default demo configuration, a submitted brief is
          saved to a local file on the server and is <strong>not delivered to an inbox</strong>. The confirmation
          screen tells you when that is the case. Configure a delivery provider (see section 4) to turn real
          delivery on.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>When you submit the project brief, we receive the fields you fill in:</p>
        <ul>
          <li>
            <strong>Contact details</strong> — your name, work email, optional company name, and optional current
            website address.
          </li>
          <li>
            <strong>Project context</strong> — the service, budget range, and start window you select, plus the
            project details you write.
          </li>
          <li>
            <strong>Technical basics</strong> — the request time and an abbreviated network address used to rate-limit
            abuse. Our hosting provider may keep standard server logs.
          </li>
        </ul>
        <p>
          Please don&apos;t include passwords, API keys, patient records, or other sensitive data in the brief. We
          don&apos;t ask for it there, and we don&apos;t need it to scope a project.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    body: (
      <>
        <ul>
          <li>To read your brief and reply within one business day.</li>
          <li>To prepare a scope, ballpark range, call, or proposal if the project looks like a fit.</li>
          <li>To protect the form from spam and abuse — that&apos;s what the hidden honeypot field and rate limit are for.</li>
          <li>To keep a record of our conversation and any agreement we reach.</li>
          <li>To meet legal, tax, or accounting obligations if we work together.</li>
        </ul>
        <p>
          We don&apos;t use your details for a newsletter, we don&apos;t add you to a drip sequence, and we don&apos;t
          sell or rent your information to anyone.
        </p>
      </>
    ),
  },
  {
    id: "where-it-goes",
    title: "Where your brief goes",
    body: (
      <>
        <p>
          <strong>Demo mode (default).</strong> If no delivery provider is configured, accepted briefs are appended to{" "}
          <code>.data/inquiries.json</code> on the server running this site. Nothing leaves that server, and the
          success screen says so plainly.
        </p>
        <p>
          <strong>Email or webhook delivery.</strong> When the site operator sets <code>RESEND_API_KEY</code> and{" "}
          <code>CONTACT_TO_EMAIL</code>, briefs are sent through Resend, an email delivery provider. When{" "}
          <code>CONTACT_WEBHOOK_URL</code> is set, briefs are posted as JSON to that endpoint (for example, a CRM
          automation). In both cases the local inquiry log is still written.
        </p>
        <p>
          <strong>Service providers.</strong> We rely on a hosting provider, email infrastructure, and (if we work
          together) tools such as a shared drive and project tracker. We pick providers with reasonable security
          practices and give them only the access they need.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <>
        <p>
          Inquiries that don&apos;t become projects are kept for up to 24 months so we can pick up a conversation where
          it left off, then deleted. If we work together, project and billing records are kept as long as required
          for tax, accounting, and contract purposes.
        </p>
        <p>
          Ask us to delete your inquiry sooner and we will, unless we&apos;re legally required to keep it. Local demo
          logs can also be cleared at any time by the site operator deleting <code>.data/inquiries.json</code>.
        </p>
      </>
    ),
  },
  {
    id: "your-choices",
    title: "Your choices and rights",
    body: (
      <>
        <p>
          You can ask us to confirm what we hold about you, correct it, or delete it. Email{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with the subject line &ldquo;Privacy
          request&rdquo; and we&apos;ll respond within 30 days. We may ask a question or two to verify it&apos;s you
          before changing anything.
        </p>
        <p>
          Depending on where you live — for example California, the EEA, or the UK — you may have additional rights,
          including access, portability, correction, deletion, and the right to object to certain processing. We
          don&apos;t sell personal information and don&apos;t share it for cross-context behavioral advertising, so
          there is nothing to opt out of on that front.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <>
        <p>
          This site is served over HTTPS, form submissions are validated on the server, and access to inquiry logs
          and inboxes is limited to the people who need it. We use password managers, multi-factor authentication
          where available, and least-privilege access.
        </p>
        <p>
          No method of transmission or storage is perfectly secure. If you&apos;d rather not use the form, email us
          directly at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes and contact",
    body: (
      <>
        <p>
          If this note changes in a meaningful way, we&apos;ll update the date below and, where appropriate, mention
          it on the contact page. Questions about privacy can go to{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> — a person reads that inbox.
        </p>
        <p>
          Rivet Studio · {siteConfig.location} · This note applies to {siteConfig.url.replace(/^https?:\/\//, "")} and
          any subdomain we run for this studio.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Legal"
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy" }]}
        meta="Privacy note / plain English · rev. 2026.1"
        title={
          <>
            Privacy,
            <br />
            without the fog.
          </>
        }
        lead="What we collect when you use this site, why we collect it, where it goes, and how to have it removed. No dark patterns, no data broker footnotes."
      />

      <section className="section section--white legal-page" aria-label="Privacy note">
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
              This privacy note is launch-ready sample content for the Rivet Studio concept site. Have a qualified
              lawyer review it against your entity, providers, and jurisdictions before relying on it.
            </div>

            <p className="legal-body__updated">Last updated · December 2026 · Applies to this website and project inquiries</p>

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
              <p>Questions about this note? A person replies {siteConfig.responseTime}.</p>
              <div className="legal-foot__links">
                <Link href="/contact" className="text-link">
                  Contact us
                  <ArrowUpRight size={15} aria-hidden="true" strokeWidth={2} />
                </Link>
                <Link href="/terms" className="text-link">
                  Read the terms
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
