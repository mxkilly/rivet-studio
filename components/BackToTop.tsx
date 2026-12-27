"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Floating "back to top" control. Fades in once the visitor scrolls past the
 * fold (with a little hysteresis so it doesn't flicker at the threshold) and
 * scrolls back to the page's top anchor — the sticky header.
 *
 * The control is wrapped in its own <aside> landmark so it never counts as
 * stray content outside a landmark (keeps the axe "region" rule clean).
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const SHOW_AFTER = 620;
    const HIDE_BEFORE = 440;
    const onScroll = () => {
      const y = window.scrollY;
      setVisible((prev) => (prev ? y > HIDE_BEFORE : y > SHOW_AFTER));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <aside className="back-to-top-dock">
      <a href="#top" className="back-to-top" aria-label="Back to top">
        <ArrowUp size={18} strokeWidth={1.8} aria-hidden="true" />
      </a>
    </aside>
  );
}