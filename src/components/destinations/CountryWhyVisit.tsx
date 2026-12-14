import Image from "next/image";
import { CalendarHeart, Landmark, Mountain, Palette, PartyPopper, UtensilsCrossed, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import PhotoCredits from "@/components/destinations/PhotoCredits";
import type { CountryExplore, HighlightKind } from "@/data/country-explore";

export const highlightKinds: Record<HighlightKind, { icon: LucideIcon; label: string }> = {
  food: { icon: UtensilsCrossed, label: "Food & drink" },
  festival: { icon: PartyPopper, label: "Festival" },
  celebration: { icon: CalendarHeart, label: "Celebrations" },
  heritage: { icon: Landmark, label: "Heritage" },
  culture: { icon: Palette, label: "Culture" },
  nature: { icon: Mountain, label: "Outdoors" },
};

/**
 * "Why visit {Country}?": four editorial photo cards (photo, small category label, title, one line).
 * Image-led and calm: captions sit under the photos, not over them. Phones: two columns.
 */
export default function CountryWhyVisit({ country, data, collapseCredits = false }: {
  country: string;
  data: CountryExplore;
  collapseCredits?: boolean;
}) {
  const { whyVisit } = data;
  const credits = <PhotoCredits items={whyVisit.items.map((h) => ({ name: h.title, credit: h.photo.credit }))} />;
  return (
    <section id="why-visit" aria-labelledby="why-visit-title" data-mood={data.mood} className="scroll-mt-20 bg-white pb-16 pt-20 sm:pb-24 sm:pt-28">
      <div className="container-site">
        <SectionHeading id="why-visit-title" eyebrow={`Why visit ${country}?`} title={whyVisit.title} intro={whyVisit.intro} />

        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {whyVisit.items.map((h) => {
            const { icon: Icon, label } = highlightKinds[h.kind];
            return (
              <li key={h.title} className="group min-w-0">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-mood-soft">
                  <Image
                    src={h.photo.src}
                    alt={h.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 15rem, 46vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />
                  {h.when && (
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-mood-ink shadow-sm backdrop-blur-sm">
                      {h.when}
                    </span>
                  )}
                </div>
                <p className="mt-4 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-mood-ink">
                  <Icon aria-hidden className="size-3.5" />
                  {label}
                </p>
                <h3 className="mt-1.5 font-display text-lg leading-snug text-navy sm:text-xl">{h.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{h.text}</p>
              </li>
            );
          })}
        </ul>

        {collapseCredits ? (
          <details className="mt-3 text-xs text-muted">
            <summary className="w-fit cursor-pointer py-2 underline underline-offset-2">Photo credits</summary>
            {credits}
          </details>
        ) : credits}
      </div>
    </section>
  );
}
