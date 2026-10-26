"use client";

import { Toaster } from "sonner";

/**
 * Thin client wrapper around `sonner`'s Toaster so the root layout
 * (a server component) can render it, themed to match the palette.
 */
export function AppToaster() {
  return (
    <Toaster
      position="top-center"
      richColors
      closeButton
      toastOptions={{
        style: {
          fontFamily: "var(--font-sans)",
          borderRadius: "0.9rem",
        },
      }}
    />
  );
}
