"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";

type RevealVariant = "up" | "left" | "right" | "scale" | "fade";
type RevealDirection = "down" | "up";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
  /** Flavour of the settle: vertical lift, horizontal slide, scale, or fade. */
  variant?: RevealVariant;
};

/**
 * One shared scroll listener feeds every Reveal on the page, so we never attach
 * dozens of scroll handlers. Direction only flips on real movement (>3px) to
 * avoid jitter right at the viewport edges.
 */
let scrollDirection: RevealDirection = "down";
let lastScrollY = 0;
let scrollWatcherAttached = false;

function ensureScrollWatcher() {
  if (scrollWatcherAttached || typeof window === "undefined") return;
  scrollWatcherAttached = true;
  lastScrollY = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (Math.abs(y - lastScrollY) < 3) return;
      scrollDirection = y > lastScrollY ? "down" : "up";
      lastScrollY = y;
    },
    { passive: true },
  );
}

/**
 * Reveals content as it scrolls into view — and again whenever it re-enters,
 * whether you are travelling down (content lifts up from below) or up (content
 * drops in from above), so the two directions read differently. Elements that
 * are already on screen at load are left untouched to avoid a flash, and
 * everything stays fully visible without JS or for users who prefer reduced
 * motion.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
  variant = "up",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);
  const [direction, setDirection] = useState<RevealDirection | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    // Already on screen at load: leave it alone so there is no flash.
    if (rect.top < window.innerHeight * 0.92) return;

    ensureScrollWatcher();
    setArmed(true);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            // Entering the viewport: settle in from whichever way we are moving.
            setDirection(scrollDirection);
            setShown(true);
          } else {
            // Fully out of view: reset so the next entry re-animates.
            setShown(false);
            setDirection(null);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const classes =
    `reveal reveal--${variant}` +
    (armed ? " is-armed" : "") +
    (shown ? " is-visible" : "") +
    (direction ? ` reveal--dir-${direction}` : "") +
    (className ? ` ${className}` : "");
  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;

  if (as === "li") {
    return (
      <li ref={ref as RefObject<HTMLLIElement | null>} className={classes} style={style}>
        {children}
      </li>
    );
  }

  return (
    <div ref={ref as RefObject<HTMLDivElement | null>} className={classes} style={style}>
      {children}
    </div>
  );
}