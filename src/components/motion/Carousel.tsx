"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Swipeable card row: native scroll-snap (touch, trackpad, keyboard via focus) plus arrow buttons
 * and gentle auto-advance. Auto-advance only runs while the carousel is on screen, stops for good
 * once the visitor interacts, pauses on hover/focus, and is off for prefers-reduced-motion.
 * Children are server-rendered cards; each is wrapped in an <li>.
 */
export default function Carousel({
  label,
  children,
  autoPlayMs = 5000,
  itemClassName = "w-[85%] sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)] xl:w-[calc(25%-0.9375rem)]",
  trackClassName,
}: {
  label: string;
  children: React.ReactNode;
  autoPlayMs?: number;
  itemClassName?: string;
  /** Extra classes for the scrolling <ul> (e.g. turn it into a static row at md+). */
  trackClassName?: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const [inView, setInView] = useState(false);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      const el = track.current;
      const first = el?.firstElementChild as HTMLElement | null;
      if (!el) return;
      const gap = parseFloat(getComputedStyle(el).columnGap || "0");
      el.scrollBy({ left: dir * ((first?.offsetWidth ?? el.clientWidth) + gap), behavior: reduce ? "auto" : "smooth" });
    },
    [reduce],
  );

  // Arrow state tracks size changes (ResizeObserver fires once on observe, too).
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || interacted || hovering || !inView || !autoPlayMs) return;
    const t = setInterval(() => {
      const el = track.current;
      if (!el || document.visibilityState !== "visible" || el.scrollWidth <= el.clientWidth) return;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: "smooth" });
      else step(1);
    }, autoPlayMs);
    return () => clearInterval(t);
  }, [reduce, interacted, hovering, inView, autoPlayMs, step]);

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-navy transition-colors hover:border-navy disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setInteracted(true)}
      onPointerDown={() => setInteracted(true)}
      onWheel={() => setInteracted(true)}
    >
      <ul
        ref={track}
        onScroll={measure}
        // `relative`: absolutely positioned descendants (e.g. sr-only labels) must be clipped by this
        // scroller; otherwise off-screen cards widen the whole page (horizontal scrollbar).
        className={cn(
          "relative -mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-3 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          trackClassName,
        )}
      >
        {Children.map(children, (child) => (
          <li className={cn("flex shrink-0 snap-start", itemClassName)}>{child}</li>
        ))}
      </ul>

      {!(atStart && atEnd) && (
        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-sm text-muted sm:hidden">Swipe to see more</p>
          <div className="ml-auto flex gap-2">
            <button type="button" aria-label="Previous" disabled={atStart} onClick={() => (setInteracted(true), step(-1))} className={arrow}>
              <ChevronLeft size={20} aria-hidden />
            </button>
            <button type="button" aria-label="Next" disabled={atEnd} onClick={() => (setInteracted(true), step(1))} className={arrow}>
              <ChevronRight size={20} aria-hidden />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
