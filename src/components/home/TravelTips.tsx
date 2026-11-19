import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpenCheck, Luggage, ShieldCheck } from "lucide-react";
import { travelTips } from "@/data/home";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import SectionHeading from "./SectionHeading";

const icons = [ShieldCheck, BookOpenCheck, Luggage];

/** Travel inspiration / tips: short, factual advice pointing to official sources. */
export default function TravelTips() {
  return (
    <section aria-labelledby="tips-title" className="bg-mist py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading id="tips-title" eyebrow="Before you fly" title="Travel tips from our team" />
        <StaggerList className="grid gap-4 md:grid-cols-3">
          {travelTips.map((t, i) => {
            const Icon = icons[i] ?? ShieldCheck;
            const linkCls = "mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 text-sm font-bold text-primary hover:text-primary-strong";
            return (
              <StaggerItem key={t.title} className="flex">
                <article className="flex w-full flex-col rounded-2xl border border-line bg-white p-6">
                  <Icon aria-hidden className="size-6 text-primary" />
                  <h3 className="mt-4 font-display text-xl text-navy">{t.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{t.body}</p>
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
