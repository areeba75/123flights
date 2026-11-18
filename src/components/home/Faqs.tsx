import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/home";
import { jsonLd } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import SectionHeading from "./SectionHeading";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Faqs() {
  return (
    <section id="faqs" aria-labelledby="faqs-title" className="scroll-mt-20 bg-mist py-16 sm:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="faqs-title" eyebrow="FAQs" title="Questions we're often asked" />
        {/* Native <details>: accessible and keyboard-operable with zero JavaScript. */}
        <Reveal className="divide-y divide-line rounded-2xl bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group px-5 sm:px-6">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown size={20} aria-hidden className="shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 text-base leading-7 text-muted">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
