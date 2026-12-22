"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

import { couple, cover, countdownTarget } from "@/lib/config";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { formatLongDate } from "@/lib/utils";

/**
 * Opening hero shown immediately after the cover is dismissed.
 * Re-states the couple, the date and the Qur'anic quote with a staggered
 * entrance so the "unlock" feels like a reveal.
 */
export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-forest-dark">
      <Image
        src={cover.background}
        alt=""
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        className="object-cover object-[center_80%] opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/80 via-forest/70 to-forest-dark/95" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="section relative z-10 flex flex-col items-center text-center text-cream"
      >
        <motion.p variants={fadeUp} className="eyebrow text-gold-light">
          Undangan Pernikahan
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="mt-6 font-serif text-5xl font-light leading-[1.1] sm:text-7xl"
        >
          {couple.groom.nickname}
          <span className="mx-4 inline-block text-gold">&</span>
          {couple.bride.nickname}
        </motion.h1>

        <motion.p variants={fadeUp} className="mt-6 text-sm tracking-widest text-cream/80">
          {formatLongDate(countdownTarget)}
        </motion.p>

        <motion.div variants={fadeUp} className="my-10 max-w-xl">
          <div className="divider mb-6" />
          <p className="font-serif text-lg italic leading-relaxed text-cream/90 sm:text-xl">
            {cover.quote}
          </p>
          <p className="mt-4 text-xs uppercase tracking-widest text-gold-light">
            {cover.quoteSource}
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="absolute bottom-10 flex flex-col items-center gap-1 text-cream/60"
        >
          <span className="text-[0.6rem] uppercase tracking-widest">Geser ke bawah</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </motion.div>
      </motion.div>
    </section>
  );
}
