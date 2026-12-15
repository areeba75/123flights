import { ClipboardList, Search, Send } from "lucide-react";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

const steps = [
  { icon: Send, title: "Send your plans", text: "Tell us your route, dates and who is travelling." },
  { icon: Search, title: "We compare options", text: "Our UK team looks at airlines and routes for your dates." },
  { icon: ClipboardList, title: "Get your quote", text: "We send you options and a quote. Free, no obligation." },
];

/** "How it works" band shared by the seasonal and travel-purpose pages. */
export default function GuideSteps({ id, quoteHref }: { id: string; quoteHref: string }) {
  return (
    <section aria-labelledby={id} className="bg-white py-14 sm:py-20">
      <div className="container-site">
        <SectionHeading id={id} eyebrow="How it works" title="Three simple steps" action={<SectionCta href={quoteHref}>Get a flight quote</SectionCta>} />
        <Reveal>
          <ol className="grid gap-4 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-2xl border border-line p-5">
                <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-primary">
                  <s.icon className="size-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg text-navy">
                    <span className="mr-1.5 text-primary">{i + 1}.</span>
                    {s.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
