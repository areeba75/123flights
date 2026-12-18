import { Phone } from "lucide-react";
import FaqSection, { type Faq } from "@/components/faq/FaqSection";
import { siteConfig } from "@/config/site";
import { holidayFaqs } from "@/data/holidays";

/**
 * Holiday FAQs (shared FaqSection). No FAQPage JSON-LD while /holidays is noindex.
 * Shares the mist background with HolidayFinalCta and keeps a short bottom padding, so the FAQs flow
 * straight into the closing CTA card (one connected ending, no background break).
 */
export default function HolidayFaqs({ faqs = holidayFaqs }: { faqs?: Faq[] }) {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <FaqSection
      id="holiday-faqs-title"
      eyebrow="Holiday FAQs"
      title="Your holiday questions, answered."
      intro="Quick answers about planning a holiday with our travel specialists."
      faqs={faqs}
      group="holiday-faqs"
      className="bg-white pb-6 pt-12 sm:pb-8 sm:pt-16"
      aside={
        <a
          href={`tel:${phoneIntl}`}
          className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy hover:text-primary"
        >
          <Phone aria-hidden className="size-4 text-primary" /> Still unsure? Call {phone}
        </a>
      }
    />
  );
}
