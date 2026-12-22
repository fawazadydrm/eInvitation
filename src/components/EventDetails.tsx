"use client";

import { motion } from "framer-motion";
import { CalendarPlus, Clock, MapPin, Navigation } from "lucide-react";

import { Countdown } from "@/components/Countdown";
import { SectionHeading } from "@/components/SectionHeading";
import { couple, countdownTarget, events } from "@/lib/config";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import type { WeddingEvent } from "@/lib/types";
import { buildGoogleCalendarUrl, buildMapsEmbedUrl, buildMapsSearchUrl } from "@/lib/utils";

/**
 * Nama pasangan untuk judul acara di Google Calendar.
 * Diambil dari config supaya ikut berubah saat nama mempelai diganti.
 */
const COUPLE_NAMES = `${couple.groom.nickname} & ${couple.bride.nickname}`;

/**
 * Event details: live countdown, then one card per ceremony (Akad & Resepsi).
 * Each card carries an "Add to Calendar" action, an embedded map and a
 * "Buka di Google Maps" deep link.
 */
export function EventDetails() {
  return (
    <section id="acara" className="section">
      <SectionHeading
        eyebrow="Save The Date"
        title="Rangkaian Acara"
        subtitle="Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan resepsi pernikahan kami."
      />

      {/* Countdown ke acara utama (resepsi). */}
      <div className="mx-auto mt-12 max-w-2xl">
        <p className="eyebrow mb-4 text-center">Menuju Resepsi</p>
        <Countdown targetIso={countdownTarget} />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 grid gap-8 md:grid-cols-2"
      >
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </motion.div>
    </section>
  );
}

function EventCard({ event }: { event: WeddingEvent }) {
  const calendarUrl = buildGoogleCalendarUrl({
    title: `${event.title} — ${COUPLE_NAMES}`,
    start: event.start,
    end: event.end,
    details: `Lokasi: ${event.venue}, ${event.address}`,
    location: `${event.venue}, ${event.address}`,
  });

  return (
    <motion.article
      variants={fadeUp}
      className="flex flex-col overflow-hidden rounded-3xl border border-forest/10 bg-white/80 shadow-sm backdrop-blur"
    >
      <div className="p-7">
        <h3 className="font-serif text-2xl text-forest">{event.title}</h3>

        <div className="mt-5 space-y-4 text-sm">
          {/* Date + time + timezone */}
          <div className="flex gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden />
            <div>
              <p className="font-medium text-charcoal">{event.dateLabel}</p>
              <p className="text-charcoal/70">
                {event.timeLabel} <span className="text-charcoal/50">{event.timezone}</span>
              </p>
            </div>
          </div>

          {/* Venue + address */}
          <div className="flex gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden />
            <div>
              <p className="font-medium text-charcoal">{event.venue}</p>
              <p className="leading-relaxed text-charcoal/70">{event.address}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline py-2.5 text-xs"
          >
            <CalendarPlus className="h-4 w-4" aria-hidden />
            Tambah ke Kalender
          </a>
          <a
            href={buildMapsSearchUrl(event.mapsQuery)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold py-2.5 text-xs"
          >
            <Navigation className="h-4 w-4" aria-hidden />
            Buka di Google Maps
          </a>
        </div>
      </div>

      {/* Keyless Google Maps embed. */}
      <div className="mt-auto h-56 w-full border-t border-forest/10">
        <iframe
          title={`Peta lokasi ${event.venue}`}
          src={buildMapsEmbedUrl(event.mapsQuery)}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full"
        />
      </div>
    </motion.article>
  );
}
