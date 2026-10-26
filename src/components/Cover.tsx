"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MailOpen } from "lucide-react";

import { couple, cover } from "@/lib/config";
import { easeOutSoft } from "@/lib/motion";
import { formatLongDate } from "@/lib/utils";
import { countdownTarget } from "@/lib/config";

/**
 * Cover / Hero lock screen.
 *
 * Rendered as a fixed overlay so it fully covers the invitation until the
 * guest taps "Buka Undangan". The parent unmounts it through
 * <AnimatePresence>, which plays the `exit` animation below.
 */
export function Cover({
  guestName,
  onOpen,
}: {
  guestName: string;
  onOpen: () => void;
}) {
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOutSoft } },
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-forest-dark"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.9, ease: easeOutSoft } }}
    >
      {/* Background photo + gradient scrim for text legibility. */}
      <Image
        src={cover.background}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/85 via-forest/70 to-forest-dark/95" />

      {/* Decorative gold frame. */}
      <div className="pointer-events-none absolute inset-4 rounded-[2rem] border border-gold/25 sm:inset-6" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex w-full max-w-md flex-col items-center px-8 text-center text-cream"
      >
        <motion.p
          variants={item}
          className="text-[0.7rem] uppercase tracking-ultra-wide text-gold-light"
        >
          The Wedding Of
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-5 font-serif text-5xl font-light leading-tight sm:text-6xl"
        >
          {couple.groom.nickname}
          <span className="mx-3 inline-block text-gold">&</span>
          {couple.bride.nickname}
        </motion.h1>

        <motion.p variants={item} className="mt-4 text-sm tracking-wide text-cream/80">
          {formatLongDate(countdownTarget)}
        </motion.p>

        <motion.div variants={item} className="my-8 h-px w-24 bg-gold/50" />

        {/* Dynamic guest block, driven by the ?to= URL parameter. */}
        <motion.div variants={item} className="w-full">
          <p className="text-xs uppercase tracking-widest text-cream/60">
            Kepada Bapak / Ibu / Saudara/i
          </p>
          <p className="mt-2 font-serif text-2xl text-gold-light">{guestName}</p>
        </motion.div>

        <motion.button
          variants={item}
          type="button"
          onClick={onOpen}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="btn-gold mt-9 px-8 py-3.5 text-sm font-semibold shadow-xl shadow-gold/20"
        >
          <MailOpen className="h-4 w-4" aria-hidden />
          Buka Undangan
        </motion.button>

        <motion.p variants={item} className="mt-5 text-[0.65rem] text-cream/50">
          Mohon maaf apabila ada kesalahan penulisan nama dan gelar
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
