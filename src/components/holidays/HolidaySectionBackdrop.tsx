import Image from "next/image";

export const holidayPhotoSectionClass = "relative isolate bg-mist pb-14 pt-44 lg:py-20";

/** Section with a full-bleed photo behind a centred card (the holiday enquiry form). */
export const holidayFullPhotoSectionClass = "relative isolate overflow-hidden bg-navy py-14 lg:py-20";

/**
 * Decorative reuse of a destination photo credited on the same page. Default: a faded corner image behind a
 * left-aligned heading. `full`: the photo fills the whole section under a navy wash, for a centred card.
 */
export default function HolidaySectionBackdrop({ src, full = false }: { src: string; full?: boolean }) {
  if (full) {
    return (
      <div aria-hidden="true" data-holiday-backdrop className="pointer-events-none absolute inset-0 -z-10">
        <Image src={src} alt="" fill sizes="100vw" className="object-cover" />
        <span className="absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-navy/55 to-navy-deep/75" />
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      data-holiday-backdrop
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-44 overflow-hidden [mask-image:linear-gradient(to_bottom,black_60%,transparent)] lg:left-[49%] lg:h-80 lg:[mask-image:linear-gradient(to_right,transparent,black_35%),linear-gradient(to_bottom,black_65%,transparent)] lg:[mask-composite:intersect]"
    >
      <Image src={src} alt="" fill sizes="(min-width: 1024px) 51vw, 100vw" className="object-cover" />
    </div>
  );
}
