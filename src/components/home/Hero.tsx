import { BadgeCheck, Headset, Phone, Plane } from "lucide-react";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import HeroVideo from "@/components/motion/HeroVideo";
import { siteConfig } from "@/config/site";
import { heroVideo } from "@/data/home";

const promises = [
  { icon: Headset, text: "London-based travel team" },
  { icon: BadgeCheck, text: "Free, no-obligation quotes" },
];

export default function Hero() {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <HeroVideo
      desktopSrc={heroVideo.desktop}
      mobileSrc={heroVideo.mobile}
      poster={heroVideo.poster}
      labelledBy="hero-title"
      contentClassName="container-site pb-12 pt-8 sm:pb-14 sm:pt-14 lg:pb-16 lg:pt-16"
    >
      {/* H1 + form are static server-rendered content: visible on first paint (LCP). */}
      <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
        <Plane aria-hidden className="size-4 fill-accent text-accent" />
        UK travel agency · Africa &amp; worldwide
      </p>
      <h1 id="hero-title" className="mt-5 max-w-3xl text-balance font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
        Flights to Africa <span className="text-accent">&amp; worldwide</span>
      </h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-white/90 sm:text-lg">
        Great-value flights from the UK to Africa and destinations worldwide, with real people to help when you need
        them.
      </p>
      <ul className="mt-5 hidden flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-white/90 sm:flex">
        {promises.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-2">
            <Icon aria-hidden className="size-4 text-accent" /> {text}
          </li>
        ))}
        <li>
          <a
            href={`tel:${phoneIntl}`}
            className="flex min-h-11 items-center gap-2 underline decoration-white/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            <Phone aria-hidden className="size-4 text-accent" /> Prefer to talk? Call {phone}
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
