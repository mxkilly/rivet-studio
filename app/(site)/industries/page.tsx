import "@/styles/light/industries.css";
import "@/styles/dark/industries.css";

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { CtaBand } from "@/components/CtaBand";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { getContent, getWork } from "@/lib/content";
import { industries } from "@/lib/industries";
import { ogImage } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Websites and software for healthcare, fintech, e-commerce, and field operations. Real shipped work in each vertical — not a generic template with your logo on it.",
  alternates: { canonical: "/industries" },
  openGraph: {
    title: "Industries — Rivet Studio",
    description:
      "Websites and software for healthcare, fintech, e-commerce, and field operations. Real shipped work in each vertical.",
    url: "/industries",
    images: [ogImage],
  },
};

export default async function IndustriesPage() {
  const content = await getContent();

  return (
    <>
      <PageIntro
        eyebrow="Industries"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Industries" },
        ]}
        title={
          <>
            Built for the work
            <br />
            you actually do
            <span className="dot-mark" aria-hidden="true" />
          </>
        }
        lead="A studio that has shipped in your space reads your constraints from the first call. Here are the verticals we know well — each one anchored to real work, not a template with your logo on it."
      >
        <Link href="/contact" className="btn btn-primary">
          Start a project
          <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
        </Link>
      </PageIntro>

      <section className="section section--paper industries-index" aria-label="Industries we build for">
        <div className="container">
          <ul className="industry-grid">
            {industries.map((industry, index) => {
              const proof = getWork(content, industry.proofSlug);
              return (
                <Reveal as="li" key={industry.slug} className="industry-grid__item" delay={index * 60}>
                  <Link href={`/industries/${industry.slug}`} className="industry-card">
                    <span className="industry-card__index mono" aria-hidden="true">
                      {industry.index}
                    </span>
                    <span className="industry-card__body">
                      <span className="industry-card__name">{industry.label}</span>
                      <span className="industry-card__tagline">{industry.tagline}</span>
                      {proof ? (
                        <span className="industry-card__proof">
                          <span className="industry-card__proof-label mono">Proven by</span>
                          <span className="industry-card__proof-name">{proof.client}</span>
                          <span className="industry-card__proof-sector">{proof.sector}</span>
                        </span>
                      ) : null}
                    </span>
                    <span className="industry-card__arrow" aria-hidden="true">
                      <ArrowUpRight size={22} strokeWidth={1.8} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>

          <p className="industries-index__note">
            <span className="mono">Working across {industries.length} verticals</span>
            Don&apos;t see yours? We&apos;ve probably shipped something adjacent — {siteConfig.shortName} is a
            product studio first, and the vertical matters less than the problem.
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="Your industry, your build"
        title={
          <>
            Tell us where it hurts
            <span className="dot-mark" aria-hidden="true" />
          </>
        }
        description="Whatever the vertical, we'll come back with a straight read on scope, timeline, and budget within one business day."
        primaryLabel="Start a project"
        primaryHref="/contact"
        secondaryLabel="See services"
        secondaryHref="/services"
      />
    </>
  );
}
