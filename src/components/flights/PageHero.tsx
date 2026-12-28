import PageHeading from "@/components/layout/PageHeading";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import FlightHeroImage from "@/components/flights/FlightHeroImage";
import HeroSlideshow from "@/components/motion/HeroSlideshow";
import type { HeroSlide } from "@/data/home";

/**
 * Hero for inner pages, with a visible breadcrumb. Pass `slides` for an auto-swiping photo
 * background or `backgroundImage` for a single photo. The default is a navy band.
 */
export default function PageHero({
  crumbs,
  title,
  intro,
  slides,
  backgroundImage,
  children,
}: {
  crumbs: { label: string; href?: string }[];
  title: React.ReactNode;
  intro?: React.ReactNode;
  slides?: HeroSlide[];
  backgroundImage?: string;
  children?: React.ReactNode;
}) {
  const content = (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-white/75">
          {crumbs.map((c, i) => (
            <li key={c.label} className="flex items-center gap-1">
              {i > 0 && <ChevronRight size={14} aria-hidden />}
              {c.href ? (
                <Link href={c.href} className="inline-flex min-h-11 items-center hover:text-white">
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className="text-white">
                  {c.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <PageHeading id="page-title" className="mt-2 max-w-3xl text-balance font-display text-4xl leading-[1.05] sm:text-5xl">
        {title}
      </PageHeading>
      {intro && <div className="mt-3 max-w-2xl text-base text-white/85 sm:text-lg">{intro}</div>}
      {children && <div className="mt-6 sm:mt-8">{children}</div>}
    </>
  );

  if (slides?.length) {
    return (
      <HeroSlideshow
        slides={slides}
        showRoute={false}
        controls="bottom"
        labelledBy="page-title"
        contentClassName="container-site pb-6 pt-6 lg:pb-8 lg:pt-10"
      >
        {content}
      </HeroSlideshow>
    );
  }

  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-navy text-white">
      {backgroundImage ? (
        <>
          <FlightHeroImage src={backgroundImage} alt="" className="-z-20 object-cover object-[center_56%]" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-deep/85 via-navy-deep/58 via-42% to-transparent lg:bg-gradient-to-r lg:from-navy-deep/86 lg:via-navy-deep/60 lg:via-42% lg:to-transparent" />
        </>
      ) : (
        <span
          aria-hidden
          data-watermark="UK→"
          className="pointer-events-none absolute -right-6 -top-10 -z-10 font-display text-[16rem] leading-none text-white/[0.04] before:content-[attr(data-watermark)] sm:text-[22rem]"
        />
      )}
      <div className="container-site pb-10 pt-6 lg:pb-14 lg:pt-10">{content}</div>
    </section>
  );
}
