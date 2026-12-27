import "../styles/light/home.css";
import "../styles/dark/home.css";
import "../styles/light/systems.css";
import "../styles/dark/systems.css";

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail, Network, Workflow } from "lucide-react";

import { BuildSheet } from "@/components/BuildSheet";
import { CtaBand } from "@/components/CtaBand";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { ProjectRow } from "@/components/ProjectRow";
import { Reveal } from "@/components/Reveal";
import { ServiceAccordion } from "@/components/ServiceAccordion";
import { getContent, getBuildSheets, servicePriceMap } from "@/lib/content";
import { homeFaqs } from "@/lib/faqs";
import { phases, standards } from "@/lib/process";
import { getFeaturedProjects } from "@/lib/projects";
import { capabilities } from "@/lib/services";
import { clientWordmarks, siteConfig } from "@/lib/site";
import { testimonials } from "@/lib/testimonials";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const standardTags = ["People", "Pricing", "Cadence", "Ownership", "Support", "Aftercare"];

const phaseBlurbs: Record<string, string> = {
  "01": "A working session, a look under the hood, and one page that pins down the real problem.",
  "02": "Flows, wireframes, and a clickable prototype — tested before production code starts.",
  "03": "Design and engineering in one weekly loop, with a staging link and a demo every Friday.",
  "04": "QA, accessibility, analytics, team training, and every account handed over in your name.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default async function HomePage() {
  const content = await getContent();
  const featured = getFeaturedProjects();

  return (
    <>
      <JsonLd data={faqSchema} />

      {/* Hero ------------------------------------------------------------ */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__art" aria-hidden="true">
          <span className="hero__glow hero__glow--cyan" />
          <span className="hero__glow hero__glow--violet" />
          <svg className="hero__aperture" viewBox="0 0 720 720" fill="none" focusable="false">
            <defs>
              <linearGradient id="hero-iris" x1="130" y1="90" x2="610" y2="640" gradientUnits="userSpaceOnUse">
                <stop stopColor="#5EE7FF" />
                <stop offset="0.36" stopColor="#5B7CFF" />
                <stop offset="0.68" stopColor="#9D6BFF" />
                <stop offset="1" stopColor="#FF5FD2" />
              </linearGradient>
              <radialGradient
                id="hero-core"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(360 360) rotate(90) scale(168)"
              >
                <stop stopColor="#8CEBFF" stopOpacity="0.9" />
                <stop offset="0.35" stopColor="#5B7CFF" stopOpacity="0.5" />
                <stop offset="1" stopColor="#9D6BFF" stopOpacity="0" />
              </radialGradient>
              <radialGradient
                id="hero-lens"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(360 360) rotate(90) scale(96)"
              >
                <stop stopColor="#07080C" />
                <stop offset="0.72" stopColor="#0E1118" />
                <stop offset="1" stopColor="#07080C" />
              </radialGradient>
            </defs>

            <circle cx="360" cy="360" r="268" fill="url(#hero-core)" opacity="0.55" />

            <g className="hero__aperture-spin">
              <circle
                cx="360"
                cy="360"
                r="322"
                stroke="url(#hero-iris)"
                strokeOpacity="0.4"
                strokeWidth="1"
                strokeDasharray="1.5 11"
              />
              <circle cx="360" cy="360" r="284" stroke="url(#hero-iris)" strokeOpacity="0.55" strokeWidth="1.2" />
              <circle
                cx="360"
                cy="360"
                r="242"
                stroke="url(#hero-iris)"
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeDasharray="140 22 6 22"
              />
              <circle cx="360" cy="360" r="196" stroke="url(#hero-iris)" strokeOpacity="0.5" strokeWidth="1.4" />
              <g stroke="url(#hero-iris)" strokeWidth="1" strokeOpacity="0.6">
                <path d="M360 66v34M360 620v34M66 360h34M620 360h34" />
                <path d="M152 152l22 22M546 546l22 22M568 152l-22 22M174 546l-22 22" strokeOpacity="0.35" />
              </g>
              <circle cx="360" cy="38" r="3.5" fill="#8CEBFF" />
              <circle cx="642" cy="248" r="2.6" fill="#FF5FD2" />
              <circle cx="94" cy="438" r="2.6" fill="#9D6BFF" />
            </g>

            <g className="hero__aperture-iris">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <ellipse
                  key={deg}
                  cx="360"
                  cy="360"
                  rx="174"
                  ry="62"
                  stroke="url(#hero-iris)"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                  transform={`rotate(${deg} 360 360)`}
                />
              ))}
              {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((deg) => (
                <ellipse
                  key={deg}
                  cx="360"
                  cy="360"
                  rx="128"
                  ry="40"
                  stroke="url(#hero-iris)"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                  transform={`rotate(${deg} 360 360)`}
                />
              ))}
            </g>

            <circle cx="360" cy="360" r="92" fill="url(#hero-lens)" stroke="url(#hero-iris)" strokeWidth="1.5" strokeOpacity="0.8" />
            <circle cx="360" cy="360" r="66" stroke="url(#hero-iris)" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="2 7" />
            <circle cx="360" cy="360" r="40" fill="url(#hero-iris)" fillOpacity="0.9" />
            <circle cx="360" cy="360" r="18" fill="#07080C" />
            <circle cx="360" cy="360" r="7" fill="#8CEBFF" />
          </svg>
        </div>

        <div className="container">
          <div className="hero__top">
            <div>
              <p className="eyebrow hero__eyebrow">Independent digital studio · Est. {siteConfig.founded}</p>
              <h1 id="hero-title" className="hero__title">
                <span>Websites &amp;</span>
                <span>software,</span>
                <span>
                  built to hold<span className="dot-mark" aria-hidden="true" />
                </span>
              </h1>
            </div>

            <div className="hero__aside">
              <p className="hero__lead">
                Rivet is a senior product studio. We scope, design, and build complete digital products — sites,
                storefronts, web and mobile apps, AI workflows — then keep them fast, useful, and yours.
              </p>
              <div className="hero__actions">
                <Link href="/contact" className="btn btn-primary">
                  Start a project
                  <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
                </Link>
                <Link href="#work" className="btn btn-outline">
                  See selected work
                  <ArrowDown className="icon-down" aria-hidden="true" strokeWidth={2} />
                </Link>
              </div>
              <p className="hero__status">
                <span className="live-dot" aria-hidden="true" />
                <span>
                  <strong>{content.availability.booking}</strong> · {content.availability.slots}
                </span>
              </p>
            </div>
          </div>

          <div className="hero__sheet">
            <BuildSheet sheets={getBuildSheets(content)} />
          </div>

          <dl className="hero-facts" aria-label="Rivet Studio in numbers">
            {content.studioFacts.map((fact, index) => (
              <div key={`${fact.label}-${index}`}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Client strip ---------------------------------------------------- */}
      <section className="client-strip" aria-label="Selected clients">
        <div className="container client-strip__inner">
          <p className="client-strip__label">Trusted by teams who ship for a living</p>
          <ul className="client-strip__logos">
            {clientWordmarks.map((client) => (
              <li key={client.name} className={`wordmark wordmark--${client.style}`}>
                {client.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Advantage / connected systems ----------------------------------- */}
      <section className="section section--white systems" id="advantage" aria-labelledby="advantage-title">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow section-head__eyebrow">01 / The advantage</p>
                <h2 id="advantage-title" className="display-2 section-head__title">
                  The website is the hub. We wire everything to it.
                </h2>
              </div>
              <div className="section-head__aside">
                <p>
                  Most businesses end up with a site in one place, a CRM in another, invoices somewhere else — and
                  someone, usually the owner, copying between them by hand.
                </p>
                <p>
                  We build your site as the front door and connect it to the tools you already run on, so work moves
                  once and lands everywhere it needs to.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="systems__compare">
              <div className="systems__compare-card systems__compare-card--old">
                <p className="systems__compare-label">The usual setup</p>
                <p className="systems__compare-headline">
                  Your website, plus eleven plugins that don&apos;t talk to each other.
                </p>
                <p className="systems__compare-text">
                  Everything crammed into one system. The complexity lives inside the box, and you pay for it in
                  workarounds, logins, and things falling through the cracks.
                </p>
              </div>
              <div className="systems__compare-card systems__compare-card--new">
                <p className="systems__compare-label">The Rivet way</p>
                <p className="systems__compare-headline">
                  Your site serves pages. The same jobs are done by the best tool for each.
                </p>
                <p className="systems__compare-text">
                  Contacts stay in your CRM, invoices in your billing tool, email where it should be. The complexity
                  moves into the lines between them — and the lines are the part that got cheap.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="systems__grid">
            <Reveal delay={0} className="systems__card">
              <span className="systems__card-icon" aria-hidden="true">
                <Mail size={22} strokeWidth={1.8} />
              </span>
              <h3 className="systems__card-title">Custom professional email</h3>
              <p className="systems__card-text">{content.email.cardText}</p>
              <span className="systems__card-tag">{content.email.includedTag}</span>
            </Reveal>

            <Reveal delay={70} className="systems__card">
              <span className="systems__card-icon" aria-hidden="true">
                <Workflow size={22} strokeWidth={1.8} />
              </span>
              <h3 className="systems__card-title">Complete workflow, end to end</h3>
              <p className="systems__card-text">
                From a new site or a revamp to the apps and software behind it, to setting up your CRM and the IT and
                coding work in between. One senior team, start to finish.
              </p>
              <span className="systems__card-tag">Build · Revamp · Automate</span>
            </Reveal>

            <Reveal delay={140} className="systems__card">
              <span className="systems__card-icon" aria-hidden="true">
                <Network size={22} strokeWidth={1.8} />
              </span>
              <h3 className="systems__card-title">Connected, then kept running</h3>
              <p className="systems__card-text">
                Your site, CRM, email, and automations wired together — then monitored, updated, and cared for after
                launch, so it stays fast, secure, and yours.
              </p>
              <span className="systems__card-tag">Care &amp; growth plans</span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services -------------------------------------------------------- */}
      <section className="section section--paper" id="services" aria-labelledby="services-title">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow section-head__eyebrow">02 / What we do</p>
                <h2 id="services-title" className="display-2 section-head__title">
                  Six ways we help you ship.
                </h2>
              </div>
              <div className="section-head__aside">
                <p>
                  Strategy, design, and engineering under one roof — so nothing gets lost between the deck and
                  the deploy.
                </p>
                <p>
                  Open any row to see what&apos;s included, how long it takes, and where the investment starts.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <ServiceAccordion defaultOpen={["websites"]} prices={servicePriceMap(content)} />
          </Reveal>

          <div className="section-foot-link">
            <Link href="/services" className="text-link">
              Compare all services in detail
              <ArrowRight size={15} aria-hidden="true" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      {/* Work ------------------------------------------------------------ */}
      <section className="section section--white home-work" id="work" aria-labelledby="work-title">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow section-head__eyebrow">03 / Selected builds</p>
                <h2 id="work-title" className="display-2 section-head__title">
                  Work that earns its keep.
                </h2>
              </div>
              <div className="section-head__aside">
                <p>
                  Three recent builds, the numbers they moved, and a look at the interfaces we shipped to get
                  there.
                </p>
                <p>
                  <Link href="/work" className="text-link">
                    View all work
                    <ArrowRight size={15} aria-hidden="true" strokeWidth={2} />
                  </Link>
                </p>
              </div>
            </div>
          </Reveal>

          <div className="home-work__list">
            {featured.map((project, index) => (
              <Reveal key={project.slug} delay={index === 0 ? 0 : 40} variant={index % 2 === 0 ? "left" : "right"}>
                <ProjectRow project={project} reverse={index % 2 === 1} />
              </Reveal>
            ))}
          </div>

          <div className="home-work__more">
            <Link href="/work" className="btn btn-outline btn-lg">
              See all case studies
              <ArrowRight size={17} aria-hidden="true" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial wall ------------------------------------------------ */}
      <section
        className="section section--paper testimonial-wall"
        id="clients"
        aria-labelledby="testimonial-wall-title"
      >
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow section-head__eyebrow">04 / In their words</p>
                <h2 id="testimonial-wall-title" className="display-2 section-head__title">
                  What clients say.
                </h2>
              </div>
              <div className="section-head__aside">
                <p>
                  Three teams, three builds, one standard: clear communication, working software
                  every week, and no surprise invoices.
                </p>
                <p>
                  <Link href="/work" className="text-link">
                    See the work behind the words
                    <ArrowRight size={15} aria-hidden="true" strokeWidth={2} />
                  </Link>
                </p>
              </div>
            </div>
          </Reveal>

          <ul className="testimonial-wall__grid">
            {testimonials.map((testimonial, index) => (
              <Reveal
                as="li"
                key={testimonial.projectSlug}
                className="testimonial-wall__item"
                delay={index * 90}
                variant="up"
              >
                <figure className="testimonial-card">
                  <blockquote className="testimonial-card__quote">{testimonial.text}</blockquote>
                  <figcaption className="testimonial-card__footer">
                    <span className="testimonial-card__meta">
                      <span className="monogram" aria-hidden="true">
                        {testimonial.initials}
                      </span>
                      <span className="testimonial-card__person">
                        <span className="testimonial-card__name">{testimonial.name}</span>
                        <span className="testimonial-card__role">{testimonial.role}</span>
                      </span>
                    </span>
                    <Link
                      href={`/work/${testimonial.projectSlug}`}
                      className="text-link testimonial-card__link"
                    >
                      {testimonial.projectLabel} case study
                      <ArrowUpRight size={15} aria-hidden="true" strokeWidth={2} />
                    </Link>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Standards (carbon band) ---------------------------------------- */}
      <section className="standards on-dark theme-carbon" aria-labelledby="standards-title">
        <p className="sr-only">Capabilities: {capabilities.join(", ")}.</p>
        <div className="cap-ticker" aria-hidden="true">
          <div className="cap-ticker__track">
            {[0, 1].map((group) => (
              <div className="cap-ticker__group" key={group}>
                {capabilities.map((capability) => (
                  <span className="cap-ticker__item" key={`${group}-${capability}`}>
                    {capability}
                    <span className="cap-ticker__sep">+</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="container standards__inner">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow section-head__eyebrow">05 / How we operate</p>
                <h2 id="standards-title" className="display-2 section-head__title">
                  Six rules we don&apos;t bend.
                </h2>
              </div>
              <div className="section-head__aside">
                <p>
                  Agencies love a process diagram. We prefer commitments you can hold us to — in writing, on
                  every project, from the first invoice to the last.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="standards__grid">
            {standards.map((standard, index) => (
              <Reveal key={standard.number} delay={(index % 3) * 60} className="standard">
                <div className="standard__top">
                  <span className="standard__num">{standard.number}</span>
                  <span className="standard__tag">{standardTags[index]}</span>
                </div>
                <h3 className="standard__title">{standard.title}</h3>
                <p className="standard__text">{standard.text}</p>
              </Reveal>
            ))}
          </div>

          <div className="standards__foot">
            <p>Want the full route from first call to 30 days after launch? It&apos;s documented, not improvised.</p>
            <Link href="/process" className="text-link text-link--light">
              See how we work
              <ArrowRight size={15} aria-hidden="true" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      {/* Process --------------------------------------------------------- */}
      <section className="section section--paper" id="process" aria-labelledby="process-title">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow section-head__eyebrow">06 / How it runs</p>
                <h2 id="process-title" className="display-2 section-head__title">
                  No black boxes. No big reveal.
                </h2>
              </div>
              <div className="section-head__aside">
                <p>
                  You see working software every Friday from week one. Here&apos;s the whole route — from the
                  first working session to 30 days after launch.
                </p>
                <p>
                  <Link href="/process" className="text-link">
                    Walk through the full process
                    <ArrowRight size={15} aria-hidden="true" strokeWidth={2} />
                  </Link>
                </p>
              </div>
            </div>
          </Reveal>

          <div className="process-steps">
            {phases.map((phase, index) => (
              <Reveal key={phase.number} delay={index * 50} className="process-step">
                <div className="process-step__top">
                  <span className="process-step__num">{phase.number}</span>
                  <span className="process-step__window">{phase.window}</span>
                </div>
                <span className="process-step__name">{phase.name}</span>
                <h3 className="process-step__title">{phase.title}</h3>
                <p className="process-step__text">{phaseBlurbs[phase.number] ?? phase.summary.split(". ")[0] + "."}</p>
                <p className="process-step__out">
                  <strong>You leave with</strong>
                  {phase.deliverables[0]}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing --------------------------------------------------------- */}
      <section className="section section--white" id="pricing" aria-labelledby="pricing-title">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow section-head__eyebrow">07 / Investment</p>
                <h2 id="pricing-title" className="display-2 section-head__title">
                  Clear scope. Fixed price.
                </h2>
              </div>
              <div className="section-head__aside">
                <p>
                  Pick the shape that fits the moment. Every engagement starts with a fixed quote you approve
                  before build begins — no hourly surprises, no change-order theatre.
                </p>
                <p>
                  <Link href="/pricing" className="text-link">
                    Compare plans in full
                    <ArrowRight size={15} aria-hidden="true" strokeWidth={2} />
                  </Link>
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="price-rows">
              {content.plans.map((plan) => (
                <Link key={plan.id} href={`/pricing#${plan.id}`} className="price-row">
                  <span className="price-row__code">{plan.code}</span>
                  <span className="price-row__plan">
                    <span className="price-row__name">{plan.name}</span>
                    {plan.highlight ? <span className="price-row__badge">Most chosen</span> : null}
                  </span>
                  <span className="price-row__desc">{plan.description}</span>
                  <span className="price-row__price">
                    <strong>{plan.price}</strong>
                    <span>{plan.unit === "fixed" ? "fixed project fee" : plan.unit}</span>
                  </span>
                  <span className="price-row__arrow" aria-hidden="true">
                    <ArrowUpRight size={17} strokeWidth={2} />
                  </span>
                </Link>
              ))}
            </div>
            <p className="home-pricing__note">
              All figures in USD · 50% reserves your dates, 25% at blueprint approval, 25% before launch · 30
              days of launch cover included
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ ------------------------------------------------------------- */}
      <FaqSection
        className="home-faq"
        eyebrow="08 / Questions"
        title="The things clients ask before they sign."
        description="Straight answers on timing, pricing, ownership, and what happens after launch. Still unsure? Ask us directly."
        faqs={homeFaqs}
      />

      <CtaBand
        eyebrow="Next step"
        title={
          <>
            Have something that needs to hold
            <span className="dot-mark" aria-hidden="true" />
          </>
        }
        primaryLabel="Start a project"
        primaryHref="/contact"
        secondaryLabel="See pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
