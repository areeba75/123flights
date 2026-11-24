import { ChevronDown, Phone } from "lucide-react";
import { faqs } from "@/data/home";
import { siteConfig } from "@/config/site";
import { jsonLd } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import SectionHeading, { SectionCta } from "./SectionHeading";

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

/**
 * FAQs: a clean two-column layout (heading + contact on the left, vertically centred; accordion on the right).
 * Native <details>: accessible and keyboard-operable with zero JavaScript. First one open.
 */
export default function Faqs() {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <section id="faqs" aria-labelledby="faqs-title" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />
      <div className="container-site grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        {/* Vertically centred against the accordion on desktop (client, 24 Nov 2026). */}
        <div className="lg:self-center">
          <SectionHeading
            id="faqs-title"
            eyebrow="FAQs"
            title="Flights to Africa: your questions answered"
            intro="Quick, clear answers about how quotes and fares work."
            className="mb-6 sm:mb-8 md:flex-col md:items-start"
          />
          <Reveal className="flex flex-col items-start gap-3">
            <SectionCta href="#enquiry">Ask our team</SectionCta>
            <a
              href={`tel:${phoneIntl}`}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy hover:text-primary"
            >
              <Phone aria-hidden className="size-4 text-primary" /> or call {phone}
            </a>
          </Reveal>
        </div>

        <Reveal className="divide-y divide-line self-start rounded-2xl border border-line bg-mist/40">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group px-5 sm:px-6">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-base text-navy sm:text-lg [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown aria-hidden className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 text-base leading-7 text-muted">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
