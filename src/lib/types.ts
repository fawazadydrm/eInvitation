/**
 * Shared domain types for the invitation.
 */

export type AttendanceStatus = "hadir" | "tidak_hadir";

/**
 * Baris buku tamu publik (tabel `wishes`).
 * Perhatikan: status kehadiran TIDAK ikut di sini — data RSVP bersifat privat
 * dan hanya bisa dilihat oleh pemilik undangan lewat dashboard.
 */
export interface Wish {
  id: string;
  created_at: string;
  guest_id: string | null;
  guest_name: string;
  message: string;
  is_hidden: boolean;
}

/** Proyeksi publik dari tabel `guests` (hasil RPC `get_guest`). */
export interface Guest {
  id: string;
  name: string;
  max_pax: number;
}

/** Payload yang dikirim tamu lewat RPC `submit_rsvp`. */
export interface RsvpInput {
  /** Slug dari URL `?g=`, kosong untuk tamu tanpa link personal. */
  slug: string;
  guestName: string;
  status: AttendanceStatus;
  guestCount: number;
  message: string;
}

/** A person in the couple. */
export interface Person {
  /** Short label used for the "The Groom" / "The Bride" heading. */
  role: string;
  /**
   * Nama lengkap, mis. "Hendi Setiawan".
   * Kosongkan ("") kalau tidak perlu baris ini — barisnya akan tampil kosong.
   */
  fullName: string;
  /** Nickname shown in large display type. */
  nickname: string;
  /** Optional one-line bio. */
  bio: string;
  photo: string;
  /** Child-order line, e.g. "Putra pertama dari". */
  childOrder: string;
  /** Parents line. */
  parents: string;
  instagram?: {
    handle: string;
    url: string;
  };
}

/** A ceremony / reception card. */
export interface WeddingEvent {
  id: string;
  title: string;
  /** ISO-8601 string WITH an offset, e.g. "2026-06-20T09:00:00+07:00". */
  start: string;
  /** ISO-8601 string with an offset; same as `start` for point-in-time events. */
  end: string;
  /** Human readable date, e.g. "Sabtu, 20 Juni 2026". */
  dateLabel: string;
  /** Human readable time range, e.g. "09.00 - 11.00". */
  timeLabel: string;
  timezone: "WIB" | "WITA" | "WIT";
  venue: string;
  address: string;
  /** Free-text location query used for the Google Maps embed / link. */
  mapsQuery: string;
}

export interface StoryMilestone {
  year: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface BankAccount {
  id: string;
  /** "BCA", "Mandiri", ... */
  bank: string;
  accountNumber: string;
  accountName: string;
}

export interface EWallet {
  id: string;
  provider: string;
  number: string;
  accountName: string;
}
