"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { fetchGuestBySlug, markGuestOpened } from "@/lib/guests";
import type { Guest } from "@/lib/types";

/** Ditampilkan kalau undangan dibuka tanpa parameter tamu sama sekali. */
const FALLBACK_NAME = "Tamu Undangan";
/** Kuota orang default kalau tamu tidak punya data di `guests`. */
const DEFAULT_MAX_PAX = 2;

export interface ResolvedGuest {
  /** Nama yang ditampilkan di cover & form (sudah diisi otomatis). */
  name: string;
  /** Slug dari `?g=`, kosong kalau link bukan link personal. */
  slug: string;
  /** Batas maksimal jumlah orang dari kolom `guests.max_pax`. */
  maxPax: number;
  /** True selama data tamu masih diambil dari database. */
  isResolving: boolean;
}

/**
 * ===========================================================================
 *  Resolusi data tamu dari URL
 * ===========================================================================
 *  Dua bentuk link didukung:
 *
 *    /?to=Bapak%20Budi&g=7f3a9c   -> nama langsung tampil (instan), slug
 *                                    dipakai untuk tracking + RSVP
 *    /?g=7f3a9c                   -> nama & kuota diambil dari database
 *
 *  `URLSearchParams` otomatis menerjemahkan `+` dan `%20` menjadi spasi.
 *
 *  Efek samping yang disengaja: begitu halaman dibuka dengan `?g=`, link
 *  ditandai "sudah dibuka" (`opened_at`) supaya kamu tahu undangan mana yang
 *  benar-benar sampai ke tamu.
 */
export function useGuest(): ResolvedGuest {
  const params = useSearchParams();

  const slug = (params.get("g") ?? params.get("slug") ?? "").trim();
  const toParam = normaliseGuestParam(
    params.get("to") ?? params.get("kepada") ?? params.get("nama") ?? "",
  );

  // Kalau nama sudah ada di URL, tampilkan langsung tanpa menunggu database.
  // Kalau hanya ada slug, tahan dulu supaya nama tamu tidak "berkedip".
  const [guest, setGuest] = useState<Guest | null>(null);
  const [isResolving, setIsResolving] = useState(Boolean(slug) && !toParam);

  useEffect(() => {
    if (!slug) return;

    let active = true;

    // Fire and forget: kegagalan tracking tidak boleh menghalangi tamu.
    void markGuestOpened(slug);

    fetchGuestBySlug(slug)
      .then((result) => {
        if (active) setGuest(result);
      })
      .catch((error) => console.error("Gagal memuat data tamu:", error))
      .finally(() => {
        if (active) setIsResolving(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  return {
    name: guest?.name || toParam || FALLBACK_NAME,
    slug,
    maxPax: guest?.max_pax ?? DEFAULT_MAX_PAX,
    isResolving,
  };
}

/** Rapikan nilai dari query string: `+` -> spasi, trim, buang sisa kosong. */
function normaliseGuestParam(raw: string): string {
  return raw.replace(/\+/g, " ").trim();
}
