import { Phone } from "lucide-react";
import FaqHelpCard from "@/components/faq/FaqHelpCard";
import AirlineMark from "@/components/flight-deals/AirlineMark";
import { siteConfig } from "@/config/site";
import { airlineGuideLogo, type AirlineGuide } from "@/data/airline-guides";
import QuoteScrollButton from "./QuoteScrollButton";

/**
 * Quote and call shortcuts beside the airline FAQs.
 */
export default function AirlineFaqHelp({ airline, formId }: { airline: AirlineGuide; formId: string }) {
  const { phone, phoneIntl } = siteConfig.contact;

  return (
    <FaqHelpCard
      lead={<AirlineMark logo={airlineGuideLogo(airline)} iata={airline.iata} size="sm" className="h-12 w-28" />}
      title="Need help?"
      text={`Tell us your route and dates and our team can help you explore ${airline.shortName} flight options.`}
      facts={{ label: "UK departure airports", items: airline.ukAirports.map((a) => a.city) }}
    >
      <QuoteScrollButton targetId={formId} className="px-6 text-sm shadow-none">
        Get a flight quote
      </QuoteScrollButton>
      <a
        href={`tel:${phoneIntl}`}
        className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-primary px-6 text-sm font-bold text-primary transition-colors hover:bg-accent-soft"
      >
        <Phone aria-hidden className="size-4" /> Speak to an expert
        <span className="sr-only">: call our London team on {phone}</span>
      </a>
    </FaqHelpCard>
  );
}
