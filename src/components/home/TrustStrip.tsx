import { BadgeCheck, Clock, Headset, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

// Factual service statements only — no badges, ratings or claims until verified (CLAUDE.md rule 4).
const points = [
  { icon: Headset, text: "Real travel agents" },
  { icon: Clock, text: "Fares sent within hours" },
  { icon: BadgeCheck, text: "Free, no obligation" },
  { icon: ShieldCheck, text: "Nothing booked until you approve" },
];

export default function TrustStrip() {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <section aria-label="Why enquire with us" className="border-b border-line bg-mist">
      <div className="container-site flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-3 lg:flex lg:gap-8">
          {points.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-2 text-sm font-medium">
              <Icon aria-hidden className="size-5 shrink-0 text-primary" />
              {text}
            </li>
          ))}
        </ul>
        <a
          href={`tel:${phoneIntl}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-navy px-5 text-sm font-bold text-white transition-colors hover:bg-primary hover:text-white"
        >
          <Phone aria-hidden className="size-4" /> Call {phone}
        </a>
      </div>
    </section>
  );
}
