import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";
import { AppToaster } from "@/components/AppToaster";
import { couple, events } from "@/lib/config";

/**
 * Self-hosted fonts (downloaded and served by Next.js at build time).
 * `variable` exposes them as CSS variables that Tailwind maps to
 * `font-serif` / `font-sans` in `tailwind.config.ts`.
 */
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const COUPLE_NAMES = `${couple.groom.nickname} & ${couple.bride.nickname}`;

const TITLE = `Undangan Pernikahan · ${COUPLE_NAMES}`;
const DESCRIPTION = `Undangan pernikahan digital ${COUPLE_NAMES}. ${
  events[0]?.dateLabel ?? ""
}`;

/**
 * Base URL untuk metadata (og:image, canonical).
 *
 * Di Vercel, `VERCEL_URL` sudah terisi otomatis sehingga tidak perlu diatur.
 * Isi `NEXT_PUBLIC_SITE_URL` kalau memakai domain sendiri, mis.
 * https://undangan-hendi-dina.com
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: TITLE,
  description: DESCRIPTION,
  // Undangan ini acara privat — jangan sampai muncul di hasil pencarian Google.
  // Hapus baris `robots` kalau justru ingin terindeks.
  robots: { index: false, follow: false },
  openGraph: {
    title: TITLE,
    description: "Kami mengundang Anda untuk berbagi kebahagiaan di hari kami.",
    type: "website",
    url: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: "#2C3E35",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
        {/* Toast notifications (copy account number, RSVP submit, ...). */}
        <AppToaster />
      </body>
    </html>
  );
}
