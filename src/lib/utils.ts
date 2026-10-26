import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Tailwind-aware className combiner (clsx + tailwind-merge). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formats an ISO date into Indonesian long form, e.g.
 * "Sabtu, 20 Juni 2026".
 */
export function formatLongDate(iso: string, timeZone?: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).format(new Date(iso));
}

/**
 * Google Calendar accepts timestamps as the compact UTC form
 * "YYYYMMDDTHHMMSSZ". This converts any ISO string into that shape.
 */
export function toGoogleCalendarDate(iso: string): string {
  return new Date(iso)
    .toISOString() // 2026-06-20T02:00:00.000Z
    .replace(/\.\d{3}Z$/, "Z") // drop milliseconds
    .replace(/[-:]/g, ""); // strip separators
}

/** Builds a "Add to Google Calendar" template URL for an event. */
export function buildGoogleCalendarUrl(event: {
  title: string;
  start: string;
  end: string;
  details?: string;
  location?: string;
}): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${toGoogleCalendarDate(event.start)}/${toGoogleCalendarDate(event.end)}`,
    details: event.details ?? "",
    location: event.location ?? "",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Google Maps embed URL that needs no API key (keyless "q + output=embed"). */
export function buildMapsEmbedUrl(query: string): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

/** Deep-link that opens the native Google Maps app / website. */
export function buildMapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/**
 * Link wa.me dengan pesan yang sudah di-encode.
 * `phone` boleh berisi spasi/tanda hubung — yang dipakai hanya angkanya.
 *
 * Dipakai sebagai jalur cadangan kalau pengiriman RSVP ke database gagal,
 * supaya tamu tidak pernah kehilangan ucapannya.
 */
export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

/**
 * The pair of zero-padded digits for a number, used by the countdown cards.
 */
export function pad(value: number): string {
  return String(Math.max(0, value)).padStart(2, "0");
}
