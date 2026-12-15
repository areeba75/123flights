import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plane } from "lucide-react";
import { routes } from "@/config/site";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/Reveal";
import { airlineGuidePath, airlineGuides } from "@/data/airline-guides";
import { airlineLogos, type AirlineLogo } from "@/data/airlines";

/** Same visual area for every logo (rem), so wordmarks and emblems look equally weighted. */
function logoBox({ width, height }: AirlineLogo) {
  const ratio = width / height;
  let h = Math.min(2.75, Math.sqrt(9 / ratio));
  let w = h * ratio;
  if (w > 8) [w, h] = [8, 8 / ratio];
  return { width: `${w.toFixed(2)}rem`, height: `${h.toFixed(2)}rem` };
}

/**
 * Airlines on our checked fares, beside a photo panel. Client-supplied logos (src/data/airlines.ts)
 * where we have one, the name otherwise. Never call them "partners" (CLAUDE.md rule 4).
 */
export default function AirlinesPanel({ airlines }: { airlines: string[] }) {
  if (!airlines.length) return null;
  return (
    <section aria-labelledby="airlines-title" className="bg-mist py-14 sm:py-20">
      <div className="container-site grid gap-5 lg:grid-cols-[1fr_1.1fr] lg:items-stretch">
        <Reveal className="relative isolate flex min-h-72 flex-col justify-center overflow-hidden rounded-3xl bg-navy p-7 text-white sm:p-10">
          <Image src="/images/destinations/worldwide.jpg" alt="" fill sizes="(min-width: 1024px) 32rem, 100vw" className="-z-20 object-cover" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/70 to-navy-deep/30 sm:bg-gradient-to-r sm:from-navy-deep/92 sm:via-navy-deep/64 sm:to-transparent" />
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
            <Plane aria-hidden className="size-4 fill-accent" /> Fly with comfort
          </p>
          <h2 id="airlines-title" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
            Airlines we compare
          </h2>
          <p className="mt-3 max-w-sm text-base leading-7 text-white/85">
            These airlines appear on our current starting-from fares. Prefer a particular airline? Tell us and we&apos;ll check it.
          </p>
          <Link
            href={routes.quote}
            className="mt-6 inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-primary px-6 text-sm font-bold text-white transition-colors hover:bg-primary-strong"
          >
            Ask about an airline <ArrowRight aria-hidden className="size-4" />
          </Link>
        </Reveal>
        <StaggerList className="grid grid-cols-2 content-center gap-3 rounded-3xl bg-white p-4 ring-1 ring-line sm:grid-cols-3 sm:p-5">
          {airlines.map((name) => {
            const logo = airlineLogos[name];
            const guide = airlineGuides.find((a) => a.name === name);
            const tile = "flex min-h-20 items-center justify-center rounded-2xl border border-line px-3 text-center font-display text-base leading-tight text-navy transition-colors hover:border-primary/40";
            const content = logo ? (
              <Image src={logo.src} alt={guide ? `${name} flights guide` : name} width={logo.width} height={logo.height} sizes="8rem" style={logoBox(logo)} className="object-contain" />
            ) : guide ? (
              <>
                {name}
                <span className="sr-only"> flights guide</span>
              </>
            ) : (
              name
            );
            return (
              <StaggerItem key={name}>
                {guide ? (
                  <Link href={airlineGuidePath(guide)} className={`${tile} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}>
                    {content}
                  </Link>
                ) : (
                  <p className={tile}>{content}</p>
                )}
              </StaggerItem>
            );
          })}
        </StaggerList>
      </div>
    </section>
  );
}
