import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Headset, Mail, Phone, Send, ShieldCheck, Zap } from "lucide-react";
import { routes, siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { Swoosh } from "./decor";

const perks = [
  { icon: Zap, label: "Quick response" },
  { icon: ShieldCheck, label: "Expert advice" },
  { icon: Clock, label: "Flexible travel options" },
];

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
    <a href={href} className={className} aria-label={`${action}: ${title}`}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className} aria-label={`${action}: ${title}`}>
      {content}
    </Link>
  );
}

export default function NeedAHand() {
  const { phone, phoneIntl, phoneLabel, email, emailLabel, quoteLabel, quoteNote } = siteConfig.contact;

  return (
    <section aria-labelledby="help-title" className="bg-white py-16 sm:py-20">
      <div className="container-site">
        <Reveal className="relative isolate overflow-hidden rounded-3xl bg-primary-strong text-white shadow-2xl shadow-primary/20">
          <Image
            src="/images/need-a-hand.jpg"
            alt=""
            fill
            sizes="(min-width: 1280px) 64rem, 100vw"
            className="-z-20 object-cover object-right"
          />
          {/* Deep blue on the left for the copy, the terminal photo shows through on the right. */}
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-strong via-primary/85 to-primary/10" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/40 to-transparent lg:hidden" />

          <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-12 lg:p-14">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                <Headset aria-hidden className="size-4" />
                Talk to our travel experts
              </p>
              <h2 id="help-title" className="mt-6 text-balance font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
                Need a hand with{" "}
                <span className="italic">
                  your{" "}
                  <span className="relative inline-block text-accent">
                    flight
                    <Swoosh />
                  </span>
                  ?
                </span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-7 text-white/90 sm:text-lg">
                Multi-city, group travel or flexible dates? Our travel experts are here to help you find the best
                options and fares.
              </p>

              <ul className="mt-8 grid grid-cols-3 border-t border-white/20 pt-6">
                {perks.map(({ icon: Icon, label }, i) => (
                  <li
                    key={label}
                    className={cn(
                      "flex flex-col items-start gap-2 text-sm font-semibold leading-snug sm:flex-row sm:items-center sm:gap-3",
                      i > 0 && "border-l border-white/20 pl-3 sm:pl-5",
                      i < perks.length - 1 && "pr-3 sm:pr-5",
                    )}
                  >
                    <Icon aria-hidden strokeWidth={1.75} className="size-6 shrink-0 sm:size-7" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-white/95 p-2 shadow-2xl shadow-navy/30 backdrop-blur-md sm:p-3">
              <ul className="divide-y divide-line">
                <li>
                  <ContactRow href={`tel:${phoneIntl}`} icon={Phone} title={phone} note={phoneLabel} action="Call now" variant="solid" external />
                </li>
                <li>
                  <ContactRow href={`mailto:${email}`} icon={Mail} title={email} note={emailLabel} action="Send email" variant="outline" external />
                </li>
                <li>
                  <ContactRow href={routes.quote} icon={Send} title={quoteLabel} note={quoteNote} action="Request quote" variant="solid" />
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
