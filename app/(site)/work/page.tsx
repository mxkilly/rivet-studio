import "@/styles/light/work.css";
import "@/styles/dark/work.css";

import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand } from "@/components/CtaBand";
import { PageIntro } from "@/components/PageIntro";
import { ProjectRow } from "@/components/ProjectRow";
import { Reveal } from "@/components/Reveal";
import { getContent, getWorks } from "@/lib/content";
import { ogImage } from "@/lib/metadata";
import { categoryFilters } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Selected work",
  description:
    "Case studies from Rivet Studio: a care platform for 40 clinicians, a creator payouts ledger, a headless furniture storefront, and a field-ops dispatch tool. Real interfaces, real numbers.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Selected work — Rivet Studio",
    description:
      "A care platform, a creator payouts ledger, a headless storefront, and a field-ops dispatch tool. See what we built and what it moved.",
    url: "/work",
    images: [ogImage],
  },
};

type WorkPageProps = {
  searchParams: Promise<{ focus?: string | string[] }>;
};

function resolveFocus(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return "all";
  return categoryFilters.some((filter) => filter.value === raw) ? raw : "all";
}

export default async function WorkPage({ searchParams }: WorkPageProps) {
  const params = await searchParams;
  const focus = resolveFocus(params.focus);
  const content = await getContent();
  const works = getWorks(content);
  const filtered = focus === "all" ? works : works.filter((project) => project.categories.includes(focus as never));

  const countFor = (value: string) =>
    value === "all" ? works.length : works.filter((project) => project.categories.includes(value as never)).length;

  return (
    <>
      <PageIntro
        eyebrow="Selected work"
        crumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
        meta={`${String(works.length).padStart(2, "0")} case studies · 2025–2026`}
        title={
          <>
            Proof, in working
            <br />
            software.
          </>
        }
        lead="Every build on this page shipped to real users and was measured after launch. Filter by the kind of problem you're bringing us — or read them all."
      />

      <section className="section section--paper work-index" aria-labelledby="work-index-title">
        <div className="container">
          <h2 id="work-index-title" className="sr-only">
            Case studies
          </h2>

          <nav className="work-filter" aria-label="Filter case studies by type">
            <ul className="work-filter__tabs">
              {categoryFilters.map((filter) => {
                const active = focus === filter.value;
                const href = filter.value === "all" ? "/work" : `/work?focus=${filter.value}`;
                return (
                  <li key={filter.value}>
                    <Link
                      href={href}
                      scroll={false}
                      className={`work-filter__tab${active ? " is-active" : ""}`}
                      aria-current={active ? "true" : undefined}
                    >
                      {filter.label}
                      <span aria-hidden="true">{String(countFor(filter.value)).padStart(2, "0")}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <p className="work-filter__status" aria-live="polite">
              Showing {String(filtered.length).padStart(2, "0")} of {String(works.length).padStart(2, "0")} builds
            </p>
          </nav>

          <div className="work-list">
            {filtered.map((project, index) => (
              <Reveal key={project.slug} variant={index % 2 === 0 ? "left" : "right"}>
                <ProjectRow project={project} reverse={index % 2 === 1} headingLevel="h3" />
              </Reveal>
            ))}
          </div>

          <div className="work-index__note">
            <p>
              <span className="mono">A note on numbers</span>
              Metrics are measured against the client&apos;s own pre-launch baseline, 90 days after go-live. Names,
              logos, and quotes are sample launch content for this studio concept.
            </p>
            <Link href="/contact" className="text-link">
              Have a similar problem?
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Your build could be next"
        title={
          <>
            Bring us the problem that won&apos;t sit still
            <span className="dot-mark" aria-hidden="true" />
          </>
        }
        description="Whether it's a creaking platform, a store that underperforms, or an idea still on one slide — tell us where it hurts and we'll map the shortest route to working software."
        primaryLabel="Start a project"
        primaryHref="/contact"
        secondaryLabel="Explore services"
        secondaryHref="/services"
      />
    </>
  );
}
