"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/** Reveal below-the-fold content without changing the server-rendered layout or visibility. */
export default function CountryPageMotion({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) {
  const main = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (!main.current || reduce || typeof IntersectionObserver === "undefined") return;

    const animations = new Set<Animation>();
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (target.contains(document.activeElement)) continue;

        const animation = target.animate(
          [{ transform: "translateY(6px)" }, { transform: "translateY(0)" }],
          { duration: 200, easing: "ease-out" },
        );
        animations.add(animation);
        animation.onfinish = () => { animations.delete(animation); };
      }
    });

    for (const target of main.current.querySelectorAll("[data-country-reveal]")) {
      if (target.getBoundingClientRect().top >= window.innerHeight) observer.observe(target);
    }

    return () => {
      observer.disconnect();
      for (const animation of animations) animation.cancel();
    };
  }, [reduce]);

  return <main ref={main} className={className}>{children}</main>;
}
