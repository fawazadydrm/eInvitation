"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Loader2,
  MessageCircle,
  Send,
  User,
  Users,
} from "lucide-react";
import { toast } from "sonner";

import { contact } from "@/lib/config";
import { submitRsvp } from "@/lib/rsvp";
import type { AttendanceStatus, RsvpInput, Wish } from "@/lib/types";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface FormState {
  guestName: string;
  status: AttendanceStatus;
  guestCount: number;
  message: string;
}

const MAX_MESSAGE = 500;

/**
 * RSVP + wishes form (Buku Tamu).
 *
 * Satu kali submit mengirim RSVP *dan* ucapan dalam satu transaksi (RPC
 * `submit_rsvp`), lalu mengembalikan baris `wishes` yang baru dibuat supaya
 * `onSubmitted` bisa langsung menampilkannya tanpa refetch.
 *
 * Nama diisi otomatis dari `?to=` / `?g=`, dan jumlah kehadiran dibatasi oleh
 * `maxPax` yang datang dari kolom `guests.max_pax`.
 *
 * JALUR CADANGAN: kalau pengiriman ke database gagal (mis. Supabase sedang
 * bermasalah), form menawarkan tombol "Kirim via WhatsApp" dengan isi pesan
 * yang sudah disiapkan. Jadi tidak ada ucapan tamu yang hilang, dan kalian
 * tidak perlu memantau backend di hari-H.
 */
