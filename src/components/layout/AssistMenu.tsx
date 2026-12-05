"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ChevronDown, Headset } from "lucide-react";
import { cn } from "@/lib/utils";

export type AssistLink = { label: string; href: string; note: string };

/**
 * "Travel Assistance" dropdown in the top bar. Disclosure pattern (button + aria-expanded + list of links),
 * like the main mega menus: click / Enter / Space toggle, ArrowDown opens and focuses the first link,
 * Arrow keys move between links, Escape closes and returns focus, outside click and focus leaving close it.
 */
export default function AssistMenu({ links }: { links: AssistLink[] }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLAnchorElement | null)[]>([]);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const focusItem = (i: number) => items.current[(i + links.length) % links.length]?.focus();

  const onKeyDown = (e: KeyboardEvent) => {
    const current = items.current.findIndex((el) => el === document.activeElement);
    if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
      button.current?.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        requestAnimationFrame(() => focusItem(0));
      } else focusItem(current + 1);
    } else if (e.key === "ArrowUp" && open) {
      e.preventDefault();
      focusItem(current - 1);
    }
  };

  return (
    <div
      ref={root}
      className="relative"
      onKeyDown={onKeyDown}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-8 items-center gap-2 rounded-full px-2.5 font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-lime"
      >
        <Headset aria-hidden className="size-3.5 text-lime" />
        Travel Assistance
        <ChevronDown aria-hidden className={cn("size-3.5 text-white/60 transition-transform motion-reduce:transition-none", open && "rotate-180")} />
      </button>

      <div
        id={panelId}
        className={cn(
          "absolute right-0 top-full z-50 mt-1.5 w-64 origin-top-right rounded-2xl bg-white p-2 text-navy shadow-2xl shadow-navy/20 ring-1 ring-line transition-[opacity,transform] duration-150 motion-reduce:transition-none",
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
        )}
      >
        <ul>
          {links.map((l, i) => (
            <li key={l.href}>
              <Link
                ref={(el) => {
                  items.current[i] = el;
                }}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-accent-soft focus-visible:bg-accent-soft focus-visible:outline-none"
              >
                <span className="block text-sm font-semibold">{l.label}</span>
                <span className="block text-xs text-muted">{l.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
