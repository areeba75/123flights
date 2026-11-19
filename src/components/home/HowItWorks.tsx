import Link from "next/link";
import { ArrowRight, CalendarDays, MailCheck, Plane, Search } from "lucide-react";
import Carousel from "@/components/motion/Carousel";
import { Reveal } from "@/components/motion/Reveal";
import { steps } from "@/data/home";
import { cn } from "@/lib/utils";

/** Per-step look: icon tile colour and the scenic wave in the bottom-right corner. */
const looks = [
  { icon: CalendarDays, tile: "bg-white text-primary", wave: "from-accent-soft via-accent/60 to-primary/80", scene: "mountains" },
  { icon: Search, tile: "bg-amber-50 text-amber-500", wave: "from-amber-50 via-amber-200 to-orange-400", scene: "tower" },
  { icon: MailCheck, tile: "bg-emerald-50 text-emerald-600", wave: "from-emerald-50 via-emerald-200 to-teal-400", scene: "palms" },
] as const;

/** Little silhouettes drawn on the wave. Decorative only. */
function Scene({ kind }: { kind: (typeof looks)[number]["scene"] }) {
  if (kind === "mountains")
    return (
      <path
        d="M90 120 L130 92 L146 102 L172 78 L196 96 L214 86 L240 104 L240 120 Z"
        className="fill-white/55"
      />
    );
  if (kind === "tower")
    return (
      <g className="fill-navy/70">
        <rect x="196" y="74" width="6" height="46" />
        <path d="M188 64 h22 l-3 10 h-16 Z" />
        <rect x="197" y="56" width="4" height="8" />
        <rect x="130" y="112" width="110" height="8" />
        <circle cx="160" cy="104" r="10" className="fill-amber-200/80" />
      </g>
    );
  return (
    <g className="fill-emerald-800/70">
      {[
        [200, 70],
        [226, 80],
        [176, 88],
      ].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x} ${y} q2 25 -2 50 h4 q-2 -25 0 -50 Z`} />
          <path d={`M${x} ${y} q-14 -6 -22 4 q12 -4 22 -4 q-10 -12 -22 -10 q14 2 22 10 q6 -14 20 -12 q-14 2 -20 12 q12 -6 22 6 q-12 -4 -22 -6 Z`} />
        </g>
      ))}
    </g>
  );
}

function StepCard({ index }: { index: number }) {
  const step = steps[index];
  const look = looks[index] ?? looks[0];
  const Icon = look.icon;
  return (
    <article className="relative isolate flex min-h-64 w-full flex-col overflow-hidden rounded-3xl border border-white bg-white/80 p-7 shadow-xl shadow-primary/10 backdrop-blur-sm sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <span aria-hidden className="font-display text-6xl italic leading-none text-primary">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span aria-hidden className={cn("flex size-16 items-center justify-center rounded-2xl shadow-md shadow-navy/5", look.tile)}>
          <Icon className="size-8" />
        </span>
      </div>
      <h3 className="mt-6 text-2xl font-bold text-navy">
        <span className="sr-only">Step {index + 1}: </span>
        {step.title}
      </h3>
      <p className="mt-2 max-w-xs text-base leading-7 text-muted">{step.body}</p>

      {/* Scenic wave, bottom-right */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-36">
        <div
          className={cn("absolute inset-0 bg-gradient-to-r", look.wave)}
          style={{ clipPath: "path('M 60 144 C 160 140, 240 90, 360 0 L 1200 0 L 1200 144 Z')" }}
        />
        <svg viewBox="0 0 240 120" preserveAspectRatio="xMaxYMax meet" className="absolute bottom-0 right-0 h-full">
          <Scene kind={look.scene} />
        </svg>
      </div>
    </article>
  );
}

/** Plane in a circle with a dashed trail, sitting between two cards (desktop). */
function Connector() {
  return (
    <span aria-hidden className="absolute -right-14 top-1/2 lg:-right-17 z-10 hidden -translate-y-1/2 items-center md:flex">
      <span className="flex size-14 items-center justify-center rounded-full bg-white shadow-lg shadow-primary/15">
        <Plane className="size-6 fill-primary text-primary" />
      </span>
    </span>
  );
}

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-title"
      className="relative isolate overflow-hidden bg-gradient-to-b from-accent-soft/70 via-mist to-accent-soft/50 py-16 sm:py-20"
    >
      {/* Sky glow top-right (TODO: plane-wing photo from the photo brief can sit here). */}
      <span aria-hidden className="absolute -right-20 -top-24 -z-10 size-112 rounded-full bg-white/80 blur-3xl" />
      <span aria-hidden className="absolute right-1/4 top-10 -z-10 size-64 rounded-full bg-amber-100/60 blur-3xl" />

      <div className="container-site">
        <Reveal className="mb-10 flex flex-col gap-6 sm:mb-12 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="flex items-center gap-4 text-sm font-bold uppercase tracking-[0.12em] text-primary">
              How it works <span aria-hidden className="h-0.5 w-8 rounded-full bg-primary" />
            </p>
            <h2 id="how-title" className="mt-3 text-balance font-display text-4xl leading-tight text-navy sm:text-5xl lg:text-6xl">
              Three steps to your{" "}
              <span className="relative inline-block italic text-primary">
                flight quote
                <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-3 left-[20%] h-3 w-[80%]">
                  <path d="M3 10 Q 100 0 197 4" stroke="currentColor" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
          </div>
          <Link
            href="#enquiry"
            className="group inline-flex min-h-13 shrink-0 items-center gap-3 self-start rounded-full bg-primary px-7 text-base font-bold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-strong"
          >
            Get my free quote
            <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        {/* One set of cards (no duplicate markup): a swipeable carousel on phones that becomes a static
            row of three at md+, where the track stops clipping so the plane connectors can sit in the gaps. */}
        <Reveal>
          <Carousel
            label="How it works"
            itemClassName="relative w-[85%] sm:w-[calc(50%-0.625rem)] md:w-auto md:flex-1"
            trackClassName="md:gap-14 md:overflow-visible lg:gap-20"
          >
            {steps.map((s, i) => (
              <div key={s.title} className="flex w-full">
                <StepCard index={i} />
                {i < steps.length - 1 && <Connector />}
              </div>
            ))}
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}
