import SectionHeading from "@/components/home/SectionHeading";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import { enquirySteps } from "@/data/flights-page";

/** "How your enquiry works": the shared three steps (src/data/flights-page.ts) as numbered cards. */
export default function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="bg-white py-14 sm:py-20">
      <div className="container-site">
        <SectionHeading
          id="how-title"
          eyebrow="How it works"
          title="How your enquiry works"
          intro="An enquiry is free. It never reserves or charges anything."
        />
        <StaggerList className="grid gap-4 md:grid-cols-3">
          {enquirySteps.map(({ icon: Icon, title, text }, i) => (
            <StaggerItem key={title}>
              <div className="relative h-full overflow-hidden rounded-3xl border border-line bg-white p-6 shadow-sm">
                <span aria-hidden className="absolute -top-5 right-3 font-display text-8xl leading-none text-accent-soft">
                  {i + 1}
                </span>
                <span className="relative flex size-12 items-center justify-center rounded-2xl bg-accent-soft text-primary">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="relative mt-5 font-display text-xl text-navy">{title}</h3>
                <p className="relative mt-2 text-sm leading-6 text-muted">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
