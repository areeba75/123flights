import Image from "next/image";
import { Phone } from "lucide-react";
import { SectionCta } from "@/components/home/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { routes, siteConfig } from "@/config/site";

/** Full-width photo band (sunset from a window seat) inviting enquiries for routes not listed. */
export default function WindowBand() {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <section aria-labelledby="window-title" className="relative isolate overflow-hidden bg-navy py-20 text-white sm:py-28">
      <Image
        src="/images/flights/window-sunset.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[50%_60%]"
      />
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/66 to-navy-deep/30 sm:bg-gradient-to-r sm:from-navy-deep/92 sm:via-navy-deep/65 sm:to-transparent" />
      <Reveal className="container-site">
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-accent">
          <span aria-hidden className="h-0.5 w-6 rounded-full bg-green" />
          Every country
        </p>
        <h2 id="window-title" className="mt-3 max-w-xl text-balance font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
          Can&apos;t see your route?
        </h2>
        <p className="mt-4 max-w-md text-base leading-7 text-white/85">
          We quote flights from the UK to anywhere. Tell us where you&apos;re going and we&apos;ll check it.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <SectionCta href={routes.quote}>Get a flight quote</SectionCta>
          <a
            href={`tel:${phoneIntl}`}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-sm font-bold transition-colors hover:border-white hover:bg-white/10"
          >
            <Phone aria-hidden className="size-4" /> {phone}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
