import { CalendarRange, Headset, Tag, Users } from "lucide-react";

const features = [
  { icon: Tag, title: "Clear fares", body: "Every price shows when we checked it" },
  { icon: CalendarRange, title: "Flexible travel", body: "One-way, return and multi-city" },
  { icon: Users, title: "Group bookings", body: "Quotes for families and groups" },
  { icon: Headset, title: "Personal assistance", body: "Talk to our travel experts" },
];

/** Four short service points (no unverifiable claims). */
export default function FeatureStrip() {
  return (
    <section aria-label="Why request your flight with us" className="bg-white pb-14 sm:pb-20">
      <div className="container-site">
        <ul className="grid gap-4 rounded-3xl bg-mist p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
          {features.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex items-center gap-3 lg:px-6 lg:first:pl-2">
              <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                <Icon className="size-5" />
              </span>
              <p className="text-sm leading-tight">
                <span className="block font-semibold text-navy">{title}</span>
                <span className="text-muted">{body}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
