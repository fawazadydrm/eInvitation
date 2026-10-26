import { supabase } from "./supabase";
import { LOCAL_WISHES_KEY, readJson } from "./local-store";
import type { Wish } from "./types";

/**
 * ===========================================================================
 *  Buku tamu — pembacaan
 * ===========================================================================
 *  Hanya untuk membaca. Penulisan TIDAK dilakukan langsung ke tabel, tapi
 *  lewat RPC `submit_rsvp` (lihat `rsvp.ts`) supaya RSVP dan ucapan tersimpan
 *  dalam satu transaksi dan tetap idempoten.
 */

const PAGE_SIZE = 5;

/** Jumlah ucapan per halaman — dipakai juga oleh tombol "Tampilkan Lebih Banyak". */
export const WISHES_PAGE_SIZE = PAGE_SIZE;

/**
 * Ambil satu halaman ucapan, terbaru dulu.
 * @param page nomor halaman, dimulai dari 1.
 */
export async function fetchWishes(page = 1): Promise<Wish[]> {
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  if (supabase) {
    const { data, error } = await supabase
      .from("wishes")
      .select("*")
      // RLS sudah memfilter ini; filter eksplisit sebagai pengaman kedua.
      .eq("is_hidden", false)
      .order("created_at", { ascending: false })
      .range(from, to);

    if (error) throw new Error(error.message);
    return (data ?? []) as Wish[];
  }

  // Mode demo: data dari localStorage.
  const all = readJson<Wish[]>(LOCAL_WISHES_KEY, []).sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );
  return all.slice(from, to + 1);
}
