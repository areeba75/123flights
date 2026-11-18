"use client";

import { m } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/** Slow "settle" zoom on the hero photo. Scale only — the image is painted immediately. */
export function HeroBackdrop({ children }: { children: React.ReactNode }) {
  return (
    <m.div
      aria-hidden
      className="absolute inset-0 -z-20"
      initial={{ scale: 1.1 }}
      animate={{ scale: 1 }}
      transition={{ duration: 2.4, ease: "easeOut" }}
    >
      {children}
    </m.div>
  );
}

/**
 * Giant airport codes sliding in from each side. Transform only (no opacity), so the text
 * is visible on first paint and never delays LCP.
 */
export function RouteCode({ children, from }: { children: React.ReactNode; from: "left" | "right" }) {
  return (
    <m.span
      className="inline-block"
      initial={{ x: from === "left" ? -60 : 60 }}
      animate={{ x: 0 }}
      transition={{ duration: 1.1, ease }}
    >
      {children}
    </m.span>
  );
}
