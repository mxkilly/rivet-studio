import "../styles/light/page-intro.css";
import "../styles/dark/page-intro.css";

import Link from "next/link";
import type { ReactNode } from "react";

export type Crumb = {
  label: string;
  href?: string;
};

type PageIntroProps = {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  meta?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
};

export function PageIntro({ eyebrow, title, lead, meta, crumbs, children }: PageIntroProps) {
  return (
    <section className="page-intro">
      <div className="container">
        <div className="page-intro__top">
          {crumbs && crumbs.length > 0 ? (
            <nav aria-label="Breadcrumb" className="breadcrumb">
              {crumbs.map((crumb, index) => (
                <span key={`${crumb.label}-${index}`} className="breadcrumb__item">
                  {index > 0 && (
                    <span className="breadcrumb__sep" aria-hidden="true">
                      /
                    </span>
                  )}
                  {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
                </span>
              ))}
            </nav>
          ) : (
            <p className="eyebrow">{eyebrow}</p>
          )}
          {meta ? <p className="page-intro__meta mono">{meta}</p> : null}
        </div>

        <div className="page-intro__grid">
          <h1 className="page-intro__title">{title}</h1>
          <div className="page-intro__aside">
            <p>{lead}</p>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
