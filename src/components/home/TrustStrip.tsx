import { Globe2, Headset, Phone, ReceiptText } from "lucide-react";
import { siteConfig } from "@/config/site";

/**
 * Reassurance strip under the hero. Factual service statements only: no ratings, review counts,
 * years trading or ATOL/ABTA/IATA badges until verified by the lead (CLAUDE.md rule 4).
 */
const points = [
  { icon: Headset, title: "UK-based travel team", body: "Real people in London handle every enquiry." },
  { icon: Globe2, title: "Africa & worldwide", body: "UK–Africa routes are our focus, and we quote anywhere." },
  { icon: ReceiptText, title: "Clear fare details", body: "Price and conditions confirmed before you pay." },
];

const iconTile = "flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-primary";

export default function TrustStrip() {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <section aria-label="Why enquire with us" className="border-b border-line bg-white">
      <ul className="container-site grid gap-x-8 gap-y-5 py-7 sm:grid-cols-2 lg:grid-cols-4">
        {points.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex items-start gap-3">
            <span aria-hidden className={iconTile}>
              <Icon className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-bold text-navy">{title}</span>
              <span className="mt-0.5 block text-sm leading-5 text-muted">{body}</span>
            </span>
          </li>
        ))}
        <li className="flex items-start gap-3">
          <span aria-hidden className={iconTile}>
            <Phone className="size-5" />
          </span>
          <span>
            <span className="block text-sm font-bold text-navy">Speak to our team</span>
            <a
              href={`tel:${phoneIntl}`}
              className="mt-0.5 inline-flex min-h-6 items-center text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:text-primary-strong hover:decoration-primary"
            >
              Call {phone}
            </a>
          </span>
        </li>
      </ul>
    </section>
  );
}
