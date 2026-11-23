"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Header nav link with an animated underline (see `.nav-link` in globals.css) and aria-current. */
export default function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const active = !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      data-active={active || undefined}
      className="nav-link inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-2.5 text-sm xl:px-3 font-medium transition-colors hover:text-primary data-[active]:text-primary"
    >
      {children}
    </Link>
  );
}
