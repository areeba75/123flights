import { BadgeCheck, Phone, Plane, Users } from "lucide-react";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import HeroVideo from "@/components/motion/HeroVideo";
import { siteConfig } from "@/config/site";
import { heroVideo } from "@/data/home";
import { cn } from "@/lib/utils";

const promises = [
  { icon: Users, text: "London-based travel team" },
  { icon: BadgeCheck, text: "Free, no-obligation quotes" },
];

export default function Hero() {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <HeroVideo
      vimeoId={heroVideo.vimeoId}
      desktopSrc={heroVideo.desktop}
      mobileSrc={heroVideo.mobile}
      poster={heroVideo.poster}
      labelledBy="hero-title"
      contentClassName="container-site pb-12 pt-8 sm:pb-14 sm:pt-14 lg:pb-16 lg:pt-16"
    >
      {/* H1 + form are static server-rendered content: visible on first paint (LCP). */}
      <p className="inline-flex items-center gap-2.5 rounded-full border border-accent/50 bg-white/10 px-4 py-2 text-sm font-semibold shadow-lg shadow-black/10 backdrop-blur-md sm:px-5 sm:text-base">
        <Plane aria-hidden className="size-5 fill-accent text-accent" />
        UK travel agency · Africa &amp; worldwide
      </p>
      <h1
        id="hero-title"
        className="mt-5 max-w-3xl font-sans text-4xl font-extrabold leading-[1.08] tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.25)] sm:text-6xl lg:text-7xl"
      >
        Flights to Africa <span className="block text-lime">&amp; worldwide</span>
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.45)] sm:text-xl sm:leading-8">
        Great-value flights from the UK to Africa and destinations worldwide, with real people to help when you need
        them.
      </p>
      {/* Trust points, divided by thin rules on wider screens. */}
      <ul className="mt-6 hidden flex-wrap items-center gap-y-2 text-sm font-medium text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.45)] sm:flex lg:text-base">
        {promises.map(({ icon: Icon, text }, i) => (
          <li key={text} className={cn("flex min-h-11 items-center gap-2.5 pr-5 lg:pr-6", i > 0 && "border-l border-white/30 pl-5 lg:pl-6")}>
            <Icon aria-hidden strokeWidth={1.6} className="size-6 text-accent lg:size-7" /> {text}
          </li>
        ))}
        <li className="border-l border-white/30 pl-5 lg:pl-6">
          <a href={`tel:${phoneIntl}`} className="group flex min-h-11 items-center gap-2.5 transition-colors hover:text-white">
            <Phone aria-hidden strokeWidth={1.6} className="size-6 text-accent lg:size-7" />
            <span>
              Prefer to talk? Call{" "}
              <strong className="border-b-2 border-accent/70 pb-0.5 font-bold text-white transition-colors group-hover:border-accent">{phone}</strong>
            </span>
          </a>
        </li>
      </ul>

      {/* #enquiry: section CTAs on the homepage scroll back here. */}
      <div id="enquiry" className="mt-8 scroll-mt-24 sm:mt-10">
        <EnquiryForm />
      </div>
    </HeroVideo>
  );
}
