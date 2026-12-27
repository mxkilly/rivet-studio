import "../../styles/light/process.css";
import "../../styles/dark/process.css";

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { CtaBand } from "@/components/CtaBand";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { ProcessExplorer } from "@/components/ProcessExplorer";
import { Reveal } from "@/components/Reveal";
import { getContent } from "@/lib/content";
import { processFaqs } from "@/lib/faqs";
import { ogImage } from "@/lib/metadata";
import { phases, standards, team, toolGroups } from "@/lib/process";

export const metadata: Metadata = {
  title: "How we work",
  description:
    "Four phases, weekly Friday demos, fixed quotes, and 30 days of launch cover. See how Rivet Studio takes a project from first call to launch day — and who does the work.",
  alternates: { canonical: "/process" },
  openGraph: {
    title: "How we work — Rivet Studio",
    description:
      "Four phases from first call to launch day: Discover, Blueprint, Build, and Launch & care. Working software every Friday.",
    url: "/process",
    images: [ogImage],
  },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How Rivet Studio runs a digital project",
  description:
    "Rivet Studio's four-phase process for websites, web apps, e-commerce stores, and AI automations.",
  step: phases.map((phase) => ({
    "@type": "HowToStep",
    position: Number(phase.number),
    name: phase.name,
    text: phase.summary,
  })),
};

export default async function ProcessPage() {
  const content = await getContent();

  return (
    <>
      <JsonLd data={howToSchema} />

      <PageIntro
        eyebrow="How we work"
        crumbs={[{ label: "Home", href: "/" }, { label: "Process" }]}
        meta="Process / 04 phases · weekly cadence"
        title={
          <>
            From first call to
            <br />
            launch day, in the open.
          </>
        }
        lead="No black boxes, no big reveal. You see working software every Friday from week one, talk directly to the people building it, and know exactly what happens next."
      >
        <div className="process-intro__actions">
          <Link href="/contact" className="btn btn-primary">
            Book a scope call
            <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
          </Link>
          <Link href="/pricing" className="text-link">
            See what it costs
            <ArrowRight size={15} aria-hidden="true" strokeWidth={2} />
          </Link>
        </div>
      </PageIntro>

      {/* 01 — Phase explorer --------------------------------------------- */}
      <section className="section section--white process-explorer-section" id="phases" aria-labelledby="phases-title">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow section-head__eyebrow">01 / The route</p>
                <h2 id="phases-title" className="display-2 section-head__title">
                  Four phases. No black boxes.
                </h2>
              </div>
              <div className="section-head__aside">
                <p>
                  Every project runs the same way — whether it&apos;s a five-page site or a 12-week platform. What
                  changes is the depth, not the discipline.
                </p>
                <p>Step through each phase to see what happens, what you get, and when.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <ProcessExplorer />
          </Reveal>
        </div>
      </section>

      {/* 02 — Operating rules (carbon) ------------------------------------ */}
      <section className="rules on-dark theme-carbon" aria-labelledby="rules-title">
        <div className="container rules__inner">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow section-head__eyebrow">02 / Operating rules</p>
                <h2 id="rules-title" className="display-2 section-head__title">
                  What we commit to in writing.
                </h2>
              </div>
              <div className="section-head__aside">
                <p>
                  Process is what we do. These six rules are how we behave while doing it — on every engagement, from
                  a two-week sprint to a year-long partnership.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="rules__grid">
            {standards.map((standard, index) => (
              <Reveal key={standard.number} className="rule" delay={(index % 2) * 60}>
                <span className="rule__num" aria-hidden="true">
                  {standard.number}
                </span>
                <div>
                  <h3>{standard.title}</h3>
                  <p>{standard.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="rules__foot">
            <p>Want to see the rules tested on a real project? Read a case study and check the numbers.</p>
            <Link href="/work" className="text-link text-link--light">
              Read the case studies
              <ArrowRight size={15} aria-hidden="true" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      {/* 03 — Team ------------------------------------------------------- */}
      <section className="section section--paper team" id="team" aria-labelledby="team-title">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow section-head__eyebrow">03 / The people</p>
                <h2 id="team-title" className="display-2 section-head__title">
                  {content.copy.seniorLine}
                </h2>
              </div>
              <div className="section-head__aside">
                <p>
                  The people on your first call are the people doing the work. No bait-and-switch, no hand-offs to
                  juniors, no account manager relaying messages.
                </p>
                <p>Four leads across four time zones — one team, one shared task board, one weekly rhythm.</p>
              </div>
            </div>
          </Reveal>

          <div className="team__grid">
            {team.map((member, index) => (
              <Reveal key={member.name} className="member" delay={index * 50}>
                <div className="member__tile" aria-hidden="true">
                  <div className="member__tile-top">
                    <span>Rivet / {String(index + 1).padStart(2, "0")}</span>
                    <span className="member__tile-dot" />
                  </div>
                  <span className="member__initials">{member.initials}</span>
                  <span className="member__tile-base">{member.base}</span>
                </div>
                <h3 className="member__name">{member.name}</h3>
                <p className="member__role">{member.role}</p>
                <p className="member__bio">{member.bio}</p>
                <p className="member__focus">{member.focus}</p>
              </Reveal>
            ))}
          </div>

          <p className="team__note">
            <span>We stay deliberately small.</span>
            <span>
              When a project needs a specialist — accessibility, copy, motion, security — we bring in people
              we&apos;ve worked with for years and name them in the plan.
            </span>
          </p>
        </div>
      </section>

      {/* 04 — Toolkit ---------------------------------------------------- */}
      <section className="section section--white tools" aria-labelledby="tools-title">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow section-head__eyebrow">04 / The toolkit</p>
                <h2 id="tools-title" className="display-2 section-head__title">
                  Boring where it counts. Sharp where it matters.
                </h2>
              </div>
              <div className="section-head__aside">
                <p>
                  We pick well-supported tools your team can hire for, and we explain the trade-offs before we
                  choose. If you already have a stack you love, we work in it.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="tool-list">
            {toolGroups.map((group, index) => (
              <div className="tool-row" key={group.label}>
                <p className="tool-row__label">
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  {group.label}
                </p>
                <ul aria-label={group.label}>
                  {group.items.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="tools__note">
            Don&apos;t see your tool? We&apos;ve integrated CRMs, ERPs, EHRs, payment providers, and homegrown
            systems. Tell us what you run and we&apos;ll tell you honestly whether we&apos;re the right fit.
          </p>
        </div>
      </section>

      <FaqSection
        className="section--paper"
        eyebrow="05 / Questions"
        title="The practical questions about working together."
        description="Time commitments, tools, pauses, and security — answered plainly. Anything else, ask on the first call."
        faqs={processFaqs}
      />

      <CtaBand
        eyebrow="Ready when you are"
        title={
          <>
            Let&apos;s put a date on it
            <span className="dot-mark" aria-hidden="true" />
          </>
        }
        description="Book a 30-minute scope call. Bring the rough version — we'll map the route, name the phases, and tell you what it takes to launch."
        primaryLabel="Book a scope call"
        primaryHref="/contact"
        secondaryLabel="See pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
