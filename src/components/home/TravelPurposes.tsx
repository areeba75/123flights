import Link from "next/link";
import { Accessibility, ArrowRight, Briefcase, GraduationCap, HeartHandshake, Home, Users } from "lucide-react";
import { routes } from "@/config/site";
import { travelPurposes } from "@/data/home";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import SectionHeading from "./SectionHeading";

const icons: Record<string, typeof Home> = {
  family: Home,
  celebration: HeartHandshake,
  business: Briefcase,
  students: GraduationCap,
  group: Users,
  assistance: Accessibility,
};

/** Travel-purpose discovery: each tile opens the quote form with the purpose noted on the enquiry. */
export default function TravelPurposes() {
  return (
    <section aria-labelledby="purposes-title" className="bg-mist py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          id="purposes-title"
          eyebrow="Your reason to travel"
          title="Whatever the trip, we'll plan it with you"
          intro="Choose what fits and we'll note it on your enquiry, so the right agent replies."
        />
        <StaggerList className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {travelPurposes.map((p) => {
            const Icon = icons[p.id] ?? Home;
            return (
              <StaggerItem key={p.id}>
                <Link
                  href={`${routes.quote}?purpose=${p.id}`}
                  className="group flex h-full flex-col gap-3 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-primary/40 hover:bg-mist sm:flex-row sm:items-center sm:gap-4 sm:p-5"
                >
                  <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-primary">
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-base leading-tight text-navy sm:text-lg">{p.title}</span>
                    <span className="mt-0.5 hidden text-sm text-muted sm:block">{p.body}</span>
                  </span>
                  <ArrowRight aria-hidden className="hidden size-5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 sm:block" />
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerList>
      </div>
    </section>
  );
}
