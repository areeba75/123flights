import { Phone } from "lucide-react";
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
    <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <AirlineMark logo={airlineGuideLogo(airline)} iata={airline.iata} size="sm" className="h-12 w-28" />
        <p className="text-sm font-semibold leading-5 text-navy">Need help?</p>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">
        Tell us your route and dates and our team can help you explore {airline.shortName} flight options.
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col xl:flex-row">
        <QuoteScrollButton targetId={formId} className="px-6 text-sm shadow-none">
          Get a flight quote
        </QuoteScrollButton>
        <a
          href={`tel:${phoneIntl}`}
          className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-primary bg-white px-6 text-sm font-bold text-primary transition-colors hover:bg-accent-soft"
        >
          <Phone aria-hidden className="size-4" /> Speak to an expert
          <span className="sr-only">: call our London team on {phone}</span>
        </a>
      </div>
    </div>
  );
}
