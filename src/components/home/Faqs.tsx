import { Phone } from "lucide-react";
import { faqs } from "@/data/home";
import { siteConfig } from "@/config/site";
import { jsonLd } from "@/lib/utils";
import FaqSection from "@/components/faq/FaqSection";
import { SectionCta } from "./SectionHeading";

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
 * Homepage FAQs in the shared FAQ design (FaqSection → FaqPanel), with "Ask our team" + call line in
 * the panel header. Owns the site's FAQPage JSON-LD (questions match exactly). Anchor: #faqs.
 */
export default function Faqs() {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />
      <FaqSection
        sectionId="faqs"
        id="faqs-title"
        eyebrow="Good to know"
        editorial
        title="Flights to Africa: your questions answered"
        intro="Quick, clear answers about how quotes and fares work."
        faqs={faqs}
        group="home-faqs"
        className="bg-white py-16 sm:py-24"
        aside={
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <SectionCta href="#enquiry" variant="outline">Ask our team</SectionCta>
            <a href={`tel:${phoneIntl}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy hover:text-primary">
              <Phone aria-hidden className="size-4 text-primary" /> or call {phone}
            </a>
          </div>
        }
      />
    </>
  );
}
