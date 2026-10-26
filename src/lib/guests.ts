import { supabase } from "./supabase";
import type { Guest } from "./types";

/**
 * ===========================================================================
 *  Daftar tamu (tabel `guests`)
 * ===========================================================================
 *  Tabel `guests` sengaja tidak bisa diakses langsung oleh tamu (RLS tanpa
 *  policy). Semua akses lewat RPC `security definer` di bawah, sehingga tamu
 *  tidak mungkin membaca daftar undangan orang lain.
 */

/**
 * Ambil nama + kuota orang untuk sebuah slug.
 * Mengembalikan `null` kalau slug tidak dikenal — pemanggil sebaiknya
 * fallback ke parameter `?to=`.
 */
export async function fetchGuestBySlug(slug: string): Promise<Guest | null> {
  if (!slug) return null;

  // Mode demo tanpa Supabase: pakai nama dari `?to=` saja.
  if (!supabase) return null;

  const { data, error } = await supabase.rpc("get_guest", { p_slug: slug });
  if (error) throw new Error(error.message);

  // RPC yang mengembalikan satu baris bisa datang sebagai objek atau array.
  const row = Array.isArray(data) ? data[0] : data;
  return (row as Guest) ?? null;
}

/**
 * Tandai link sudah dibuka (mengisi `opened_at` sekali saja).
 * Sengaja "fire and forget": kegagalan tidak boleh menghalangi tamu
 * membuka undangan, jadi error hanya dicatat di console.
 */
export async function markGuestOpened(slug: string): Promise<void> {
  if (!slug || !supabase) return;

  const { error } = await supabase.rpc("mark_guest_opened", { p_slug: slug });
  if (error) console.warn("Gagal menandai link sebagai dibuka:", error.message);
}
