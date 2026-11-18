"use client";

import { m, type Variants } from "framer-motion";

/*
 * Small client leaves that animate server-rendered children into view.
 * Transform + opacity only (CLAUDE.md). Never wrap the hero H1 or the search form — they are LCP.
 */

const ease = [0.22, 1, 0.36, 1] as const;

type Direction = "up" | "left" | "right";
const offset: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 28 },
  left: { x: -32 },
  right: { x: 32 },
};

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, ...offset[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </m.div>
  );
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

/** Staggered list: use <StaggerList as="ul"> with <StaggerItem> children (rendered as <li>). */
export function StaggerList({
  children,
  className,
  as = "ul",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "ul" | "ol";
}) {
  const Tag = as === "ol" ? m.ol : m.ul;
  return (
    <Tag className={className} variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  lift = false,
}: {
  children: React.ReactNode;
  className?: string;
  /** Gentle hover lift for cards. */
  lift?: boolean;
}) {
  return (
    <m.li
      className={className}
      variants={item}
      whileHover={lift ? { y: -6, transition: { duration: 0.25, ease } } : undefined}
    >
      {children}
    </m.li>
  );
}
