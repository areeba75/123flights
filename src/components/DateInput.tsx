"use client";

import type { ComponentPropsWithRef } from "react";

export default function DateInput(props: Omit<ComponentPropsWithRef<"input">, "type" | "onClick">) {
  return (
    <input
      {...props}
      type="date"
      onClick={({ currentTarget }) => {
        if (currentTarget.disabled || currentTarget.readOnly) return;
        try {
          currentTarget.showPicker?.();
        } catch {
          // Embedded browsers can block showPicker. Keep native date editing available.
        }
      }}
    />
  );
}
