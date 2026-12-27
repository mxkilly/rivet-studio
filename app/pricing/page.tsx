import "../../styles/light/pricing.css";
import "../../styles/dark/pricing.css";

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Minus } from "lucide-react";

import { CtaBand } from "@/components/CtaBand";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { getContent } from "@/lib/content";
import { ogImage } from "@/lib/metadata";
import { comparisonRows, priceFactors, pricingFaqs, type ComparisonValue } from "@/lib/pricing";
import { siteConfig } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContent();
  const sprint = content.plans.find((plan) => plan.id === "sprint");
  const project = content.plans.find((plan) => plan.id === "project");
  const partner = content.plans.find((plan) => plan.id === "partner");

  return {
    title: "Pricing",
    description: `Fixed-price engagements for websites, web apps, e-commerce stores, and AI automations. Sprints from ${sprint?.price ?? "$4,800"}, projects from ${project?.price ?? "$12,000"}, and embedded Partner plans from ${partner?.price ?? "$9,500"} a month.`,
    alternates: { canonical: "/pricing" },
    openGraph: {
      title: "Pricing — Rivet Studio",
      description: `Sprints from ${sprint?.price ?? "$4,800"}. Projects from ${project?.price ?? "$12,000"}. Partner plans from ${partner?.price ?? "$9,500"}/month. Fixed quotes approved before build begins.`,
      url: "/pricing",
      images: [ogImage],
    },
  };
}

function ComparisonCell({ value }: { value: ComparisonValue }) {
  if (value === true) {
    return (
      <>
        <Check size={17} strokeWidth={2.3} aria-hidden="true" className="compare__yes" />
        <span className="sr-only">Included</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <Minus size={17} strokeWidth={2} aria-hidden="true" className="compare__no" />
        <span className="sr-only">Not included</span>
      </>
    );
  }
  return <span className="compare__text">{value}</span>;
}

