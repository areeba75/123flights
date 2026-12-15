import Link from "next/link";
import { Accessibility, ArrowRight, Briefcase, GraduationCap, HeartHandshake, Home, Users } from "lucide-react";
import { purposePath } from "@/data/purpose-guides";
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

/**
 * Travel-purpose discovery: each tile opens its detail page (/flights-for/<id>), whose form carries the purpose note.
 * Dark navy band so it reads as a clear break between the light sections around it.
 * Contrast: white on navy 17:1, white/70 on navy ≈ 9:1, accent on navy 8.4:1.
 */
export default function TravelPurposes() {
  return (
    <section aria-labelledby="purposes-title" className="relative isolate overflow-hidden bg-navy py-16 text-white sm:py-24">
      {/* Soft brand glows so the band has depth rather than reading as a flat block. */}
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[36rem] rounded-full bg-primary/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-32 -z-10 size-[28rem] rounded-full bg-accent/10 blur-3xl" />
      <div className="container-site">
        <SectionHeading
          id="purposes-title"
          eyebrow="Your reason to travel"
          title="Whatever the trip, we'll plan it with you"
          intro="Choose what fits and we'll note it on your enquiry, so the right agent replies."
          tone="dark"
        />
        <StaggerList className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {travelPurposes.map((p) => {
            const Icon = icons[p.id] ?? Home;
            return (
              <StaggerItem key={p.id}>
                <Link
                  href={purposePath(p.id)}
                  className="group flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition-colors hover:border-accent/50 hover:bg-white/10 sm:flex-row sm:items-center sm:gap-4 sm:p-5"
                >
                  <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/25 text-accent">
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-base leading-tight text-white sm:text-lg">{p.title}</span>
                    <span className="mt-0.5 hidden text-sm text-white/70 sm:block">{p.body}</span>
                  </span>
                  <ArrowRight aria-hidden className="hidden size-5 shrink-0 text-accent transition-transform group-hover:translate-x-0.5 sm:block" />
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerList>
      </div>
    </section>
  );
}
