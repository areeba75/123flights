import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * prefers-reduced-motion, safe to use in RENDER output (5 Dec 2026). The server and the first client render both
 * see `false`, then React re-renders with the real value, so the HTML always hydrates.
 * framer-motion's useReducedMotion() returns the real value on the first client render, which made markup like
 * `{!reduce && <PauseButton />}` differ from the server HTML (React #418) and forced a full client re-render.
 * Use this hook whenever the value changes what is rendered; useReducedMotion() is fine inside effects/handlers.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
}
