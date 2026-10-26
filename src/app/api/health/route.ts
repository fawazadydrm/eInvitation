import { NextResponse } from "next/server";

import { supabase } from "@/lib/supabase";

/**
 * ===========================================================================
 *  Keep-warm endpoint — dipanggil otomatis oleh Vercel Cron
 * ===========================================================================
 *  MASALAH: project Supabase Free di-pause setelah ±7 hari tanpa aktivitas,
 *  dan begitu paused harus di-restore manual dari dashboard. Undangan yang
 *  belum disebar bisa sepi lebih lama dari itu — dan itulah yang bikin harus
 *  "dinyalakan ulang".
 *
 *  SOLUSI: endpoint ini melakukan query kecil ke database setiap hari, jadi
 *  project selalu dianggap aktif dan tidak pernah kena pause.
 *  Jadwalnya ada di `vercel.json`, sehingga tidak butuh layanan cron pihak
 *  ketiga: cukup deploy, lalu selesai — tidak ada yang perlu diurus manual.
 *
 *  Aman diakses siapa pun: tidak mengembalikan data tamu, hanya status.
 */

// Route handler ini wajib selalu dieksekusi — tidak boleh di-cache, kalau
// tidak Vercel bisa mengembalikan respons lama tanpa menyentuh database.
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  // Belum diisi env var-nya: bukan error, cuma belum dikonfigurasi.
  if (!supabase) {
    return NextResponse.json(
      { ok: false, reason: "supabase-not-configured" },
      { status: 200 },
    );
  }

  const startedAt = Date.now();

  // `head: true` -> hanya menjalankan COUNT, tidak menarik baris. Tetap query
  // sungguhan ke database, sehingga aktivitasnya tercatat oleh Supabase.
  const { error } = await supabase
    .from("wishes")
    .select("id", { count: "exact", head: true })
    .limit(1);

  const latencyMs = Date.now() - startedAt;

  if (error) {
    console.error("[health] Supabase tidak merespons:", error.message);
    return NextResponse.json(
      { ok: false, error: error.message, latencyMs },
      { status: 503 },
    );
  }

  return NextResponse.json({
    ok: true,
    latencyMs,
    checkedAt: new Date().toISOString(),
  });
}
