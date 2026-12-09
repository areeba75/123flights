"use client";

import Link from "next/link";
import { useEffect, useState, type FocusEvent } from "react";
import { AnimatePresence, m } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { ArrowRight, Pause, Play, Plane } from "lucide-react";
import { routes } from "@/config/site";
import type { PopularRoute } from "@/data/home";
import { cn } from "@/lib/utils";

/**
 * "The Journey Home" signature: giant airport codes (LHR ✈ LOS) that cycle through our routes,
 * like a departures board. Moved out of the hero to keep the hero light.
 * Rotation pauses on hover/focus/hidden tab and via the pause button (WCAG 2.2.2), and never
 * auto-plays for prefers-reduced-motion. Animates transform/opacity only.
 */
export default function RouteBoard({ items, interval = 4000 }: { items: PopularRoute[]; interval?: number }) {
  // Hydration-safe (renders the pause button conditionally): see src/lib/use-prefers-reduced-motion.ts.
  const reduce = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const autoplay = items.length > 1 && !reduce && !paused && !hovering && !focused;
  const r = items[active];

  useEffect(() => {
    if (!autoplay) return;
    const t = setInterval(() => {
      if (document.visibilityState === "visible") setActive((i) => (i + 1) % items.length);
    }, interval);
    return () => clearInterval(t);
  }, [autoplay, interval, items.length]);

  const onBlur = (e: FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
  };

  // Swaps a value with a short vertical slide, like a flip board.
  const flip = (key: string, content: React.ReactNode, className?: string) => (
    <span className={cn("relative inline-flex overflow-hidden", className)}>
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={key}
          className="inline-block"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {content}
        </m.span>
      </AnimatePresence>
    </span>
  );

  return (
    <section
      aria-labelledby="route-board-title"
      className="relative isolate overflow-hidden bg-accent-soft/60 py-14 text-navy sm:py-20"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={onBlur}
    >
      <span aria-hidden className="absolute -left-40 top-1/2 -z-10 size-112 -translate-y-1/2 rounded-full bg-white/80 blur-3xl" />
      <span aria-hidden className="absolute -right-40 -top-20 -z-10 size-112 rounded-full bg-primary/10 blur-3xl" />

      <div className="container-site">
        <div className="flex items-center justify-between gap-4">
          <h2 id="route-board-title" className="text-sm font-semibold uppercase tracking-[0.16em] text-primary-strong">
            Flights from London to Africa
          </h2>
          {items.length > 1 && (
            <div className="flex shrink-0 items-center" role="group" aria-label="Routes">
              {items.map((it, i) => (
                <button
                  key={it.id}
                  type="button"
                  aria-label={`Show ${it.from.city} to ${it.to.city}`}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  // w-8 from sm: ≥ 24 px hit area even at the desktop 80% scale (WCAG 2.5.8); the visible bar is unchanged.
                  className="flex h-11 w-6 items-center justify-center sm:w-8"
                >
                  <span
                    className={cn(
                      "block h-1.5 w-5 origin-center rounded-full transition-transform duration-300",
                      i === active ? "scale-x-100 bg-primary" : "scale-x-[0.3] bg-navy/30",
                    )}
                  />
                </button>
              ))}
              {!reduce && (
                <button
                  type="button"
                  aria-label={paused ? "Play routes" : "Pause routes"}
                  onClick={() => setPaused((p) => !p)}
                  className="ml-1 flex size-11 items-center justify-center rounded-full hover:bg-white/70"
                >
                  {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Giant codes. Decorative; the sr-only line and the CTA carry the meaning. */}
        <div aria-hidden className="mt-6 flex items-center gap-3 font-display text-6xl leading-none sm:gap-5 sm:text-8xl lg:text-9xl">
          {flip(`from-${r.from.code}`, r.from.code)}
          <span className="relative flex h-8 flex-1 items-center overflow-hidden">
            <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-navy/25" />
            <span className="route-fly absolute inset-0 flex items-center">
              <Plane className="size-6 fill-primary text-primary sm:size-9" />
            </span>
          </span>
          {flip(`to-${r.to.code}`, r.to.code)}
        </div>
        <div aria-hidden className="mt-3 flex justify-between gap-4 text-sm text-muted sm:text-base">
          {flip(`fromc-${r.id}`, r.from.city)}
          {flip(`toc-${r.id}`, `${r.to.city}, ${r.to.country}`, "text-right")}
        </div>
        <p className="sr-only" aria-live="polite">
          {r.from.city} to {r.to.city}, {r.to.country}
        </p>

        <div className="mt-10 flex flex-col items-start gap-4 border-t border-navy/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-base text-muted">{r.note}</p>
          <Link
            href={`${routes.quote}?route=${r.id}`}
            className="group inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white transition-colors hover:bg-primary-strong"
          >
            Get a quote: {r.from.city} to {r.to.city}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
