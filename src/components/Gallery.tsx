"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";

import { Lightbox } from "@/components/Lightbox";
import { SectionHeading } from "@/components/SectionHeading";
import { gallery } from "@/lib/config";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

/**
 * Photo gallery: responsive CSS-columns masonry grid with a lightbox.
 *
 * CSS columns give a true masonry flow with natural image heights, so each
 * `Image` keeps its intrinsic width/height from the config.
 */
export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="galeri" className="section">
      <SectionHeading
        eyebrow="Gallery"
        title="Momen Bahagia"
        subtitle="Sekilas cerita yang kami abadikan dalam bingkai."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 columns-2 gap-3 sm:gap-4 lg:columns-3"
      >
        {gallery.map((item, index) => (
          <motion.button
            key={item.src}
            type="button"
            variants={fadeUp}
            onClick={() => setOpenIndex(index)}
            aria-label={`Perbesar ${item.alt}`}
            className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-forest/10 sm:mb-4"
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 320px"
              className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Hover scrim + expand icon. */}
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-forest-dark/0 opacity-0 transition-all duration-300 group-hover:bg-forest-dark/40 group-hover:opacity-100">
              <Expand className="h-6 w-6 text-cream" />
            </span>
          </motion.button>
        ))}
      </motion.div>

      <Lightbox
        items={gallery}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </section>
  );
}
