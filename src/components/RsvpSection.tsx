"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";

import { RSVPForm } from "@/components/RSVPForm";
import { SectionHeading } from "@/components/SectionHeading";
import { WishList } from "@/components/WishList";
import { WISHES_PAGE_SIZE, fetchWishes } from "@/lib/wishes";
import type { Wish } from "@/lib/types";

/**
 * Container for the guest book: owns the wish list state and glues the form to
 * the list. A submitted wish is prepended immediately (optimistic UI), so the
 * guest sees their own message without waiting for a refetch.
 *
 * Kegagalan pemuatan dibedakan dari "memang belum ada ucapan" lewat `error`,
 * supaya tamu tidak menyimpulkan buku tamunya kosong padahal servernya yang
 * sedang bermasalah.
 */
export function RsvpSection({
  guestName,
  slug,
  maxPax,
}: {
  guestName: string;
  slug: string;
  maxPax: number;
}) {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);

  /** Muat halaman pertama — dipakai saat mount dan oleh tombol "Coba Lagi". */
  const loadFirstPage = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const firstPage = await fetchWishes(1);
      setWishes(firstPage);
      setPage(1);
      setHasMore(firstPage.length === WISHES_PAGE_SIZE);
    } catch (err) {
      console.error("Gagal memuat ucapan:", err);
      setError("Daftar ucapan tidak bisa dimuat.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadFirstPage();
  }, [loadFirstPage]);

  const handleLoadMore = useCallback(async () => {
    const nextPage = page + 1;
    setIsLoadingMore(true);
    try {
      const more = await fetchWishes(nextPage);
      // Guard against duplicates (e.g. a wish submitted between pages).
      setWishes((prev) => {
        const seen = new Set(prev.map((w) => w.id));
        return [...prev, ...more.filter((w) => !seen.has(w.id))];
      });
      setPage(nextPage);
      setHasMore(more.length === WISHES_PAGE_SIZE);
    } catch (err) {
      // Daftar yang sudah tampil dibiarkan; tombolnya tetap bisa ditekan lagi.
      console.error("Gagal memuat ucapan:", err);
    } finally {
      setIsLoadingMore(false);
    }
  }, [page]);

  const handleSubmitted = useCallback((wish: Wish) => {
    setWishes((prev) => [wish, ...prev]);
  }, []);

  return (
    <section id="rsvp" className="section">
      <SectionHeading
        eyebrow="RSVP"
        title="Buku Tamu"
        subtitle="Kirimkan doa dan ucapan terbaik Anda, serta konfirmasi kehadiran Anda."
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="mt-14 grid gap-6 lg:grid-cols-2"
      >
        <RSVPForm
          defaultName={guestName}
          slug={slug}
          maxPax={maxPax}
          onSubmitted={handleSubmitted}
        />
        <WishList
          wishes={wishes}
          isLoading={isLoading}
          error={error}
          isLoadingMore={isLoadingMore}
          hasMore={hasMore}
          onLoadMore={handleLoadMore}
          onRetry={loadFirstPage}
        />
      </motion.div>
    </section>
  );
}
