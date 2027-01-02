import "../styles/light/site-footer.css";
import "../styles/dark/site-footer.css";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { getContent } from "@/lib/content";
import { footerNav, legalNav, serviceNav, siteConfig } from "@/lib/site";

export async function SiteFooter() {
  const content = await getContent();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer on-dark theme-carbon">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Logo variant="light" />
            <p className="site-footer__pitch">
              A senior product studio. We design, build, and care for websites, software, stores, and AI
              workflows — built to hold.
            </p>
            <a className="site-footer__email" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
              <ArrowUpRight size={18} aria-hidden="true" strokeWidth={1.8} />
            </a>
            <p className="site-footer__status">
              <span className="live-dot live-dot--bright" aria-hidden="true" />
              {content.availability.booking} · {content.availability.slots}
            </p>
            <ThemeToggle className="site-footer__theme-toggle" />
          </div>

          <nav className="site-footer__col" aria-label="Explore">
            <h2 className="site-footer__heading">Explore</h2>
            <ul>
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="site-footer__col" aria-label="Services">
            <h2 className="site-footer__heading">Services</h2>
            <ul>
              {serviceNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col site-footer__col--meta">
            <h2 className="site-footer__heading">Studio</h2>
            <dl className="site-footer__facts">
              <div>
                <dt>Based</dt>
                <dd>{content.availability.location}</dd>
              </div>
              <div>
                <dt>Reply time</dt>
                <dd>{content.availability.responseTime}</dd>
              </div>
              <div>
                <dt>Working since</dt>
                <dd>{siteConfig.founded}</dd>
              </div>
            </dl>
            <div className="site-footer__legal">
              {legalNav.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {year} {siteConfig.name} {siteConfig.brandLine}. All rights reserved.</p>
          <p className="site-footer__colophon">Set in Geist, Archivo &amp; Geist Mono · An {siteConfig.parent} studio</p>
        </div>
      </div>

      <div className="site-footer__masthead" aria-hidden="true">
        <div className="container">
          <span>
            Rivet Studio<span className="site-footer__masthead-dot">.</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