export function RSVPForm({
  defaultName,
  slug,
  maxPax,
  onSubmitted,
}: {
  defaultName: string;
  slug: string;
  maxPax: number;
  onSubmitted: (wish: Wish) => void;
}) {
  const [form, setForm] = useState<FormState>({
    guestName: defaultName,
    status: "hadir",
    guestCount: 1,
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitFailed, setSubmitFailed] = useState(false);

  // Isi nama begitu resolusi tamu dari URL/database selesai.
  useEffect(() => {
    setForm((prev) => (prev.guestName ? prev : { ...prev, guestName: defaultName }));
  }, [defaultName]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.guestName.trim()) next.guestName = "Nama wajib diisi.";
    if (!form.message.trim()) next.message = "Ucapan & doa wajib diisi.";
    if (form.status === "hadir" && (form.guestCount < 1 || form.guestCount > maxPax)) {
      next.guestCount = `Jumlah kehadiran antara 1 - ${maxPax} orang.`;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) {
      toast.error("Mohon lengkapi data terlebih dahulu.");
      return;
    }

    setIsSubmitting(true);
    setSubmitFailed(false);
    try {
      const payload: RsvpInput = {
        slug,
        guestName: form.guestName.trim(),
        status: form.status,
        guestCount: form.status === "hadir" ? form.guestCount : 0,
        message: form.message.trim(),
      };

      const created = await submitRsvp(payload);
      onSubmitted(created);
      toast.success("Terima kasih! Ucapan Anda telah terkirim.");

      // Reset the message, keep the name for convenience.
      setForm((prev) => ({ ...prev, message: "", guestCount: 1 }));
    } catch (error) {
      console.error(error);
      toast.error("Gagal mengirim. Silakan coba lagi atau kirim via WhatsApp.");
      setSubmitFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Pesan siap-kirim untuk jalur cadangan — tamu tidak perlu mengetik ulang.
  const waHref = buildWhatsAppUrl(
    contact.whatsapp,
    [
      `Assalamualaikum ${contact.whatsappName}, saya ${form.guestName.trim() || "-"}.`,
      "",
      form.status === "hadir"
        ? `Konfirmasi kehadiran: Hadir (${form.guestCount} orang)`
        : "Konfirmasi kehadiran: Tidak hadir",
      "",
      `Ucapan & doa: ${form.message.trim() || "-"}`,
    ].join("\n"),
  );

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="card space-y-5"
      noValidate
    >
      {/* Name */}
      <Field label="Nama" htmlFor="guestName" error={errors.guestName}>
        <div className="relative">
          <User
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40"
            aria-hidden
          />
          <input
            id="guestName"
            type="text"
            value={form.guestName}
            onChange={(e) => update("guestName", e.target.value)}
            placeholder="Nama Anda"
            className="input pl-11"
            autoComplete="name"
          />
        </div>
      </Field>

      {/* Attendance status */}
      <Field label="Konfirmasi Kehadiran" error={errors.status}>
        <div className="grid grid-cols-2 gap-3">
          <StatusOption
            active={form.status === "hadir"}
            onClick={() => update("status", "hadir")}
            label="Hadir"
            hint="Insya Allah datang"
          />
          <StatusOption
            active={form.status === "tidak_hadir"}
            onClick={() => update("status", "tidak_hadir")}
            label="Tidak Hadir"
            hint="Mengirim doa"
          />
        </div>
      </Field>

      {/* Guest count (only relevant when attending) */}
      {form.status === "hadir" ? (
        <Field
          label="Jumlah Kehadiran"
          htmlFor="guestCount"
          error={errors.guestCount}
          hint={`Maks. ${maxPax} orang`}
        >
          <div className="relative">
            <Users
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40"
              aria-hidden
            />
            <input
              id="guestCount"
              type="number"
              min={1}
              max={maxPax}
              value={form.guestCount}
              onChange={(e) => update("guestCount", Number(e.target.value))}
              className="input pl-11"
            />
          </div>
        </Field>
      ) : null}

      {/* Message */}
      <Field
        label="Ucapan & Doa"
        htmlFor="message"
        error={errors.message}
        hint={`${form.message.length}/${MAX_MESSAGE}`}
      >
        <textarea
          id="message"
          value={form.message}
          onChange={(e) => update("message", e.target.value.slice(0, MAX_MESSAGE))}
          rows={4}
          placeholder="Tuliskan ucapan dan doa terbaik Anda…"
          className="input resize-none"
        />
      </Field>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full py-3.5"
      >
        {isSubmitting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        ) : (
          <Send className="h-4 w-4" aria-hidden />
        )}
        {isSubmitting ? "Mengirim…" : "Kirim Ucapan"}
      </button>

      {/* Fallback: backend sedang bermasalah, tawarkan jalur WhatsApp. */}
      {submitFailed ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
          <p className="flex items-center gap-2 text-sm font-medium text-amber-900">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden />
            Ucapan Anda belum terkirim
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-amber-800/85">
            Koneksi ke server sedang bermasalah. Kirim lewat WhatsApp supaya tetap
            sampai — pesannya sudah kami siapkan, Anda tinggal menekan kirim.
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline mt-3 w-full border-amber-300 py-2.5 text-xs hover:border-amber-500 hover:bg-amber-100/60"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden />
            Kirim via WhatsApp
          </a>
        </div>
      ) : null}

      <p className="text-center text-[0.65rem] leading-relaxed text-charcoal/45">
        Ucapan Anda akan ditampilkan secara publik di buku tamu.
        Mohon tidak mencantumkan data pribadi.
      </p>
    </motion.form>
  );
}

/* -------------------------------------------------------------------------- */
/*  Small building blocks                                                      */
/* -------------------------------------------------------------------------- */

function Field({
  label,
  htmlFor,
  error,
  hint,
  children,
}: {
  label: string;
  htmlFor?: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label
          htmlFor={htmlFor}
          className="text-xs font-medium uppercase tracking-widest text-charcoal/60"
        >
          {label}
        </label>
        {hint ? <span className="text-[0.65rem] text-charcoal/40">{hint}</span> : null}
      </div>
      {children}
      {error ? <p className="mt-1.5 text-xs text-red-600">{error}</p> : null}
    </div>
  );
}

function StatusOption({
  active,
  onClick,
  label,
  hint,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  hint: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-xl border px-4 py-3 text-left transition",
        active
          ? "border-gold bg-gold/10 shadow-sm"
          : "border-forest/15 bg-white hover:border-forest/30",
      )}
    >
      <span
        className={cn(
          "block text-sm font-medium",
          active ? "text-forest" : "text-charcoal/80",
        )}
      >
        {label}
      </span>
      <span className="mt-0.5 block text-[0.7rem] text-charcoal/50">{hint}</span>
    </button>
  );
}
