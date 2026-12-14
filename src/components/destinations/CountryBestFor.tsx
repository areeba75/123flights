import {
  Briefcase,
  Building2,
  Car,
  Church,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Mountain,
  Palmtree,
  PartyPopper,
  PawPrint,
  ShoppingBag,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import HolidaySectionBackdrop, { holidayPhotoSectionClass } from "@/components/holidays/HolidaySectionBackdrop";
import type { BestForKind, CountryExplore } from "@/data/country-explore";

const icons: Record<BestForKind, LucideIcon> = {
  family: Users,
  weddings: HeartHandshake,
  safari: PawPrint,
  beach: Palmtree,
  culture: Landmark,
  business: Briefcase,
  city: Building2,
  adventure: Mountain,
  food: UtensilsCrossed,
  festivals: PartyPopper,
  pilgrimage: Church,
  study: GraduationCap,
  shopping: ShoppingBag,
  roadtrip: Car,
};

/** "Best for": who the country suits, as four quiet cards (icon, label, one line). */
export default function CountryBestFor({ country, data, backdrop }: { country: string; data: CountryExplore; backdrop: string }) {
  return (
    <section aria-labelledby="best-for-title" data-mood={data.mood} className={holidayPhotoSectionClass}>
      <HolidaySectionBackdrop src={backdrop} />
      <div className="container-site">
        <SectionHeading id="best-for-title" eyebrow="Best for" title={`Who ${country} suits best`} className="lg:max-w-[52%]" />
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {data.bestFor.map((b) => {
            const Icon = icons[b.kind];
            return (
              <li key={b.title} className="rounded-3xl bg-white p-4 shadow-sm shadow-navy/5 ring-1 ring-line/60 sm:p-6">
                <span aria-hidden className="flex size-10 items-center justify-center rounded-2xl bg-mood-soft text-mood-ink sm:size-12">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg leading-snug text-navy sm:mt-5 sm:text-xl">{b.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{b.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
