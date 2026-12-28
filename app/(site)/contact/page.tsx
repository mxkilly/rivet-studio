import "@/styles/light/contact.css";
import "@/styles/dark/contact.css";

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail } from "lucide-react";

import { ContactForm } from "@/components/ContactForm";
import { PageIntro } from "@/components/PageIntro";
import { contactServiceOptions } from "@/lib/build-sheets";
import { getContent } from "@/lib/content";
import { ogImage } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell Rivet Studio what you're building. Send a short brief and get a straight answer on scope, timing, and budget within one business day — no pitch deck, no pressure.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Start a project — Rivet Studio",
    description:
      "Tell us what you're building and where it's stuck. You'll hear back from Maya or Priya within one business day.",
    url: "/contact",
    images: [ogImage],
  },
};

type ContactPageProps = {
  searchParams: Promise<{ type?: string | string[] }>;
};

const nextSteps = [
  {
    title: "We read your brief properly",
    text: "Maya or Priya reads every word before replying — no lead-scoring bot, no auto-responder loop.",
  },
  {
    title: "A straight first reply",
    text: "Within one business day you get honest questions, a ballpark range, and a link to book a 30-minute scope call if it looks like a fit.",
  },
  {
    title: "Plan and fixed quote",
    text: "After the call, within two business days: phases, dates, a fixed price, and exactly what you get. Yours to keep either way.",
  },
];

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const content = await getContent();
  const rawType = Array.isArray(params.type) ? params.type[0] : params.type;
  const defaultService = contactServiceOptions.some((option) => option.value === rawType) ? (rawType as string) : "";

  return (
    <>
      <PageIntro
        eyebrow="Start a project"
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        meta="Project brief / 2 minutes · reply within 1 business day"
        title={
          <>
            Tell us what
            <br />
            you&apos;re building.
          </>
        }
        lead="A short brief is enough to start. You'll get a human reply from Maya or Priya within one business day — straight questions, a rough range, and the right next step."
      />

      <section className="section section--white contact-page" aria-label="Project brief and contact details">
        <div className="container contact-layout">
          <div className="contact-form-wrap">
            <ContactForm defaultService={defaultService} />
            <div className="contact-trust" aria-label="Why work with us">
              <div className="contact-trust__item">
                <span className="contact-trust__num">12+</span>
                <span className="contact-trust__label">Years building</span>
              </div>
              <div className="contact-trust__item">
                <span className="contact-trust__num">40+</span>
                <span className="contact-trust__label">Projects shipped</span>
              </div>
              <div className="contact-trust__item">
                <span className="contact-trust__num">1 day</span>
                <span className="contact-trust__label">Reply time</span>
              </div>
            </div>
          </div>

          <aside className="contact-aside" aria-label="Other ways to reach us">
            <div className="contact-direct on-dark theme-carbon">
              <p className="eyebrow">Prefer email?</p>
              <a href={`mailto:${siteConfig.email}`} className="contact-direct__email">
                {siteConfig.email}
              </a>
              <p>Send a rough brief, a deck, or a Loom. Whatever is easiest — we&apos;ll read it before we reply.</p>
            </div>

            <dl className="contact-facts">
              <div>
                <dt>Response time</dt>
                <dd>
                  <Clock size={14} aria-hidden="true" strokeWidth={2} />
                  {content.availability.responseTime.replace("within ", "Within ")}
                </dd>
              </div>
              <div>
                <dt>Who replies</dt>
                <dd>Maya or Priya, directly</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>
                  <span className="live-dot" aria-hidden="true" />
                  {content.availability.booking} · {content.availability.slots}
                </dd>
              </div>
              <div>
                <dt>Where we are</dt>
                <dd>{content.availability.location}</dd>
              </div>
            </dl>

            <div className="contact-next">
              <p className="eyebrow">What happens next</p>
              <ol>
                {nextSteps.map((step, index) => (
                  <li key={step.title}>
                    <span className="contact-next__num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <strong>{step.title}</strong>
                      <span>{step.text}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="contact-aside__card">
              <p className="contact-aside__note">
                No sales sequence, no discovery-call maze. If we&apos;re not the right fit, we&apos;ll say so in the
                first reply and point you somewhere better.
              </p>

              <div className="contact-aside__links">
                <Link href="/pricing" className="text-link">
                  See pricing first
                  <ArrowUpRight size={15} aria-hidden="true" strokeWidth={2} />
                </Link>
                <Link href="/work" className="text-link">
                  Read the case studies
                  <ArrowUpRight size={15} aria-hidden="true" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="contact-strip" aria-label="More ways to get oriented">
        <div className="container contact-strip__inner">
          <p>
            <Mail size={16} aria-hidden="true" strokeWidth={2} />
            <span>
              Not sure where to start? Try the{" "}
              <Link href="/#build-sheet">10-second Build Sheet estimator</Link> or browse{" "}
              <Link href="/services">what we do</Link>.
            </span>
          </p>
          <p className="contact-strip__meta mono">Typical reply: same day, {content.availability.location}</p>
        </div>
      </section>
    </>
  );
}
