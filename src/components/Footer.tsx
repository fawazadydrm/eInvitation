"use client";

import { Heart } from "lucide-react";

import { couple, footer } from "@/lib/config";

/**
 * Closing section: thank-you note, the couple's names, and the copyright line.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-forest-dark px-6 py-16 text-center text-cream">
      <div className="mx-auto max-w-2xl">
        <div className="divider mb-8" />

        <p className="font-serif text-2xl font-light leading-snug sm:text-3xl">
          Terima Kasih
        </p>

        <p className="mt-5 text-sm leading-relaxed text-cream/70">{footer.quote}</p>

        <div className="mt-10">
          <p className="text-xs uppercase tracking-ultra-wide text-gold-light">
            Wassalamualaikum Warahmatullahi Wabarakatuh
          </p>
          <p className="mt-4 font-serif text-3xl font-light">
            {couple.groom.nickname}
            <span className="mx-3 text-gold">&</span>
            {couple.bride.nickname}
          </p>
        </div>

        <div className="mt-12 flex flex-col items-center gap-2 text-[0.7rem] text-cream/50">
          <p className="flex items-center gap-1.5">
            {footer.credit}
            <Heart className="h-3 w-3 text-gold" aria-hidden />
          </p>
          <p>
            &copy; {year} {couple.groom.nickname} & {couple.bride.nickname}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
