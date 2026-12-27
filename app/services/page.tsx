import "../../styles/light/services.css";
import "../../styles/dark/services.css";

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { CtaBand } from "@/components/CtaBand";
import { FaqSection } from "@/components/FaqSection";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { ServiceAccordion } from "@/components/ServiceAccordion";
import { getContent, servicePriceMap } from "@/lib/content";
import { serviceFaqs } from "@/lib/faqs";
import { ogImage } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Websites, web apps, e-commerce, mobile apps, AI automation, and care plans. One senior team for strategy, design, and engineering — fixed quotes, weekly demos, no hand-offs to juniors.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services — Rivet Studio",
    description:
      "Websites, web apps, e-commerce, mobile apps, AI automation, and care plans — scoped, designed, and built by one senior team.",
    url: "/services",
    images: [ogImage],
  },
};

const included = [
  {
    title: "Accessibility to WCAG 2.2 AA",
    text: "Keyboard paths, focus states, contrast, and screen-reader checks happen during build — not in a panic the week before launch.",
  },
  {
    title: "A performance budget",
    text: "We agree on load-time targets up front and test on real mid-range phones, not just a fast laptop on office Wi-Fi.",
  },
  {
    title: "Analytics you'll actually read",
    text: "Events tied to the actions that matter — inquiries, sign-ups, checkouts — in a dashboard your team understands.",
  },
  {
    title: "30 days of launch cover",
    text: "Every build includes a month of fixes, tweaks, and monitoring after go-live, plus a walkthrough recording for your team.",
  },
];

const engagementDetails: Record<string, string> = {
  Sprint: "One outcome, two weeks, a fixed fee. Good for validating a direction, fixing a leaky funnel, or proving how we work together before a larger build.",
  Project: "The whole build: blueprint, design, engineering, QA, and launch. One team, one fixed quote, and a shared date we plan backwards from.",
  Partner: "An embedded designer and engineer for ongoing releases, experiments, and care. We agree on a monthly roadmap and ship every week.",
};

export default async function ServicesPage() {
  const content = await getContent();

  return (
    <>
      <PageIntro
        eyebrow="Services"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        meta="Services / 06 disciplines"
        title={
          <>
            Six services.
            <br />
            One senior team.
          </>
        }
        lead="From a five-page site to a platform 11,000 people use each month, we plug in where you need us most — strategy, design, build, or all three."
      >
        <Link href="/contact" className="btn btn-primary">
          Start a project
          <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
        </Link>
      </PageIntro>

      <section className="section section--paper services-list-section" aria-labelledby="services-list-title">
        <div className="container">
          <div className="services-list__bar">
            <h2 id="services-list-title" className="services-list__title">
              Pick the row that sounds like your problem.
            </h2>
            <p className="mono muted">Select a service to expand</p>
          </div>

          <ServiceAccordion defaultOpen={["websites"]} prices={servicePriceMap(content)} />

          <div className="services-included">
            <div className="services-included__intro">
              <p className="eyebrow">In every build</p>
              <h2 className="display-3">The baseline is not an upsell.</h2>
              <p>
                Speed, accessibility, analytics, and a clean handover are part of the job — not line items we
                hold back for the final invoice.
              </p>
            </div>
            <ul className="services-included__grid">
              {included.map((item, index) => (
                <li key={item.title}>
                  <span className="services-included__num" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--white" aria-labelledby="engagement-title">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow section-head__eyebrow">Engagement shapes</p>
                <h2 id="engagement-title" className="display-2 section-head__title">
                  Three ways to put us to work.
                </h2>
              </div>
              <div className="section-head__aside">
                <p>
                  Not sure which fits? Start with a 30-minute scope call. We&apos;ll tell you the smallest
                  engagement that can actually solve the problem — even when that means less work for us.
                </p>
                <p>
                  <Link href="/pricing" className="text-link">
                    See what each one costs
                    <ArrowRight size={15} aria-hidden="true" strokeWidth={2} />
                  </Link>
                </p>
              </div>
            </div>
          </Reveal>

          <div className="engagement-grid">
            {[
              { name: "Sprint", length: "2 weeks", bestFor: "One focused outcome" },
              { name: "Project", length: "4–12 weeks", bestFor: "A complete build" },
              { name: "Partner", length: "Monthly", bestFor: "Ongoing design + engineering" },
            ].map((model, index) => (
              <Reveal key={model.name} delay={index * 60} className="engagement">
                <div className="engagement__top">
                  <span className="engagement__code" aria-hidden="true">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="engagement__length">{model.length}</span>
                </div>
                <h3 className="engagement__name">{model.name}</h3>
                <p className="engagement__best">{model.bestFor}</p>
                <p className="engagement__text">{engagementDetails[model.name]}</p>
                <ul className="engagement__list">
                  <li>
                    <Check size={15} aria-hidden="true" strokeWidth={2.2} />
                    Senior people only, start to finish
                  </li>
                  <li>
                    <Check size={15} aria-hidden="true" strokeWidth={2.2} />
                    Weekly demo in a real browser
                  </li>
                  <li>
                    <Check size={15} aria-hidden="true" strokeWidth={2.2} />
                    Fixed quote before work starts
                  </li>
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="services-help">
            <p>
              Need something that doesn&apos;t fit a box — a technical audit, a fractional product lead, a
              rescue mission? We&apos;ve done those too.
            </p>
            <a href={`mailto:${siteConfig.email}`} className="text-link">
              Email {siteConfig.email}
              <ArrowUpRight size={15} aria-hidden="true" strokeWidth={2} />
            </a>
          </div>
        </div>
      </section>

      <FaqSection
        eyebrow="Good to know"
        title="Questions we hear before the first call."
        description="A few practical answers about working with us. If yours isn't here, put it in the brief — we'll answer it directly."
        faqs={serviceFaqs}
      />

      <CtaBand
        eyebrow="Have a scope in mind?"
        title={
          <>
            Tell us what needs to work
            <span className="dot-mark" aria-hidden="true" />
          </>
        }
        description="Send over the rough version — a paragraph is plenty. We'll come back with a straight read on scope, timeline, budget, and whether we're the right fit."
        primaryLabel="Start a project"
        primaryHref="/contact"
        secondaryLabel="See our work"
        secondaryHref="/work"
      />
    </>
  );
}
