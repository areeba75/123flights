import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { routes, siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion/Reveal";

export default function NeedAHand() {
  const { phone, phoneIntl, phoneLabel, email, emailLabel, quoteLabel, quoteNote } = siteConfig.contact;

  return (
    <section aria-labelledby="help-title" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="grid gap-8 rounded-3xl bg-lime p-8 text-navy sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <h2 id="help-title" className="font-display text-3xl leading-tight sm:text-4xl">
              Need a hand?
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7">
              Multi-city trip, a large family group, or dates you&apos;re not sure about? Tell us what you
              need and a travel agent will put together options for you.
            </p>
          </div>

          <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <li>
              <a
                href={`tel:${phoneIntl}`}
                className="flex min-h-14 items-center gap-3 rounded-2xl bg-navy px-5 py-3 text-white transition-colors hover:bg-sky-strong"
              >
                <Phone size={20} aria-hidden className="shrink-0 text-lime" />
                <span>
                  <span className="block text-lg font-bold">{phone}</span>
                  <span className="block text-sm text-white/80">{phoneLabel}</span>
                </span>
              </a>
            </li>
            <li>
              <Link
                href={routes.quote}
                className="flex min-h-14 items-center gap-3 rounded-2xl bg-white px-5 py-3 transition-colors hover:bg-mist"
              >
                <ArrowRight size={20} aria-hidden className="shrink-0 text-sky-strong" />
                <span>
                  <span className="block font-bold">{quoteLabel}</span>
                  <span className="block text-sm text-muted">{quoteNote}</span>
                </span>
              </Link>
            </li>
            <li>
              <a
                href={`mailto:${email}`}
                className="flex min-h-14 items-center gap-3 rounded-2xl bg-white px-5 py-3 transition-colors hover:bg-mist"
              >
                <Mail size={20} aria-hidden className="shrink-0 text-sky-strong" />
                <span className="min-w-0">
                  <span className="block break-all font-bold">{email}</span>
                  <span className="block text-sm text-muted">{emailLabel}</span>
                </span>
              </a>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
