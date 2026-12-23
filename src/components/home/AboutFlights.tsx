import ScrollPanel from "@/components/flight-details/ScrollPanel";
import { Reveal } from "@/components/motion/Reveal";
import { aboutFlights } from "@/data/home";
import SectionHeading, { SectionCta } from "./SectionHeading";

/**
 * "About flights from the UK": long-form text in a fixed-height scroll area, so it never lengthens the page (same
 * ScrollPanel as the flight-details "About this route"). Content: `aboutFlights` in src/data/home.ts.
 */
export default function AboutFlights() {
  return (
    <section aria-labelledby="about-title" className="bg-white py-16 sm:py-24">
      <div className="container-site grid items-center gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        <Reveal>
          <SectionHeading
            id="about-title"
            eyebrow="Good to know"
            title="About flights from the UK"
            intro="A short guide to how we help you find flights to Africa and worldwide. Scroll to read more."
            className="mb-0 sm:mb-0 md:flex-col md:items-start"
            action={
              <SectionCta href="#enquiry">Get a flight quote</SectionCta>
            }
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-line bg-white p-5 shadow-sm shadow-navy/5 sm:p-7">
            <ScrollPanel label="About flights from the UK">
              <div className="grid divide-y divide-line border-l-4 border-lime pl-5 text-sm leading-relaxed text-muted sm:text-base">
                {aboutFlights.map((b) => (
                  <div key={b.heading} className="py-3 first:pt-0">
                    <h3 className="font-display text-lg text-navy">{b.heading}</h3>
                    {b.paragraphs.map((p) => (
                      <p key={p.slice(0, 32)} className="mt-2">
                        {p}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </ScrollPanel>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
