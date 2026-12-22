"use client";

import { useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";

import { cn } from "@/lib/utils";

/** Lama tiap foto tampil sebelum berganti. */
const SLIDE_MS = 5000;

/**
 * Slideshow latar cover dengan transisi crossfade.
 * Semua foto ditumpuk, hanya opacity yang berubah, jadi tidak ada kedipan.
 * Kalau fotonya cuma satu, tampil diam seperti biasa.
 */
export function CoverSlideshow({ slides }: { slides: StaticImageData[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % slides.length),
      SLIDE_MS,
    );
    return () => window.clearInterval(id);
  }, [slides.length]);

  return (
    <>
      {slides.map((photo, index) => (
        <Image
          key={photo.src}
          src={photo}
          alt=""
          fill
          priority={index === 0}
          loading={index === 0 ? undefined : "eager"}
          placeholder="blur"
          sizes="(orientation: landscape) 50vw, 100vw"
          className={cn(
            "object-cover object-[center_85%] transition-[opacity,transform] ease-in-out [transition-duration:1500ms,6500ms] motion-reduce:transition-none",
            index === active ? "opacity-100" : "opacity-0",
            slides.length > 1 && index === active ? "scale-105" : "scale-100",
          )}
        />
      ))}
    </>
  );
}
