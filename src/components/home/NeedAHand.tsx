import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Headset, Mail, Phone, Search, Send } from "lucide-react";
import { routes, siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

/** One contact row. The whole row is the link; the pill on the right is its visual button. */
function ContactRow({
  href,
  icon: Icon,
  title,
  note,
  action,
  variant,
  external,
}: {
  href: string;
  icon: typeof Phone;
  title: string;
  note: string;
  action: string;
  variant: "solid" | "outline";
  external?: boolean;
}) {
  const className =
    "group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-accent-soft/60 sm:p-4";
  const content = (
    <>
      <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-primary sm:size-14">
        <Icon className="size-5 fill-primary/10 sm:size-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block break-words font-display text-lg leading-tight text-navy sm:text-xl">{title}</span>
        <span className="block text-sm text-muted">{note}</span>
      </span>
      <span
        className={cn(
          "hidden min-h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-bold transition-colors sm:inline-flex",
          variant === "solid"
            ? "bg-primary text-white group-hover:bg-primary-strong"
            : "border border-line bg-white text-navy group-hover:border-navy",
        )}
      >
        {action}
        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
      </span>
      <ArrowRight aria-hidden className="size-5 shrink-0 text-primary sm:hidden" />
    </>
  );
  // tel:/mailto: are plain anchors; internal routes use <Link>.
  return external ? (
    <a href={href} className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

export default function NeedAHand({ compact = false }: { compact?: boolean }) {
  const { phone, phoneIntl, phoneLabel, email, emailLabel, quoteLabel, quoteNote } = siteConfig.contact;

  if (compact) return (
    <section aria-labelledby="help-title" className="rounded-t-[2.5rem] bg-[#e3ece3] py-10 text-navy sm:rounded-t-[4rem]">
      <div className="container-site grid items-center gap-6 lg:grid-cols-[1fr_1fr_auto]">
        <h2 id="help-title" className="text-balance font-display text-4xl">Need help finding the right flight?</h2>
        <div className="lg:border-l lg:border-navy/30 lg:pl-8">
          <p className="font-semibold">Our travel team can help you compare flights and plan your trip.</p>
          <div className="mt-2 flex flex-wrap gap-x-5 text-sm font-bold">
            <a href={`tel:${phoneIntl}`} className="inline-flex min-h-11 items-center gap-2 hover:underline"><Phone aria-hidden size={16} />{phone}</a>
            <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center gap-2 hover:underline"><Mail aria-hidden size={16} />{email}</a>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 lg:flex-col">
          <Link href={routes.quote} className="inline-flex min-h-12 items-center gap-3 rounded-full bg-navy px-6 font-bold text-white hover:bg-navy-deep">Get a flight quote <ArrowRight aria-hidden size={18} /></Link>
          <Link className="inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4" href={routes.flights}>Search flights</Link>
        </div>
      </div>
    </section>
  );

  return (
    <section aria-labelledby="help-title" className="bg-white py-16 sm:py-24">
      <div className="container-site">
        <Reveal className="relative isolate overflow-hidden rounded-3xl bg-primary-strong text-white shadow-2xl shadow-primary/20">
          <Image
            src="/images/need-a-hand.jpg"
            alt=""
            fill
            sizes="(min-width: 1280px) 64rem, 100vw"
            className="-z-20 object-cover object-right"
          />
          {/* Shade the copy on mobile and open up the photo on the right on desktop. */}
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-deep/85 via-navy-deep/50 to-navy-deep/20 lg:bg-gradient-to-r lg:from-navy-deep/90 lg:via-navy-deep/50 lg:to-transparent" />

          <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-12 lg:p-14">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                <Headset aria-hidden className="size-4" />
                Talk to our travel team
              </p>
              <h2 id="help-title" className="mt-6 text-balance font-display text-4xl leading-[1.05] sm:text-5xl">
                Need help finding the <span className="underline decoration-green decoration-4 underline-offset-8">right flight?</span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-7 text-white/90 sm:text-lg">
                Our travel team can help you explore flight options for your next journey, from a simple return to
                multi-city or group trips.
              </p>

              <div className="mt-8">
                <Link
                  href={routes.flights}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-white/80 px-6 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  <Search aria-hidden className="size-4" /> Search flights
                </Link>
              </div>
            </div>

            <div className="rounded-3xl bg-white/95 p-2 shadow-2xl shadow-navy/30 backdrop-blur-md sm:p-3">
              <ul className="divide-y divide-line">
                <li>
                  <ContactRow href={`tel:${phoneIntl}`} icon={Phone} title={phone} note={phoneLabel} action="Speak to our team" variant="solid" external />
                </li>
                <li>
                  <ContactRow href={`mailto:${email}`} icon={Mail} title={email} note={emailLabel} action="Send email" variant="outline" external />
                </li>
                <li>
                  <ContactRow href={routes.quote} icon={Send} title={quoteLabel} note={quoteNote} action="Get a flight quote" variant="outline" />
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
