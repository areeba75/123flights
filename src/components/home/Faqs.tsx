import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  CircleQuestionMark,
  Clock,
  Coins,
  MessageCircleMore,
  Phone,
  Plane,
  ShieldCheck,
  Tag,
  Zap,
} from "lucide-react";
import { faqs } from "@/data/home";
import { siteConfig } from "@/config/site";
import { jsonLd } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { Swoosh } from "./decor";

// FAQPage JSON-LD mirrors the visible questions exactly (docs/SEO.md §4). Render <Faqs /> on one page only.
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

/** Icon per question, by position; falls back to a question mark for any added later. */
const questionIcons = [MessageCircleMore, Plane, Tag, Coins, Clock];

const highlights = [
  { icon: Plane, title: "Expert flight guidance", body: "Routes, airlines and options" },
  { icon: ShieldCheck, title: "Personal travel support", body: "From enquiry to booking" },
  { icon: Zap, title: "Quick, friendly replies", body: "Usually within a few hours" },
];

export default function Faqs() {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <section
      id="faqs"
      aria-labelledby="faqs-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-gradient-to-b from-accent-soft/80 via-white to-mist py-16 sm:py-20"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />

      {/* Serengeti at golden hour, bottom-left, fading into the page. Decorative. */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 -z-10 hidden h-[45%] w-[50%] lg:block"
        style={{
          maskImage: "radial-gradient(ellipse 110% 100% at 0% 100%, black 25%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse 110% 100% at 0% 100%, black 25%, transparent 70%)",
        }}
      >
        <Image src="/images/faqs-savanna.jpg" alt="" fill sizes="50vw" className="object-cover object-bottom" />
      </div>
      <span aria-hidden className="absolute -right-24 -top-24 -z-10 size-112 rounded-full bg-white blur-3xl" />

      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-14">
          <Reveal className="lg:pb-44">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-4 py-2 text-sm font-semibold text-navy shadow-sm">
              <CircleQuestionMark aria-hidden className="size-5 fill-primary text-white" />
              FAQs
            </p>
            <h2 id="faqs-title" className="mt-5 text-balance font-display text-4xl leading-[1.05] text-navy sm:text-5xl">
              Flights to Africa:{" "}
              <span className="relative inline-block italic text-primary">
                your questions
                <Swoosh />
              </span>{" "}
              answered
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-muted sm:text-lg">
              Everything you need to know before you fly to Africa, with quick and clear answers.
            </p>

            <ul className="mt-8 space-y-4">
              {highlights.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex items-center gap-4">
                  <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm ring-1 ring-line">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-bold text-navy">{title}</span>
                    <span className="block text-sm text-muted">{body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Native <details>: accessible and keyboard-operable with zero JavaScript. First one open. */}
          <Reveal className="space-y-3 self-start rounded-3xl bg-white/60 p-3 shadow-xl shadow-primary/5 ring-1 ring-white backdrop-blur-md sm:p-4">
            {faqs.map((f, i) => {
              const Icon = questionIcons[i] ?? CircleQuestionMark;
              return (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-line/70 open:ring-primary/30"
                >
                  <summary className="flex min-h-14 cursor-pointer list-none items-center gap-4 px-4 py-3 font-display text-base text-navy transition-colors group-open:bg-primary group-open:text-white sm:px-5 sm:text-lg [&::-webkit-details-marker]:hidden">
                    <Icon aria-hidden className="size-5 shrink-0 text-primary group-open:text-white" />
                    <span className="flex-1">{f.q}</span>
                    <ChevronDown aria-hidden className="size-5 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="px-5 py-4 text-base leading-7 text-muted sm:pl-14">{f.a}</p>
                </details>
              );
            })}
          </Reveal>
        </div>

        {/* Still have a question? */}
        <Reveal className="relative mt-10 flex flex-col items-start gap-4 rounded-2xl bg-white/90 lg:-mt-32 p-5 shadow-xl shadow-primary/10 ring-1 ring-line/60 backdrop-blur-md sm:flex-row sm:items-center sm:gap-6 sm:p-6 lg:ml-auto lg:w-[60%]">
          <div className="sm:flex-1">
            <p className="font-display text-lg text-navy">Still have a question?</p>
            <p className="text-sm text-muted">Our travel experts are here to help.</p>
          </div>
          <Link
            href="#enquiry"
            className="group inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white shadow-md shadow-primary/25 transition-colors hover:bg-primary-strong"
          >
            <MessageCircleMore aria-hidden className="size-5" />
            Ask our team
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href={`tel:${phoneIntl}`}
            className="inline-flex min-h-12 shrink-0 items-center gap-2 text-sm text-navy sm:border-l sm:border-line sm:pl-6"
          >
            <Phone aria-hidden className="size-5 text-primary" />
            or call <span className="font-display text-lg text-primary">{phone}</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
