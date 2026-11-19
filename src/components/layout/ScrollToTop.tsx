"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

const R = 26; // ring radius in the 56×56 SVG
const C = 2 * Math.PI * R;

/**
 * Bottom-right "back to top" button with a ring that fills as the page scrolls.
 * - Appears after the first screen; hidden near the very top.
 * - The ring is updated directly on the SVG (one rAF per frame), so scrolling never re-renders React.
 * - Smooth scroll, or instant for prefers-reduced-motion. Animates transform/opacity only.
 * - Sits above the flight-details mobile quote bar (see `.scroll-top` in globals.css).
 */
export default function ScrollToTop() {
  const ring = useRef<SVGCircleElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      ring.current?.style.setProperty("stroke-dashoffset", String(C * (1 - progress)));
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cn(
        "scroll-top group fixed bottom-5 right-5 z-30 flex size-14 items-center justify-center rounded-full bg-white/80 shadow-lg shadow-navy/15 backdrop-blur transition-[opacity,transform] duration-300 sm:bottom-8 sm:right-8",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      {/* Progress ring: pale track + blue arc that fills with scroll, starting at 12 o'clock. */}
      <svg aria-hidden viewBox="0 0 56 56" className="absolute inset-0 size-full -rotate-90">
        <circle cx="28" cy="28" r={R} fill="none" strokeWidth="3" className="stroke-accent-soft" />
        <circle
          ref={ring}
          cx="28"
          cy="28"
          r={R}
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C}
          className="stroke-primary"
        />
      </svg>
      <span className="relative flex size-11 items-center justify-center rounded-full bg-primary text-white transition-colors group-hover:bg-primary-strong">
        <ArrowUp aria-hidden className="size-5 transition-transform group-hover:-translate-y-0.5" />
      </span>
    </button>
  );
}
