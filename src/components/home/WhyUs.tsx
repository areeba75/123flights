import { Check } from "lucide-react";
import { reasons } from "@/data/home";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import SectionHeading from "./SectionHeading";

export default function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="bg-navy py-16 text-white sm:py-20">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <SectionHeading
          id="why-title"
          tone="dark"
          eyebrow="Why 123Flights"
          title="Help from people who know the route home"
          intro="Many of our customers are visiting family. We keep things simple, clear and personal."
        />
        <StaggerList className="grid gap-4 sm:grid-cols-2">
          {reasons.map((r) => (
            <StaggerItem key={r.title} className="rounded-2xl border border-white/15 p-6 transition-colors hover:border-lime/60">

              <Check size={22} aria-hidden className="text-lime" />
              <h3 className="mt-3 text-lg font-bold">{r.title}</h3>
              <p className="mt-2 text-base leading-7 text-white/80">{r.body}</p>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
