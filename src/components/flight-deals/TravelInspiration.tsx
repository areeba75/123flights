import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import { inspiration } from "@/data/flight-deals";

/**
 * "The world is closer than you think": three tall editorial photo cards that break up the logo grid.
 * Copy stays short; each card has one working link (whole card clickable).
 */
export default function TravelInspiration() {
  return (
    <section aria-labelledby="inspiration-title" className="bg-white py-16 sm:py-20">
      <div className="container-site">
        <SectionHeading
          id="inspiration-title"
          eyebrow="Travel inspiration"
          title="The world is closer than you think"
          intro="From family visits in West Africa to a long-haul adventure, start with where you want to be."
        />
        <StaggerList className="grid gap-5 md:grid-cols-3">
          {inspiration.map((c) => (
            <StaggerItem key={c.title}>
              <article className="group relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-3xl bg-navy text-white has-[a:focus-visible]:ring-4 has-[a:focus-visible]:ring-primary sm:aspect-[16/10] md:aspect-[3/4]">
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes="(min-width: 1280px) 20rem, (min-width: 768px) 33vw, 100vw"
                  className="-z-10 object-cover transition-transform duration-700 group-hover:scale-103 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div className="bg-gradient-to-t from-navy-deep/95 via-navy-deep/82 via-[calc(100%-2rem)] to-transparent px-6 pb-6 pt-10 lg:px-7 lg:pb-7">
                  <h3 className="font-display text-2xl leading-tight sm:text-3xl">{c.title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-white/85">{c.text}</p>
                  <Link
                    href={c.cta.href}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white underline decoration-white/60 underline-offset-4 after:absolute after:inset-0 group-hover:decoration-white"
                  >
                    {c.cta.label}
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