export default async function PricingPage() {
  const content = await getContent();
  const displayPlans = content.plans;

  const planJsonLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Rivet Studio engagements",
    url: `${siteConfig.url}/pricing`,
    itemListElement: displayPlans.map((plan, index) => ({
      "@type": "Offer",
      position: index + 1,
      name: `${plan.name}${plan.unit === "/ month" ? " (monthly)" : ""}`,
      description: plan.description,
      price: plan.price.replace(/[^0-9]/g, ""),
      priceCurrency: "USD",
      url: `${siteConfig.url}/pricing#${plan.id}`,
    })),
  };

  return (
    <>
      <JsonLd data={planJsonLd} />

      <PageIntro
        eyebrow="Pricing"
        crumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
        meta="Engagements / 03 shapes · USD"
        title={
          <>
            Fixed quotes.
            <br />
            No hourly surprises.
          </>
        }
        lead="Pick the shape that fits the moment. Every engagement starts with a fixed price you approve before build begins — no timesheets, no change-order theatre, no surprise invoice."
      >
        <div className="pricing-intro__actions">
          <Link href="/contact" className="btn btn-primary">
            Get a fixed quote
            <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
          </Link>
          <Link href="/#build-sheet" className="text-link">
            Try the 10-second estimator
            <ArrowRight size={15} aria-hidden="true" strokeWidth={2} />
          </Link>
        </div>
      </PageIntro>

      {/* Plans ----------------------------------------------------------- */}
      <section className="section section--white plans-section" aria-labelledby="plans-title">
        <div className="container">
          <div className="plans-head">
            <h2 id="plans-title" className="display-3">
              Three ways to work together.
            </h2>
            <p className="plans-head__note">
              All figures in USD · 50% reserves your dates, 25% at blueprint approval, 25% before launch
            </p>
          </div>

          <div className="plans">
            {displayPlans.map((plan, index) => (
              <article
                key={plan.id}
                id={plan.id}
                className={`plan${plan.highlight ? " plan--feature" : ""}`}
                aria-labelledby={`plan-${plan.id}-name`}
              >
                <div className="plan__top">
                  <span className="plan__code" aria-hidden="true">
                    {plan.code}
                  </span>
                  {plan.highlight ? <span className="plan__badge">Most chosen</span> : <span className="plan__index">Plan {index + 1} of 3</span>}
                </div>

                <h3 id={`plan-${plan.id}-name`} className="plan__name">
                  {plan.name}
                </h3>
                <p className="plan__desc">{plan.description}</p>

                <p className="plan__price">
                  <strong>{plan.price}</strong>
                  <span>{plan.unit === "fixed" ? "fixed project fee" : plan.unit === "/ month" ? "per month" : plan.unit}</span>
                </p>

                <div className="plan__best">
                  <span>Best for</span>
                  <p>{plan.bestFor}</p>
                </div>

                <ul className="plan__features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={15} aria-hidden="true" strokeWidth={2.4} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.ctaHref}
                  className={`btn btn-block plan__cta ${plan.highlight ? "btn-primary" : "btn-outline"}`}
                >
                  {plan.ctaLabel}
                  <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
                </Link>
              </article>
            ))}
          </div>

          <p className="plans-foot">
            Not sure which fits?{" "}
            <Link href="/contact" className="text-link">
              Tell us what you need
            </Link>{" "}
            — we&apos;ll recommend the smallest engagement that can actually solve it, even when that means less work
            for us.
          </p>
        </div>
      </section>

      {/* Comparison table ------------------------------------------------ */}
      <section className="section section--paper compare-section" aria-labelledby="compare-title">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow section-head__eyebrow">Compare</p>
                <h2 id="compare-title" className="display-2 section-head__title">
                  Line by line.
                </h2>
              </div>
              <div className="section-head__aside">
                <p>
                  The same senior team and the same weekly cadence in every shape. What changes is how long we stay
                  and how much we carry.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <p className="compare-scroll-hint" aria-hidden="true">
              Swipe the table sideways to compare all three plans →
            </p>
            <div
              className="compare-scroll"
              role="region"
              aria-label="Plan comparison table, scrollable horizontally"
              tabIndex={0}
            >
              <table className="compare">
                <caption className="sr-only">
                  Comparison of Sprint, Project, and Partner engagements from Rivet Studio
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className="compare__rowhead">
                      Included
                    </th>
                    {displayPlans.map((plan) => (
                      <th key={plan.id} scope="col" className={plan.highlight ? "is-featured" : undefined}>
                        <span className="compare__plan-name">{plan.name}</span>
                        <span className="compare__plan-price">
                          {plan.price}
                          {plan.unit === "/ month" ? " / mo" : ""}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" className="compare__rowhead">
                        {row.label}
                      </th>
                      {row.values.map((value, index) => (
                        <td
                          key={displayPlans[index].id}
                          className={displayPlans[index].highlight ? "is-featured" : undefined}
                        >
                          <ComparisonCell value={value} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Price factors --------------------------------------------------- */}
      <section className="section section--white factors-section" aria-labelledby="factors-title">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow section-head__eyebrow">What moves the number</p>
                <h2 id="factors-title" className="display-2 section-head__title">
                  Six things that change the price.
                </h2>
              </div>
              <div className="section-head__aside">
                <p>
                  Two projects with the same page count can differ by 2×. These are the variables we quote
                  individually, so you can cut or defer them with your eyes open.
                </p>
                <p>Every proposal shows which of these apply — and what each one costs.</p>
              </div>
            </div>
          </Reveal>

          <div className="factors">
            {priceFactors.map((factor, index) => (
              <Reveal key={factor.title} className="factor" delay={(index % 3) * 50}>
                <span className="factor__num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{factor.title}</h3>
                <p>{factor.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        className="section--paper"
        eyebrow="Questions"
        title="Pricing, answered plainly."
        description="Why fixed price, how payments work, what happens when scope changes, and what it actually costs to run a site after launch."
        faqs={pricingFaqs}
      />

      <CtaBand
        eyebrow="Get a number"
        title={
          <>
            Know the number before you commit
            <span className="dot-mark" aria-hidden="true" />
          </>
        }
        description="Send the rough brief. Within one business day you'll get a straight read on scope, the right engagement shape, and a ballpark range — free, no pitch deck."
        primaryLabel="Get a fixed quote"
        primaryHref="/contact"
        secondaryLabel="See our work"
        secondaryHref="/work"
      />
    </>
  );
}
