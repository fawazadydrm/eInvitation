"use client";

import { useCallback } from "react";
import { toast } from "sonner";

/**
 * Copy-to-clipboard helper with a toast confirmation.
 *
 * Uses the async Clipboard API where available and falls back to a hidden
 * textarea + `execCommand` for insecure contexts (e.g. plain http on a LAN).
 */
export function useCopy() {
  return useCallback(async (value: string, message = "Berhasil disalin!") => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      toast.success(message);
      return true;
    } catch {
      toast.error("Gagal menyalin. Silakan salin secara manual.");
      return false;
    }
  }, []);
}
