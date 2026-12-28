import "@/styles/light/industries.css";
import "@/styles/dark/industries.css";

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";

import { CtaBand } from "@/components/CtaBand";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { ProjectArtifact } from "@/components/artifacts/ProjectArtifact";
import { Reveal } from "@/components/Reveal";
import { getIndustry, industries } from "@/lib/industries";
import { getContent, getWork } from "@/lib/content";
import { ogImage, twitterImage } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

type IndustryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);

  if (!industry) {
    return { title: "Industry not found" };
  }

  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: {
      title: `${industry.label} — Rivet Studio`,
      description: industry.metaDescription,
      url: `/industries/${industry.slug}`,
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${industry.label} — Rivet Studio`,
      description: industry.metaDescription,
      images: twitterImage,
    },
  };
}

export default async function IndustryPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const industry = getIndustry(slug);

  if (!industry) {
    notFound();
  }

  const content = await getContent();
  const proof = getWork(content, industry.proofSlug);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      { "@type": "ListItem", position: 2, name: "Industries", item: `${siteConfig.url}/industries` },
      { "@type": "ListItem", position: 3, name: industry.label, item: `${siteConfig.url}/industries/${industry.slug}` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: industry.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <JsonLd data={[breadcrumbSchema, faqSchema]} />

      <PageIntro
        eyebrow={industry.label}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.name },
        ]}
        title={industry.headline}
        lead={industry.lead}
      >
        <Link href="/contact" className="btn btn-primary">
          Start a project
          <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
        </Link>
      </PageIntro>

      {proof ? (
        <section className="section section--white industry-proof" aria-labelledby="industry-proof-title">
          <div className="container industry-proof__grid">
            <div className="industry-proof__copy">
              <p className="eyebrow">Proof, not promises</p>
              <h2 id="industry-proof-title" className="display-3 industry-proof__title">
                We&apos;ve shipped this in {industry.name.toLowerCase()}.
              </h2>
              <p className="industry-proof__summary">{proof.summary}</p>

              <dl className="industry-proof__metrics">
                {proof.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt>{metric.value}</dt>
                    <dd>{metric.label}</dd>
                  </div>
                ))}
              </dl>

              <figure className="industry-proof__quote">
                <blockquote>
                  <p>&ldquo;{proof.quote.text}&rdquo;</p>
                </blockquote>
                <figcaption>
                  <span className="monogram" aria-hidden="true">
                    {proof.quote.initials}
                  </span>
                  <span>
                    <strong>{proof.quote.name}</strong>
                    <em>{proof.quote.role}</em>
                  </span>
                </figcaption>
              </figure>

              <Link href={`/work/${proof.slug}`} className="text-link industry-proof__link">
                Read the {proof.client} case study
                <ArrowUpRight size={15} aria-hidden="true" strokeWidth={2} />
              </Link>
            </div>

            <div className="industry-proof__visual">
              <ProjectArtifact slug={proof.slug} alt={proof.artifactAlt} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="section section--paper industry-challenges" aria-labelledby="industry-challenges-title">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow section-head__eyebrow">The problems we hear</p>
              <h2 id="industry-challenges-title" className="display-2 section-head__title">
                What brings {industry.name.toLowerCase()} teams to us
              </h2>
            </div>
            <div className="section-head__aside">
              <p>
                The same friction shows up build after build. If any of this sounds familiar, the fix is usually
                smaller and sooner than you&apos;d expect.
              </p>
            </div>
          </div>

          <ul className="industry-cards">
            {industry.challenges.map((item, index) => (
              <Reveal as="li" key={item.title} className="industry-cards__item" delay={index * 50}>
                <article className="industry-card-detail">
                  <span className="industry-card-detail__num mono" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="industry-card-detail__title">{item.title}</h3>
                  <p className="industry-card-detail__text">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--white industry-focus" aria-labelledby="industry-focus-title">
        <div className="container industry-focus__grid">
          <div className="industry-focus__intro">
            <p className="eyebrow">What we do for {industry.name.toLowerCase()}</p>
            <h2 id="industry-focus-title" className="display-3">
              Built around how your work actually runs
            </h2>
            <p className="industry-focus__lead">
              We don&apos;t force your team into a template. We map the real workflow first, then design and
              engineer the smallest system that removes the pain — with senior people from first call to launch.
            </p>
            <Link href="/services" className="text-link">
              Explore all services
              <ArrowUpRight size={15} aria-hidden="true" strokeWidth={2} />
            </Link>
          </div>

          <ul className="industry-focus__list">
            {industry.focus.map((item) => (
              <li key={item.title} className="industry-focus__item">
                <Check size={17} aria-hidden="true" strokeWidth={2.2} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection
        className="section--paper"
        eyebrow="Questions, answered"
        title={`${industry.name} buyers ask us`}
        description="The questions that come up most when teams in this space first get in touch. Anything else, ask us directly."
        faqs={industry.faqs}
        contactHref="/contact"
      />

      <nav className="industry-next" aria-label="More industries">
        <div className="container industry-next__inner">
          <Link href="/industries" className="text-link industry-next__back">
            <ArrowLeft size={15} aria-hidden="true" strokeWidth={2} />
            All industries
          </Link>
          <Link
            href={nextIndustryHref(industry.slug)}
            className="industry-next__link"
          >
            <span className="industry-next__meta">Next industry</span>
            <span className="industry-next__title">{nextIndustryLabel(industry.slug)}</span>
            <span className="industry-next__arrow" aria-hidden="true">
              <ArrowUpRight size={22} strokeWidth={1.8} />
            </span>
          </Link>
        </div>
      </nav>

      <CtaBand
        eyebrow={`Bring us the ${industry.name.toLowerCase()} problem`}
        title={
          <>
            Let&apos;s scope it together
            <span className="dot-mark" aria-hidden="true" />
          </>
        }
        description="Tell us where it hurts and what better looks like. We'll come back with a straight read on scope, timeline, and budget within one business day."
        primaryLabel="Start a project"
        primaryHref="/contact"
        secondaryLabel="See pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}

function nextIndustryHref(slug: string): string {
  const currentIndex = industries.findIndex((industry) => industry.slug === slug);
  const next = industries[(currentIndex + 1) % industries.length];
  return `/industries/${next.slug}`;
}

function nextIndustryLabel(slug: string): string {
  const currentIndex = industries.findIndex((industry) => industry.slug === slug);
  const next = industries[(currentIndex + 1) % industries.length];
  return `${next.name} — ${next.tagline}`;
}
