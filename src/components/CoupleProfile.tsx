"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

import { couple } from "@/lib/config";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import type { Person } from "@/lib/types";

/**
 * ===========================================================================
 *  Kenapa layout-nya pakai subgrid
 * ===========================================================================
 *  Dengan `grid-cols-2` biasa, kedua kolom itu independen: tinggi tiap baris
 *  dihitung sendiri-sendiri. Begitu nama bapak & ibu di satu kolom bungkus
 *  jadi 2 baris sementara kolom sebelah 2 baris dengan panjang berbeda, semua
 *  elemen di bawahnya (bio, tombol Instagram) jadi tidak sejajar.
 *
 *  Solusinya: baris milik parent dipakai bersama oleh kedua kartu lewat
 *  `grid-template-rows: subgrid`, jadi tiap bagian selalu sejajar antar kolom
 *  berapa pun panjang teksnya.
 *
 *  ATURAN: `repeat(9, auto)` dan `md:row-span-9` di bawah harus SAMA dengan
 *  jumlah elemen langsung di dalam <PersonCard> (foto, role, nickname, nama
 *  lengkap, divider, urutan anak, nama orang tua, bio, instagram).
 *
 *  Keduanya hanya aktif dari `md` ke atas. Di mobile undangan tetap satu
 *  kolom seperti biasa, dan `gap-14` tetap hanya memberi jarak antar kartu.
 *  Kalau browser tidak mendukung subgrid, `md:row-span-9` + baris `auto`
 *  membuat tampilannya kembali seperti semula (aman, tidak rusak).
 * ===========================================================================
 */
export function CoupleProfile() {
  return (
    <section className="section">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid gap-14 md:grid-cols-2 md:gap-x-10 md:gap-y-0 md:[grid-template-rows:repeat(9,auto)]"
      >
        <PersonCard person={couple.groom} />
        <PersonCard person={couple.bride} />
      </motion.div>
    </section>
  );
}

function PersonCard({ person }: { person: Person }) {
  return (
    <motion.article
      variants={fadeUp}
      className="grid justify-items-center text-center md:row-span-9 md:[grid-template-rows:subgrid]"
    >
      {/* 1 — Arch-shaped portrait frame (a signature of luxury invites). */}
      <div className="relative h-72 w-56 overflow-hidden rounded-t-full rounded-b-3xl border border-gold/40 p-2 sm:h-80 sm:w-64">
        <div className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-2xl">
          <Image
            src={person.photo}
            alt={person.fullName || person.nickname}
            fill
            sizes="(max-width: 768px) 60vw, 256px"
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>

      {/* 2 */}
      <p className="eyebrow mt-7">{person.role}</p>

      {/* 3 */}
      <h3 className="mt-3 font-serif text-3xl font-medium text-forest">
        {person.nickname}
      </h3>

      {/* 4 — Tetap dirender walau `fullName` kosong, supaya jumlah baris kedua
             kartu tidak berubah dan subgrid tetap sejajar. */}
      <p className="mt-1 text-sm text-balance text-charcoal/70">
        {person.fullName}
      </p>

      {/* 5 */}
      <div className="divider my-5" />

      {/* 6 */}
      <p className="text-xs uppercase tracking-widest text-charcoal/50">
        {person.childOrder}
      </p>

      {/* 7 — `text-balance` bikin bungkus barisnya rata, bukan menggantung. */}
      <p className="mt-2 max-w-xs text-balance font-serif text-lg leading-snug text-forest">
        {person.parents}
      </p>

      {/* 8 */}
      <p className="mt-5 max-w-xs text-sm italic leading-relaxed text-charcoal/70">
        {person.bio}
      </p>

      {/* 9 — Selalu dirender (walau kosong) supaya jumlah baris kedua kartu
             tetap sama dan subgrid tidak bergeser. */}
      <div className="mt-6">
        {person.instagram ? (
          <a
            href={person.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-xs text-forest transition hover:bg-gold/10"
          >
            <Instagram className="h-3.5 w-3.5" aria-hidden />
            {person.instagram.handle}
          </a>
        ) : null}
      </div>
    </motion.article>
  );
}
