"use client";

import { useEffect } from "react";

/**
 * Locks <body> scrolling while `locked` is true and restores the previous
 * value on cleanup. Used by the cover screen and the gallery lightbox.
 */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}
