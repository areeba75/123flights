import { Armchair, FileText, Luggage, Route } from "lucide-react";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import { routes } from "@/config/site";
import { choosingTips } from "@/data/flight-deals";

const icons = { route: Route, luggage: Luggage, seat: Armchair, conditions: FileText } as const;

/** Practical airline-selection guidance (not a "why choose us" block). */
export default function ChoosingAirline() {
  return (
    <section aria-labelledby="choosing-title" className="bg-white py-16 sm:py-20">
      <div className="container-site">
        <SectionHeading
          id="choosing-title"
          eyebrow="Choosing an airline"
          title="A better flight starts with the right choice"
          intro="Airlines differ in more than price. These are the things worth comparing before you decide."
          action={<SectionCta href={routes.quote}>Get a flight quote</SectionCta>}
        />
        <StaggerList className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {choosingTips.map((t) => {
            const Icon = icons[t.icon];
            return (
              <StaggerItem key={t.title} className="rounded-2xl border border-line bg-white p-6">
                <span aria-hidden className="flex size-12 items-center justify-center rounded-xl bg-accent-soft text-primary">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-xl text-navy">{t.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{t.text}</p>
              </StaggerItem>
            );
          })}
        </StaggerList>
      </div>
    </section>
  );
}
