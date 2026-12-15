"use client";

import { m } from "framer-motion";
import { ClipboardList, Plane, Search, Send } from "lucide-react";

/*
 * Small animated leaves for the travel-purpose pages (/flights-for/[purpose]). Transform + opacity only; the app's
 * MotionConfig (reducedMotion="user") turns the transforms off for prefers-reduced-motion visitors.
 */

const ease = [0.22, 1, 0.36, 1] as const;

/** Decorative plane that drifts gently. aria-hidden. */
export function FloatingPlane({ className }: { className?: string }) {
  return (
    <m.span
      aria-hidden
      className={className}
      animate={{ y: [0, -10, 0], rotate: [-12, -8, -12] }}
      transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
    >
      <Plane className="size-full" />
    </m.span>
  );
}

const steps = [
  { icon: Send, title: "Send your plans", text: "Route, dates, travellers." },
  { icon: Search, title: "We compare", text: "Our UK team checks options." },
  { icon: ClipboardList, title: "Get your quote", text: "Free, no obligation." },
];

/** Three steps joined by a line that draws itself as it scrolls into view; each icon pops in turn. */
export function PurposeSteps() {
  return (
    <m.ol
      className="relative grid gap-8 md:grid-cols-3 md:gap-6"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.35 } } }}
    >
      {/* Connector (desktop): runs through the icon centres. */}
      <span aria-hidden className="absolute left-[16.6%] right-[16.6%] top-8 hidden h-0.5 bg-line md:block" />
      <m.span
        aria-hidden
        className="absolute left-[16.6%] right-[16.6%] top-8 hidden h-0.5 origin-left bg-gradient-to-r from-primary to-green md:block"
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.2, ease, delay: 0.2 } } }}
      />
      {steps.map((s, i) => (
        <m.li
          key={s.title}
          className="relative flex flex-col items-center text-center"
          variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
        >
          <span className="relative flex size-16 items-center justify-center rounded-full bg-white text-primary shadow-lg shadow-primary/20 ring-4 ring-accent-soft">
            <s.icon aria-hidden className="size-7" />
            <span className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">{i + 1}</span>
          </span>
          <h3 className="mt-4 font-display text-xl text-navy">{s.title}</h3>
          <p className="mt-1 text-sm text-muted">{s.text}</p>
        </m.li>
      ))}
    </m.ol>
  );
}
