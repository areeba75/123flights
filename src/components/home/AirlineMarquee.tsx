"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import type { AirlineLogo } from "@/data/airlines";

type Item = { name: string; logo: AirlineLogo; /** Airline guide page, when we have one. */ href?: string };

/** Logo box inside the tile, in rem (scales with the 80% desktop root size). */
const MAX_W = 10.5;
const MAX_H = 3.5;
/** Same visual area for every logo, so wide wordmarks and tall emblems look equally weighted. */
const AREA = 15;

function logoBox({ width, height }: AirlineLogo) {
  const ratio = width / height;
  let h = Math.min(MAX_H, Math.sqrt(AREA / ratio));
  let w = h * ratio;
  if (w > MAX_W) {
    w = MAX_W;
    h = w / ratio;
  }
  return { width: `${w.toFixed(2)}rem`, height: `${h.toFixed(2)}rem` };
}

/** `hidden`: the duplicate loop copy, so its links stay out of the tab order. */
function Tile({ item, hidden = false }: { item: Item; hidden?: boolean }) {
  const logo = (
    <Image
      src={item.logo.src}
      alt={hidden ? "" : item.href ? `${item.name} flights guide` : item.name}
      width={item.logo.width}
      height={item.logo.height}
      sizes="200px"
      style={logoBox(item.logo)}
      className="object-contain"
    />
  );
  const box = "flex h-24 w-56 items-center justify-center rounded-2xl border border-line bg-white px-6 shadow-sm transition-shadow hover:shadow-md";
  return (
    <li className="mr-4 shrink-0">
      {item.href ? (
        <Link href={item.href} tabIndex={hidden ? -1 : undefined} className={`${box} hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}>
          {logo}
        </Link>
      ) : (
        <div className={box}>{logo}</div>
      )}
    </li>
  );
}

/**
 * Horizontally scrolling airline logo banner (CSS animation, transform only; see `.marquee` in globals.css).
 * The list is rendered twice so the loop is seamless; the copy is hidden from assistive tech.
 * Pauses on hover and keyboard focus, has a visible pause button (WCAG 2.2.2), and is static for
 * prefers-reduced-motion.
 */
export default function AirlineMarquee({ items, label }: { items: Item[]; label: string }) {
  const [paused, setPaused] = useState(false);
  // Long enough to read: roughly 3.5 seconds per tile.
  const duration = `${Math.max(24, Math.round(items.length * 3.5))}s`;

  return (
    <div>
      <div
        className="marquee relative overflow-hidden py-2"
        data-paused={paused}
        style={{ ["--marquee-duration" as string]: duration }}
        role="region"
        aria-label={label}
      >
        <div className="marquee-track flex w-max">
          <ul className="flex">
            {items.map((it) => (
              <Tile key={it.name} item={it} />
            ))}
          </ul>
          <ul aria-hidden className="marquee-dupe flex">
            {items.map((it) => (
              <Tile key={it.name} item={it} hidden />
            ))}
          </ul>
        </div>
      </div>
      <div className="marquee-controls mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-navy hover:bg-mist"
        >
          {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
          {paused ? "Play" : "Pause"} airline banner
        </button>
      </div>
    </div>
  );
}
