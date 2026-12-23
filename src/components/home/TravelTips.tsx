import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { travelTips } from "@/data/home";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import SectionHeading from "./SectionHeading";

const photos = ["/images/destinations/explore/dubai-airport-terminal-3.webp", "/images/flights/window-sunset.jpg", "/images/destinations/explore/jfk-terminal-4.webp"];

/** Travel inspiration / tips: short, factual advice pointing to official sources. */
export default function TravelTips() {
  return (
    <section aria-labelledby="tips-title" className="bg-mist py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading id="tips-title" eyebrow="Before you fly" title="Travel tips from our team" />
        <StaggerList className="grid gap-4 md:grid-cols-3">
          {travelTips.map((t, i) => {
            const linkCls = "mx-5 mb-4 mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 text-sm font-bold text-primary hover:text-primary-strong";
            return (
              <StaggerItem key={t.title} className="flex">
                <article className="flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-lg shadow-navy/5">
                  <div className="relative aspect-[2/1]"><Image alt="" src={photos[i]} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" /></div>
                  <h3 className="mx-5 mt-4 font-display text-xl text-navy">{t.title}</h3>
                  <p className="mx-5 mt-2 text-sm leading-6 text-muted">{t.body}</p>
                  {t.external ? (
                    <a href={t.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                      {t.linkText} <ArrowUpRight aria-hidden className="size-4" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link href={t.href} className={linkCls}>
                      {t.linkText} <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  )}
                </article>
              </StaggerItem>
            );
          })}
        </StaggerList>
      </div>
    </section>
  );
}
