"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

/**
 * Loads framer-motion's small DOM feature set once for the whole app (use `m.*`, never
 * `motion.*`, so the full bundle isn't pulled in — `strict` enforces this).
 * `reducedMotion="user"` turns off transform animations for prefers-reduced-motion users.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
