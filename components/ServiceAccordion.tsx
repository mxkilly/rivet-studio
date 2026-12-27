"use client";

import "../styles/light/service-accordion.css";
import "../styles/dark/service-accordion.css";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { services, type Service } from "@/lib/services";

const ctas: Record<string, { label: string; type: string }> = {
  websites: { label: "Scope a website", type: "website" },
  "web-apps": { label: "Scope a web app", type: "web-app" },
  "e-commerce": { label: "Scope a store", type: "ecommerce" },
  "mobile-apps": { label: "Scope a mobile app", type: "mobile" },
  "ai-automation": { label: "Scope an automation", type: "automation" },
  "care-growth": { label: "Talk about a care plan", type: "not-sure" },
};

const relatedWork: Record<string, { slug: string; label: string }> = {
  "web-apps": { slug: "harbor-health", label: "Harbor Health" },
  "e-commerce": { slug: "cedar-and-stone", label: "Cedar & Stone" },
  "ai-automation": { slug: "northline-ops", label: "Northline Ops" },
};

type ServiceAccordionProps = {
  defaultOpen?: string[];
  /** slug → "investment from" figure from the content store; falls back to static values. */
  prices?: Record<string, string>;
};

export function ServiceAccordion({ defaultOpen = ["websites"], prices }: ServiceAccordionProps) {
  const [openSlugs, setOpenSlugs] = useState<Set<string>>(() => new Set(defaultOpen));

  useEffect(() => {
    const openFromHash = () => {
      const hash = decodeURIComponent(window.location.hash.replace("#", ""));
      if (!hash || !services.some((service) => service.slug === hash)) return;
      setOpenSlugs((previous) => {
        if (previous.has(hash)) return previous;
        const next = new Set(previous);
        next.add(hash);
        return next;
      });
      window.requestAnimationFrame(() => {
        const target = document.getElementById(hash);
        if (!target) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      });
    };

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const toggle = (slug: string) => {
    setOpenSlugs((previous) => {
      const next = new Set(previous);
      if (next.has(slug)) {
        next.delete(slug);
      } else {
        next.add(slug);
      }
      return next;
    });
  };

  return (
    <div className="service-list">
      {services.map((service) => (
        <ServiceRow
          key={service.slug}
          service={service}
          priceFrom={prices?.[service.slug] ?? service.priceFrom}
          open={openSlugs.has(service.slug)}
          onToggle={() => toggle(service.slug)}
        />
      ))}
    </div>
  );
}

function ServiceRow({
  service,
  priceFrom,
  open,
  onToggle,
}: {
  service: Service;
  priceFrom: string;
  open: boolean;
  onToggle: () => void;
}) {
  const cta = ctas[service.slug] ?? { label: `Scope ${service.name.toLowerCase()}`, type: "not-sure" };
  const related = relatedWork[service.slug];
  const triggerId = `service-trigger-${service.slug}`;
  const panelId = `service-panel-${service.slug}`;

  return (
    <article id={service.slug} className={`service-row${open ? " is-open" : ""}`}>
      <h3 className="service-row__heading">
        <button
          type="button"
          id={triggerId}
          className="service-row__trigger"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="service-row__index" aria-hidden="true">
            {service.index}
          </span>
          <span className="service-row__name">{service.name}</span>
          <span className="service-row__tagline">{service.tagline}</span>
          <span className="service-row__timeline">{service.timeline}</span>
          <span className="service-row__toggle" aria-hidden="true" />
        </button>
      </h3>

      <div
        id={panelId}
        className="service-panel"
        role="region"
        aria-labelledby={triggerId}
        inert={open ? undefined : true}
      >
        <div className="service-panel__clip">
          <div className="service-panel__inner">
            <div className="service-panel__copy">
              <p className="service-panel__description">{service.description}</p>
              <p className="service-panel__fit">
                <span className="mono">Good fit</span>
                {service.goodFor}
              </p>

              <div className="service-panel__deliverables">
                <p className="eyebrow eyebrow--muted">What you get</p>
                <ul>
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <Check size={15} aria-hidden="true" strokeWidth={2.2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="service-panel__aside" aria-label={`${service.name} at a glance`}>
              <dl className="service-panel__facts">
                <div>
                  <dt>Typical timeline</dt>
                  <dd>{service.timeline}</dd>
                </div>
                <div>
                  <dt>Investment from</dt>
                  <dd>{priceFrom}</dd>
                </div>
              </dl>

              <div className="service-panel__stack">
                <p className="mono">Tools &amp; stack</p>
                <ul>
                  {service.stack.map((item) => (
                    <li key={item} className="tag tag--plain">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="service-panel__actions">
                <Link href={`/contact?type=${cta.type}&service=${service.slug}`} className="btn btn-primary">
                  {cta.label}
                  <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
                </Link>
                {related ? (
                  <Link href={`/work/${related.slug}`} className="service-panel__related">
                    Read the {related.label} case study
                  </Link>
                ) : (
                  <Link href="/pricing" className="service-panel__related">
                    See how projects are priced
                  </Link>
                )}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </article>
  );
}
