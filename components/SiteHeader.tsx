"use client";

import "../styles/light/site-header.css";
import "../styles/dark/site-header.css";

import { useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { mainNav, serviceNav, siteConfig } from "@/lib/site";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

type SiteHeaderProps = {
  availability: string;
  slots: string;
  location: string;
  responseTime: string;
};

export function SiteHeader({ availability, slots, location, responseTime }: SiteHeaderProps) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const openMenu = useCallback(() => {
    dialogRef.current?.showModal();
  }, []);

  const closeMenu = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleBackdrop = (event: MouseEvent) => {
      if (event.target === dialog) closeMenu();
    };
    dialog.addEventListener("click", handleBackdrop);
    return () => dialog.removeEventListener("click", handleBackdrop);
  }, [closeMenu]);

  return (
    <header className="site-header" id="top">
      <div className="status-bar on-dark theme-carbon">
        <div className="container status-bar__inner">
          <p className="status-bar__primary">
            <span className="live-dot live-dot--bright" aria-hidden="true" />
            <span>
              {availability} <span className="status-bar__sep">/</span> {slots}
            </span>
          </p>
          <p className="status-bar__meta">
            {location}
            <span aria-hidden="true">·</span>
            Replies {responseTime}
          </p>
        </div>
      </div>

      <div className="site-header__bar">
        <div className="container site-header__inner">
          <Logo />

          <div className="site-header__right">
            <nav className="site-nav" aria-label="Primary">
              <ul className="site-nav__list">
                {mainNav.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`site-nav__link${active ? " is-active" : ""}`}
                        aria-current={active ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link href="/contact" className="btn btn-primary btn-sm site-nav__cta">
                Start a project
                <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
              </Link>
            </nav>

            <div className="site-header__actions">
              <ThemeToggle />
              <button
                ref={menuButtonRef}
                type="button"
                className="menu-toggle"
                onClick={openMenu}
                aria-haspopup="dialog"
                aria-label="Open menu"
              >
                <span>Menu</span>
                <Menu size={20} aria-hidden="true" strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <dialog ref={dialogRef} className="mobile-menu on-dark theme-carbon" aria-label="Site menu">
        <div className="mobile-menu__inner">
          <div className="mobile-menu__top">
            <Logo variant="light" />
            <div className="mobile-menu__top-actions">
              <ThemeToggle onDark />
              <button type="button" className="mobile-menu__close" onClick={closeMenu}>
                <span>Close</span>
                <X size={20} aria-hidden="true" strokeWidth={1.8} />
              </button>
            </div>
          </div>

          <nav className="mobile-menu__nav" aria-label="Mobile primary">
            <ul>
              <li>
                <Link href="/" className={pathname === "/" ? "is-active" : undefined} onClick={closeMenu}>
                  <span className="mobile-menu__index">00</span>
                  Home
                  <ArrowRight size={22} aria-hidden="true" />
                </Link>
              </li>
              {mainNav.map((item, index) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={isActive(pathname, item.href) ? "is-active" : undefined}
                    onClick={closeMenu}
                  >
                    <span className="mobile-menu__index">0{index + 1}</span>
                    {item.label}
                    <ArrowRight size={22} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-menu__services">
            <p className="mobile-menu__label">Services</p>
            <ul>
              {serviceNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={closeMenu}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mobile-menu__foot">
            <Link href="/contact" className="btn btn-on-dark btn-lg btn-block" onClick={closeMenu}>
              Start a project
              <ArrowUpRight className="icon-arrow" aria-hidden="true" strokeWidth={2.2} />
            </Link>
            <div className="mobile-menu__meta">
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <span>{availability}</span>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
