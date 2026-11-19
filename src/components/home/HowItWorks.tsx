import { ClipboardList, MailCheck, Search } from "lucide-react";
import Carousel from "@/components/motion/Carousel";
import { Reveal } from "@/components/motion/Reveal";
import { steps } from "@/data/home";
import SectionHeading, { SectionCta } from "./SectionHeading";

const icons = [ClipboardList, Search, MailCheck];

/**
 * Three steps, kept deliberately calm: numbered cards, one icon each, no decoration.
 * Swipeable on phones (Carousel), a static row of three from md up (single markup, no duplicates).
 */
export default function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="bg-white py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          id="how-title"
          eyebrow="How it works"
          title="Three steps to your flight quote"
          action={<SectionCta href="#enquiry">Get my free quote</SectionCta>}
        />
        <Reveal>
          <Carousel
            label="How it works"
            itemClassName="w-[85%] sm:w-[calc(50%-0.625rem)] md:w-auto md:flex-1"
            trackClassName="md:gap-6 md:overflow-visible"
          >
            {steps.map((s, i) => {
              const Icon = icons[i] ?? ClipboardList;
              return (
                <article key={s.title} className="flex w-full flex-col rounded-2xl border border-line bg-white p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span aria-hidden className="font-display text-sm tracking-[0.2em] text-primary">
                      STEP {String(i + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden className="flex size-11 items-center justify-center rounded-xl bg-accent-soft text-primary">
                      <Icon className="size-5" />
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl text-navy">
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{s.body}</p>
                </article>
              );
            })}
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}
