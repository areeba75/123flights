import { BadgeCheck, Headset, Plane } from "lucide-react";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import HeroVideo from "@/components/motion/HeroVideo";
import { heroVideo } from "@/data/home";

const promises = [
  { icon: Headset, text: "Real UK travel agents" },
  { icon: BadgeCheck, text: "Free, no-obligation quotes" },
];

export default function Hero() {
  return (
    <HeroVideo
      desktopSrc={heroVideo.desktop}
      mobileSrc={heroVideo.mobile}
      poster={heroVideo.poster}
      labelledBy="hero-title"
      contentClassName="container-site pb-14 pt-10 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20"
    >
      {/* H1 + form are static server-rendered content: visible on first paint (LCP). */}
      <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
        <Plane aria-hidden className="size-4 fill-accent text-accent" />
        UK travel agency · Africa &amp; worldwide
      </p>
      <h1 id="hero-title" className="mt-5 max-w-3xl text-balance font-display text-4xl leading-[1.05] sm:text-6xl lg:text-7xl">
        Flights to Africa <span className="text-accent">&amp; worldwide</span>
      </h1>
      <p className="mt-5 max-w-xl text-base leading-7 text-white/90 sm:text-lg">
        Tell us your trip. A real travel agent sends your best fare within hours.
      </p>
      <ul className="mt-5 hidden flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/85 sm:flex">
        {promises.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-2">
            <Icon aria-hidden className="size-4 text-accent" /> {text}
          </li>
        ))}
      </ul>

      {/* #enquiry: section CTAs on the homepage scroll back here. */}
      <div id="enquiry" className="mt-10 scroll-mt-24 sm:mt-12">
        <EnquiryForm />
      </div>
    </HeroVideo>
  );
}
