import { Phone } from "lucide-react";
import FaqSection, { type Faq } from "@/components/faq/FaqSection";
import { siteConfig } from "@/config/site";
import { holidayFaqs } from "@/data/holidays";

/** Holiday FAQs (shared FaqSection). No FAQPage JSON-LD while /holidays is noindex. */
export default function HolidayFaqs({ faqs = holidayFaqs }: { faqs?: Faq[] }) {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <FaqSection
      id="holiday-faqs-title"
      eyebrow="Holiday FAQs"
      title="Your holiday questions, answered."
      faqs={faqs}
      group="holiday-faqs"
      aside={
        <a
          href={`tel:${phoneIntl}`}
          className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy hover:text-primary"
        >
          <Phone aria-hidden className="size-4 text-primary" /> Still unsure? Call {phone}
        </a>
      }
    />
  );
}
