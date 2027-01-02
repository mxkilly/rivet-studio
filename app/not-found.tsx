import "../styles/light/not-found.css";
import "../styles/dark/not-found.css";

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That page isn't here. Head back to the homepage or explore services, selected work, and pricing.",
  robots: { index: false, follow: true },
};

const suggestions = [
  { label: "Services", href: "/services", note: "Websites, apps, commerce, automation" },
  { label: "Selected work", href: "/work", note: "Case studies and product builds" },
  { label: "How we work", href: "/process", note: "Four phases, no black boxes" },
  { label: "Pricing", href: "/pricing", note: "Fixed quotes from $4,800" },
];

export default function NotFound() {
  return (
    <main id="main" className="not-found" aria-labelledby="not-found-title">
      <div className="container not-found__inner">
        <div className="not-found__top">
          <p className="eyebrow">Error 404 / page missing</p>
          <p className="not-found__meta mono" aria-hidden="true">
            RVT-404 · No record on file
          </p>
        </div>

        <div className="not-found__grid">
          <h1 id="not-found-title" className="not-found__title">
            Nothing
            <br />
            riveted here<span className="dot-mark" aria-hidden="true" />
          </h1>

          <div className="not-found__copy">
            <p>
              That address doesn&apos;t match a page on this site. It may have moved, or the link that brought you
              here might have a typo. Nothing is broken — you&apos;re just one click from solid ground.
            </p>
            <div className="not-found__actions">
              <Link href="/" className="btn btn-primary btn-lg">
                Back to home
                <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
              </Link>
              <Link href="/contact" className="btn btn-outline btn-lg">
                Start a project
                <ArrowRight aria-hidden="true" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>

        <nav className="not-found__index" aria-label="Popular pages">
          {suggestions.map((item, index) => (
            <Link key={item.href} href={item.href} className="not-found__link">
              <span className="not-found__link-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="not-found__link-text">
                <strong>{item.label}</strong>
                <span>{item.note}</span>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" strokeWidth={1.8} className="not-found__link-arrow" />
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
