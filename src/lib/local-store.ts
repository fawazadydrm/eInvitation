/**
 * Penyimpanan lokal untuk mode demo.
 *
 * Dipakai HANYA kalau env var Supabase belum diisi, supaya undangan tetap
 * bisa diklik-klik sebelum backend-nya siap. Begitu kredensial Supabase ada,
 * semua fungsi di `wishes.ts` / `rsvp.ts` langsung memakai database.
 */

const PREFIX = "einvitation:";

/** Key bersama: buku tamu lokal dipakai oleh `wishes.ts` (baca) dan `rsvp.ts` (tulis). */
export const LOCAL_WISHES_KEY = `${PREFIX}wishes`;

/** Baca JSON dari localStorage dengan aman (return `fallback` kalau rusak). */
export function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    return JSON.parse(window.localStorage.getItem(key) ?? "null") ?? fallback;
  } catch {
    return fallback;
  }
}

/** Tulis JSON ke localStorage. */
export function writeJson<T>(key: string, value: T): void {
  window.localStorage.setItem(key, JSON.stringify(value));
}

/** Id acak — cukup untuk data demo di localStorage. */
export function makeId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `local-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
