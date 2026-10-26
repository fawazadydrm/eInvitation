import { supabase } from "./supabase";
import { LOCAL_WISHES_KEY, makeId, readJson, writeJson } from "./local-store";
import type { RsvpInput, Wish } from "./types";

/**
 * ===========================================================================
 *  RSVP + ucapan — penulisan
 * ===========================================================================
 *  Satu panggilan menulis dua hal sekaligus lewat RPC `submit_rsvp`:
 *    1. baris di tabel `rsvp` (privat, untuk headcount);
 *    2. baris di tabel `wishes` (publik, untuk buku tamu).
 *
 *  RPC-nya `security definer`, jadi tamu tidak butuh izin INSERT ke tabel mana
 *  pun. Efek sampingnya: insert langsung ke `rsvp`/`wishes` dari client
 *  memang tidak mungkin — semua harus lewat validasi di database.
 *
 *  Kalau tamu punya link personal (`slug`), RPC juga menandai tamu itu di
 *  `guests` supaya rekap kehadiran akurat. Kirim ulang dari tamu yang sama
 *  akan MENIMPA baris RSVP sebelumnya, bukan menambah.
 */
export async function submitRsvp(input: RsvpInput): Promise<Wish> {
  if (supabase) {
    const { data, error } = await supabase.rpc("submit_rsvp", {
      p_slug: input.slug || null,
      p_guest_name: input.guestName,
      p_status: input.status,
      p_guest_count: input.guestCount,
      p_message: input.message,
    });

    if (error) throw new Error(error.message);

    // Fungsi mengembalikan satu baris `wishes`.
    const row = Array.isArray(data) ? data[0] : data;
    return row as Wish;
  }

  // Mode demo: tulis ke localStorage supaya buku tamu tetap hidup.
  const wish: Wish = {
    id: makeId(),
    created_at: new Date().toISOString(),
    guest_id: null,
    guest_name: input.guestName,
    message: input.message,
    is_hidden: false,
  };
  writeJson(LOCAL_WISHES_KEY, [wish, ...readJson<Wish[]>(LOCAL_WISHES_KEY, [])]);
  return wish;
}
