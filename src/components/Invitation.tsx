"use client";

import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";

import { Cover } from "@/components/Cover";
import { CoupleProfile } from "@/components/CoupleProfile";
import { EventDetails } from "@/components/EventDetails";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { GiftSection } from "@/components/GiftSection";
import { Hero } from "@/components/Hero";
import { LoveStory } from "@/components/LoveStory";
import { MusicPlayer } from "@/components/MusicPlayer";
import { RsvpSection } from "@/components/RsvpSection";
import { couple } from "@/lib/config";
import { useGuest } from "@/hooks/useGuest";
import { useScrollLock } from "@/hooks/useScrollLock";

/**
 * Top-level orchestrator for the single-page invitation.
 *
 * Responsibilities:
 *  - resolve the guest dari URL (`?to=` / `?g=`) lewat `useGuest()`;
 *  - lock body scroll selama cover masih menutupi halaman;
 *  - mount konten + autoplay musik saat tamu menekan "Buka Undangan".
 */
export function Invitation() {
  const { name: guestName, slug, maxPax, isResolving } = useGuest();
  const [isOpen, setIsOpen] = useState(false);

  // No scrolling behind the cover.
  useScrollLock(!isOpen);

  const handleOpen = useCallback(() => {
    setIsOpen(true);
    // Make sure the guest starts at the top of the invitation.
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  // Kalau nama tamu harus diambil dulu dari database (link `?g=` tanpa `?to=`),
  // tahan sebentar supaya nama di cover tidak berkedip.
  if (isResolving) return <GuestResolvingScreen />;

  return (
    <>
      {/* Cover lock screen — animates out via AnimatePresence. */}
      <AnimatePresence>
        {!isOpen ? (
          <Cover key="cover" guestName={guestName} onOpen={handleOpen} />
        ) : null}
      </AnimatePresence>

      {/* Scrolling invitation, mounted only after the cover is dismissed so
          every whileInView entrance animation plays for the guest. */}
      {isOpen ? (
        <main>
          <Hero />
          <CoupleProfile />
          <EventDetails />
          <LoveStory />
          <Gallery />
          <GiftSection />
          <RsvpSection guestName={guestName} slug={slug} maxPax={maxPax} />
          <Footer />
        </main>
      ) : null}

      {/* Floating background-music control; autoplays once opened. */}
      <MusicPlayer autoPlay={isOpen} />
    </>
  );
}

/** Layar singkat sambil menunggu nama tamu dari database (biasanya < 500 ms). */
function GuestResolvingScreen() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-forest-dark">
      <p className="font-serif text-2xl font-light tracking-widest text-cream/80">
        {couple.groom.nickname} &amp; {couple.bride.nickname}
      </p>
    </main>
  );
}
