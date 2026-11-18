import { BadgeCheck, Headset, PoundSterling, ShieldCheck } from "lucide-react";

// Factual service statements only — no badges, ratings or claims until verified (CLAUDE.md rule 4).
const points = [
  { icon: Headset, text: "Real travel agents check every enquiry" },
  { icon: PoundSterling, text: "Indicative fares in GBP, per person" },
  { icon: BadgeCheck, text: "Free enquiry, no obligation" },
  { icon: ShieldCheck, text: "Nothing is booked until you approve" },
];

export default function TrustStrip() {
  return (
    <section aria-label="Why enquire with us" className="border-b border-line bg-mist">
      <ul className="mx-auto grid max-w-[1280px] grid-cols-1 gap-x-6 gap-y-3 px-4 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {points.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-3 text-sm font-medium">
            <Icon size={20} aria-hidden className="shrink-0 text-sky-strong" />
            {text}
          </li>
        ))}
      </ul>
    </section>
  );
}
