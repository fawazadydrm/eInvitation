"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

import { couple, couplePhoto } from "@/lib/config";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import type { Person } from "@/lib/types";

/**
 * Bagian mempelai: satu bingkai lengkung berisi foto berdua,
 * diikuti data kedua mempelai yang sejajar (kiri & kanan).
 */
export function CoupleProfile() {
  return (
    <section className="section">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ ...viewportOnce, amount: 0.15 }}
        className="flex flex-col items-center text-center"
      >
        <motion.div
          variants={fadeUp}
          className="w-full max-w-sm rounded-b-3xl rounded-t-full border border-gold/40 p-2"
        >
          <div className="relative aspect-[2/3] overflow-hidden rounded-b-2xl rounded-t-full">
            <Image
              src={couplePhoto}
              alt={`${couple.groom.nickname} dan ${couple.bride.nickname}`}
              fill
              placeholder="blur"
              sizes="(max-width: 640px) 90vw, 384px"
              className="object-cover"
            />
          </div>
        </motion.div>

        <div className="mt-12 grid w-full max-w-3xl items-start gap-6 sm:grid-cols-[1fr_auto_1fr]">
          <PersonInfo person={couple.groom} />
          <motion.span
            variants={fadeUp}
            aria-hidden
            className="self-center font-serif text-5xl font-light text-gold"
          >
            &amp;
          </motion.span>
          <PersonInfo person={couple.bride} />
        </div>
      </motion.div>
    </section>
  );
}

function PersonInfo({ person }: { person: Person }) {
  return (
    <motion.article variants={fadeUp} className="flex flex-col items-center">
      <p className="eyebrow">{person.role}</p>
      <h3 className="mt-3 font-serif text-3xl font-medium text-forest">
        {person.fullName}
      </h3>
      <div className="divider my-4" />
      <p className="text-xs uppercase tracking-widest text-charcoal/50">
        {person.childOrder}
      </p>
      <p className="mt-2 font-serif text-lg leading-snug text-forest">
        {person.father}
        <br />&amp; {person.mother}
      </p>
      {person.instagram ? (
        <a
          href={person.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-xs text-forest transition hover:bg-gold/10"
        >
          <Instagram className="h-3.5 w-3.5" aria-hidden />
          {person.instagram.handle}
        </a>
      ) : null}
    </motion.article>
  );
}
