"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import OpenQuoteButton from "./OpenQuoteButton";
import "./trip-reasons.css";

export type TripReason = { title: string; text: string; image: string };

export default function TripReasons({ items, href }: { items: TripReason[]; href?: string }) {
  const [selected, setSelected] = useState(0);
  const id = useId();
  return (
    <div className="trip-panels">
      {items.map(({ title, image, text }, index) => {
        const active = index === selected;
        const panel = id + index;
        return (
          <article key={title} className="trip-panel" data-open={active}>
            <Image src={image} alt="" fill unoptimized loading="eager" fetchPriority="low" className="object-cover" />
            <h3>
              <button type="button" aria-expanded={active} aria-controls={panel} onClick={() => setSelected(index)}>
                <span>{title}</span>
                {!active && <Plus aria-hidden className="size-5 shrink-0" />}
              </button>
            </h3>
            <div id={panel} hidden={!active} className="trip-copy">
              <p>{text}</p>
              {href ? (
                <Link href={href}>Plan this trip <ArrowRight aria-hidden className="size-4" /></Link>
              ) : (
                <OpenQuoteButton prefill={{ notes: title }}>Plan this trip</OpenQuoteButton>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
