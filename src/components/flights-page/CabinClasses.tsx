import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import { routes } from "@/config/site";
import { cabinCards } from "@/data/flights-page";
import type { Cabin } from "@/data/offers";
import OpenQuoteButton from "@/components/flight-details/OpenQuoteButton";
import { cn } from "@/lib/utils";

/**
 * "Ticket types": one photo card per cabin, each opening the quote form with that cabin chosen.
 * No prices here (a price would need the from-price / per person line, rule 1).
 * The "Space" meter is a relative guide (economy → first), not a measurement.
 */
export default function CabinClasses({
  eyebrow = "Ticket types",
  title = "Choose how you fly",
  intro = "Tell us your cabin and we'll compare it across airlines for your dates.",
  exclude,
  inline = false,
  showAction = true,
  className = "bg-mist",
}: {
  eyebrow?: string;
  title?: string;
  intro?: string;
  /** Hide one cabin (e.g. the cabin of the fare being viewed). */
  exclude?: Cabin;
  inline?: boolean;
  showAction?: boolean;
  className?: string;
}) {
  // Keep each card's position on the "Space" meter even when one cabin is hidden.
  const cards = cabinCards.map((c, i) => ({ ...c, level: i })).filter((c) => c.cabin !== exclude);
  return (
    <section aria-labelledby="cabins-title" className={cn("py-14 sm:py-20", className)}>
      <div className="container-site">
        <SectionHeading
          id="cabins-title"
          eyebrow={eyebrow}
          title={title}
          intro={intro}
          action={showAction ? <SectionCta href={routes.quote}>Get a flight quote</SectionCta> : undefined}
        />
        <StaggerList className={cn("grid gap-4 sm:grid-cols-2", cards.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
          {cards.map((c) => {
            const style = "group relative isolate flex w-full aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl bg-navy p-5 text-left text-white shadow-sm sm:aspect-[3/4]";
            const content = (
              <>
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 1280px) 16rem, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/92 via-navy-deep/45 to-transparent" />

                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy backdrop-blur">
                  {String(c.level + 1).padStart(2, "0")}
                </span>

                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  Space
                  <span aria-hidden className="flex gap-1">
                    {[0, 1, 2, 3].map((n) => (
                      <span key={n} className={n <= c.level ? "h-1.5 w-4 rounded-full bg-green" : "h-1.5 w-4 rounded-full bg-white/25"} />
                    ))}
                  </span>
                  <span className="sr-only">{c.level + 1} of 4</span>
                </span>
                <span className="mt-2 block font-display text-2xl leading-tight">{c.label}</span>
                <span className="mt-1.5 block text-sm leading-6 text-white/85">{c.line}</span>
                <span className="mt-4 inline-flex items-center gap-2 self-start rounded-full bg-primary px-4 py-2 text-sm font-bold text-white shadow-md shadow-primary/30 transition-colors group-hover:bg-primary-strong">
                  Get a quote<span className="sr-only"> for {c.label.toLowerCase()}</span> <ArrowRight aria-hidden className="size-4" />
                </span>
              </>
            );
            return (
              <StaggerItem key={c.cabin} lift>
                {inline ? (
                  <OpenQuoteButton prefill={{ cabin: c.cabin }} arrow={false} className={style}>{content}</OpenQuoteButton>
                ) : (
                  <Link href={`${routes.quote}?cabin=${c.cabin}`} className={style}>{content}</Link>
                )}
              </StaggerItem>
            );
          })}
        </StaggerList>
      </div>
    </section>
  );
}
