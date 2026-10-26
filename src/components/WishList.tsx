"use client";

import { motion } from "framer-motion";
import { AlertTriangle, MessageCircleHeart, RefreshCw } from "lucide-react";

import { formatRelative } from "@/lib/format";
import type { Wish } from "@/lib/types";

/**
 * Daftar ucapan yang bisa di-scroll dan dipaginasi (terbaru dulu).
 * Murni presentasional — data & paging tinggal di <RsvpSection />.
 *
 * Hanya nama, waktu dan ucapan yang ditampilkan. Status kehadiran sengaja
 * TIDAK dipublikasikan (lihat `supabase/migrations/0001_init.sql`).
 *
 * Kalau `error` terisi, kita TIDAK menampilkan "belum ada ucapan" — itu akan
 * menyesatkan tamu, seolah buku tamunya memang kosong padahal servernya yang
 * bermasalah.
 */
export function WishList({
  wishes,
  isLoading,
  error,
  isLoadingMore,
  hasMore,
  onLoadMore,
  onRetry,
}: {
  wishes: Wish[];
  isLoading: boolean;
  /** Pesan error saat pemuatan pertama gagal; `null` kalau normal. */
  error: string | null;
  isLoadingMore: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  onRetry: () => void;
}) {
  return (
    <div className="card flex h-full flex-col">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-serif text-xl text-forest">
          <MessageCircleHeart className="h-5 w-5 text-gold-dark" aria-hidden />
          Ucapan & Doa
        </h3>
        {!error ? (
          <span className="rounded-full bg-forest/5 px-3 py-1 text-xs text-charcoal/60">
            {wishes.length} ditampilkan
          </span>
        ) : null}
      </div>

      {/* Scrollable region keeps the column height predictable on desktop. */}
      <div className="scrollbar-thin max-h-[26rem] flex-1 space-y-3 overflow-y-auto pr-1">
        {isLoading ? (
          <SkeletonList />
        ) : error ? (
          <ErrorState message={error} onRetry={onRetry} />
        ) : wishes.length === 0 ? (
          <p className="py-10 text-center text-sm text-charcoal/50">
            Belum ada ucapan. Jadilah yang pertama! ✨
          </p>
        ) : (
          wishes.map((wish, index) => (
            <WishItem key={wish.id} wish={wish} index={index} />
          ))
        )}
      </div>

      {hasMore && !error ? (
        <button
          type="button"
          onClick={onLoadMore}
          disabled={isLoadingMore}
          className="btn-outline mt-4 w-full py-2.5 text-xs"
        >
          {isLoadingMore ? "Memuat…" : "Tampilkan Lebih Banyak"}
        </button>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  States                                                                     */
/* -------------------------------------------------------------------------- */

/** Ditampilkan saat daftar ucapan gagal dimuat dari server. */
function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-8 text-center">
      <AlertTriangle className="h-6 w-6 text-amber-600" aria-hidden />
      <p className="text-sm font-medium text-amber-900">{message}</p>
      <p className="text-xs leading-relaxed text-amber-800/80">
        Ini bukan berarti belum ada ucapan — koneksi ke server sedang bermasalah.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="btn-outline mt-1 border-amber-300 px-4 py-2 text-xs hover:border-amber-500 hover:bg-amber-100/60"
      >
        <RefreshCw className="h-3.5 w-3.5" aria-hidden />
        Coba Lagi
      </button>
    </div>
  );
}

function WishItem({ wish, index }: { wish: Wish; index: number }) {
  const initial = wish.guest_name.trim().charAt(0).toUpperCase() || "?";

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
      className="rounded-xl border border-forest/10 bg-white/70 p-4"
    >
      <header className="flex items-center gap-3">
        {/* Avatar from the guest's initial. */}
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest/10 font-serif text-sm text-forest">
          {initial}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-charcoal">
            {wish.guest_name}
          </p>
          <p className="text-[0.65rem] text-charcoal/45">
            {formatRelative(wish.created_at)}
          </p>
        </div>
      </header>

      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-charcoal/80">
        {wish.message}
      </p>
    </motion.article>
  );
}

function SkeletonList() {
  return (
    <div className="space-y-3">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="animate-pulse rounded-xl border border-forest/10 bg-white/60 p-4"
        >
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-forest/10" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-1/3 rounded bg-forest/10" />
              <div className="h-2 w-1/4 rounded bg-forest/10" />
            </div>
          </div>
          <div className="mt-3 h-3 w-full rounded bg-forest/10" />
          <div className="mt-2 h-3 w-2/3 rounded bg-forest/10" />
        </div>
      ))}
    </div>
  );
}
