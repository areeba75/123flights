"use client";

import { useLayoutEffect, useState, type ComponentPropsWithoutRef } from "react";

/** Next keeps past routes in hidden Activity trees. Only the active page owns an H1. */
export default function PageHeading(props: ComponentPropsWithoutRef<"h1">) {
  const [active, setActive] = useState(true);

  useLayoutEffect(() => {
    // Restore the heading before paint when React reveals a cached route.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActive(true);
    return () => setActive(false);
  }, []);

  return active ? <h1 {...props} /> : null;
}
