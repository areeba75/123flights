import { steps } from "@/data/home";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import SectionHeading from "./SectionHeading";

export default function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="bg-mist py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="how-title"
          eyebrow="How it works"
          title="Three steps to your flight quote"
          intro="We're an enquiry service, not an instant booking site — so a real person checks your fare before you commit."
        />
        <StaggerList as="ol" className="grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <StaggerItem key={step.title} className="rounded-2xl bg-white p-6">
              <span aria-hidden className="font-display text-5xl text-sky-strong">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-base leading-7 text-muted">{step.body}</p>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
