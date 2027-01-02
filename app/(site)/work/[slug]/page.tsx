import "@/styles/light/work.css";
import "@/styles/dark/work.css";
import "@/styles/light/case-study.css";
import "@/styles/dark/case-study.css";
import "@/styles/light/case-variants.css";
import "@/styles/dark/case-variants.css";

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";

import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { ProjectArtifact } from "@/components/artifacts/ProjectArtifact";
import { Reveal } from "@/components/Reveal";
import { getContent, getWork, getWorks } from "@/lib/content";
import { ogImage, twitterImage } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

type CasePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const content = await getContent();
  return getWorks(content).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = await getContent();
  const project = getWork(content, slug);

  if (!project) {
    return { title: "Case study not found" };
  }

  return {
    title: project.metaTitle.length > 45 ? `${project.client} case study` : project.metaTitle,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.client} case study — Rivet Studio`,
      description: project.summary,
      url: `/work/${project.slug}`,
      type: "article",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.client} case study — Rivet Studio`,
      description: project.summary,
      images: twitterImage,
    },
  };
}

export default async function CaseStudyPage({ params }: CasePageProps) {
  const { slug } = await params;
  const content = await getContent();
  const project = getWork(content, slug);

  if (!project) {
    notFound();
  }

  const works = getWorks(content);
  const currentIndex = works.findIndex((item) => item.slug === project.slug);
  const nextProject = works[(currentIndex + 1) % works.length];

  const caseSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${project.client}: ${project.title}`,
    description: project.summary,
    datePublished: `${project.year}-01-01`,
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    about: project.services,
  };

  return (
    <div className={`case-page case--${project.slug}`}>
      <JsonLd data={caseSchema} />

      <div className="case-head">
        <PageIntro
          eyebrow={`${project.sector} · ${project.year}`}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Work", href: "/work" },
            { label: project.client },
          ]}
          meta={`Case ${project.index} / ${String(works.length).padStart(2, "0")} · ${project.categoryLabels.join(" · ")}`}
          title={project.title}
          lead={project.summary}
        >
          <Link href="/contact" className="btn btn-primary">
            Start a project like this
            <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
          </Link>
        </PageIntro>

        <div className="container">
          <dl className="case-facts">
            <div>
              <dt>Client</dt>
              <dd>{project.client}</dd>
            </div>
            <div>
              <dt>Sector</dt>
              <dd>{project.sector}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{project.timeline}</dd>
            </div>
            <div>
              <dt>Launched</dt>
              <dd>{project.year}</dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="case-showcase" aria-label={`${project.client} product interface`}>
        <div className="container">
          <figure className="case-figure">
            <ProjectArtifact slug={project.slug} alt={project.artifactAlt} />
            <figcaption>
              <span>Fig. {project.index}</span>
              {project.client} — {project.categoryLabels.join(" / ")} interface, shipped {project.year}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="case-metrics" aria-label="Results">
        <div className="container">
          <dl className="case-metrics__grid">
            {project.metrics.map((metric, index) => (
              <div key={metric.label} className="case-metric">
                <dt>
                  <span className="case-metric__num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {metric.label}
                </dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
          <p className="case-metrics__note">
            Measured 90 days after launch against the client&apos;s pre-launch baseline · Sample launch content
          </p>
        </div>
      </section>

      <section className="section section--white case-story" aria-labelledby="case-story-title">
        <div className="container">
          <h2 id="case-story-title" className="sr-only">
            The challenge and our approach
          </h2>

          <div className="case-block">
            <div className="case-block__label">
              <p className="eyebrow">01 / The challenge</p>
            </div>
            <div className="case-block__body">
              <p className="case-lead">{project.challenge}</p>
            </div>
          </div>

          <div className="case-block case-block--approach">
            <div className="case-block__label">
              <p className="eyebrow">02 / What we did</p>
            </div>
            <div className="case-block__body">
              <ol className="case-approach">
                {project.approach.map((step, index) => (
                  <Reveal as="li" key={step.title} className="case-approach__item" delay={index * 50}>
                    <span className="case-approach__num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper case-scope" aria-labelledby="case-scope-title">
        <div className="container case-scope__grid">
          <div className="case-scope__built">
            <p className="eyebrow">03 / What we built</p>
            <h2 id="case-scope-title" className="display-3 case-scope__title">
              Inside the build.
            </h2>
            <ul className="case-built">
              {project.built.map((item) => (
                <li key={item}>
                  <Check size={16} aria-hidden="true" strokeWidth={2.2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="case-spec" aria-label="Services and stack">
            <div className="case-spec__group">
              <h3>Services</h3>
              <ul className="case-spec__tags">
                {project.services.map((service) => (
                  <li key={service} className="tag">
                    {service}
                  </li>
                ))}
              </ul>
            </div>
            <div className="case-spec__group">
              <h3>Stack</h3>
              <ul className="case-spec__stack">
                {project.stack.map((item, index) => (
                  <li key={item}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="case-quote on-dark theme-carbon" aria-label="Client quote">
        <div className="container case-quote__inner">
          <figure>
            <blockquote className="case-quote__text">
              <p>“{project.quote.text}”</p>
            </blockquote>
            <figcaption className="case-quote__author">
              <span className="monogram monogram--light" aria-hidden="true">
                {project.quote.initials}
              </span>
              <span>
                <strong>{project.quote.name}</strong>
                <em>{project.quote.role}</em>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <nav className="case-next" aria-label="Next case study">
        <div className="container case-next__inner">
          <Link href="/work" className="text-link case-next__back">
            <ArrowLeft size={15} aria-hidden="true" strokeWidth={2} />
            All case studies
          </Link>
          <Link href={`/work/${nextProject.slug}`} className="case-next__link">
            <span className="case-next__meta">
              Next case · {nextProject.index} / {nextProject.client} — {nextProject.sector}
            </span>
            <span className="case-next__title">{nextProject.title}</span>
            <span className="case-next__arrow" aria-hidden="true">
              <ArrowUpRight size={22} strokeWidth={1.8} />
            </span>
          </Link>
        </div>
      </nav>

      <CtaBand
        eyebrow="Your build could be next"
        title={
          <>
            Bring us the problem that won&apos;t sit still
            <span className="dot-mark" aria-hidden="true" />
          </>
        }
        description="Tell us where it hurts and what better looks like. We'll come back with a straight read on scope, timeline, and budget within one business day."
        primaryLabel="Start a project"
        primaryHref="/contact"
        secondaryLabel="See pricing"
        secondaryHref="/pricing"
      />
    </div>
  );
}
