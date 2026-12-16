import Image from "next/image";
import { ClipboardList, MailCheck, Search } from "lucide-react";
import { steps } from "@/data/home";
import { siteConfig } from "@/config/site";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/Reveal";
import { SectionCta } from "./SectionHeading";

const icons = [ClipboardList, Search, MailCheck];

/**
 * "More than just a flight booking": the human side of the service plus how an enquiry works, in one
 * section (replaces the separate How it works band, 23 Nov 2026, to shorten the homepage). The service
 * points live in the trust strip. The image is an AI-generated illustration of travel agents at work.
 */
export default function WhyUs() {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <section aria-labelledby="why-title" className="border-b border-line bg-white py-16 text-navy sm:pb-24">
      <div className="container-site grid gap-10 lg:grid-cols-[6fr_6fr] lg:items-center lg:gap-16">
        <Reveal className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl lg:max-w-none bg-navy/10 shadow-xl shadow-navy/10">
          <Image
            src="/images/flights/call-centre-portrait.webp"
            alt="Travel agents wearing headsets and taking calls at their desks in a busy office"
            fill
            sizes="(min-width: 1280px) 32rem, (min-width: 1024px) 48vw, (min-width: 448px) 28rem, 100vw"
            className="object-cover"
          />
        </Reveal>

        <div>
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary-strong">
              <span aria-hidden className="h-0.5 w-6 rounded-full bg-gradient-to-r from-primary to-green" />
              Why 123Flights
            </p>
            <h2 id="why-title" className="mt-3 text-balance font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
              More than just a flight booking
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted">
              Explore fares online, then let a real person do the checking. Here&apos;s how an enquiry works.
            </p>
          </Reveal>

          <StaggerList as="ol" className="mt-8 grid gap-4">
            {steps.map((s, i) => {
              const Icon = icons[i] ?? ClipboardList;
              return (
                <StaggerItem key={s.title} className="flex items-start gap-4 rounded-2xl border border-line bg-white p-4 sm:p-5">
                  <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-primary">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg leading-tight">
                      <span className="mr-2 text-primary">{i + 1}.</span>
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">{s.body}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerList>

          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <SectionCta href="#enquiry">Get a flight quote</SectionCta>
            <a
              href={`tel:${phoneIntl}`}
              className="inline-flex min-h-11 items-center text-sm font-medium text-navy/80 underline decoration-navy/25 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
            >
              or call {phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
