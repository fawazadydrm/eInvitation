# Undangan Pernikahan Digital (Digital Wedding Invitation)

A modern, mobile-first, highly interactive wedding-invitation website:

**Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide React · Supabase (PostgreSQL)**

---

## ✨ Features

| Section | Highlights |
| --- | --- |
| **Cover / Lock screen** | Dynamic guest name from `?to=Nama` **or** resolved from the database via `?g=<slug>`, "Buka Undangan" button that unlocks scrolling and triggers the entrance animations |
| **Music player** | Floating action button, autoplay on open, play/pause + mute, spinning-disc animation |
| **Couple profile** | Arch-framed portraits, family line, Instagram links |
| **Event details** | Akad & Resepsi cards (date, time, WIB/WITA/WIT), **Add to Google Calendar**, keyless **Google Maps** embed + deep link |
| **Countdown** | Live Days / Hours / Minutes / Seconds to the ceremony |
| **Love story** | Vertical alternating timeline |
| **Gallery** | Responsive masonry grid with a keyboard-navigable lightbox |
| **Angpao digital** | Bank + e-wallet cards with one-click copy and a success toast; physical gift address |
| **RSVP / Buku tamu** | Konfirmasi kehadiran (jumlah orang dibatasi `guests.max_pax`), ucapan publik, live paginated list |
| **Footer** | Closing prayer, monogram, credit |

### Design system

- **Palette** — Cream `#F9F6F0`, Deep Sage/Forest `#2C3E35`, Warm Gold `#D4AF37`, Charcoal `#1A1A1A`
- **Type** — *Cormorant Garamond* (headings) + *Plus Jakarta Sans* (body), self-hosted through `next/font`
- **Motion** — fade-ups, stagger reveals and `whileInView` entrances from a single set of shared variants

---

## 🔐 Apakah butuh database?

Situsnya sendiri **tidak** butuh database — semua konten (nama, tanggal, venue, galeri)
statis di `src/lib/config.ts`. Supabase hanya dipakai untuk:

1. **Daftar tamu undangan** (`guests`) — kamu input nama, tiap tamu dapat link personal.
2. **Konfirmasi kehadiran** (`rsvp`) — headcount akurat, privat.
3. **Buku tamu publik** (`wishes`) — ucapan yang bisa dilihat semua orang.

Kalau tidak butuh salah satunya, bagian itu bisa dihapus tanpa memengaruhi sisanya.
Tanpa env var Supabase, `wishes` otomatis jatuh ke **localStorage** sehingga undangan
tetap bisa diklik-klik sebelum backend siap.

---

## 📁 Directory structure

```
eInvitation/
├─ DEPLOYMENT.md                    # 👈 checklist deploy ke Vercel + Supabase
├─ vercel.json                      # cron harian anti-pause Supabase
├─ .env.local.example
├─ next.config.mjs
├─ postcss.config.mjs
├─ tailwind.config.ts
├─ tsconfig.json                    # "@/*" -> "./src/*"
├─ supabase/migrations/0001_init.sql   # guests + rsvp + wishes + RPC + RLS
├─ public/audio/background.wav         # silent placeholder — replace
└─ src/
   ├─ app/{layout,page}.tsx, globals.css
   ├─ app/api/health/route.ts     # keep-warm endpoint (dijadwalkan Vercel Cron)
   ├─ components/
   │   Invitation · Cover · Hero · MusicPlayer · CoupleProfile
   │   EventDetails · Countdown · LoveStory · Gallery · Lightbox
   │   GiftSection · RsvpSection · RSVPForm · WishList · Footer
   │   SectionHeading · AppToaster
   ├─ hooks/  useGuest · useCountdown · useScrollLock · useCopy
   └─ lib/
       config.ts        # 👈 SEMUA konten undangan
       assets.ts        # daftar foto dari folder "assets gambar/"
       supabase.ts      # browser client
       guests.ts        # RPC get_guest / mark_guest_opened
       rsvp.ts          # RPC submit_rsvp (RSVP + ucapan, satu transaksi)
       wishes.ts        # baca buku tamu (paginated)
       local-store.ts   # fallback localStorage
       types.ts · utils.ts · format.ts · motion.ts
```

---

## 🚀 Getting started

```bash
npm install
cp .env.local.example .env.local   # lalu isi (lihat di bawah)
npm run dev                        # http://localhost:3000
```

Scripts lain: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

> Di mesin yang mengekspor `NODE_ENV=production`, install dengan
> `npm install --include=dev` supaya tooling build ikut terpasang.

### 1. Customise the content

Semua konten ada di **`src/lib/config.ts`** — nama, tanggal, venue, love story,
galeri, nomor rekening, dan quote penutup. Termasuk `contact.whatsapp`, nomor
tujuan tombol cadangan "Kirim via WhatsApp" (format `62812...`, tanpa `+`).

Semua foto ada di folder **`assets gambar/`** dan didaftarkan di
`src/lib/assets.ts`. Untuk mengganti foto, timpa file dengan nama yang sama.

Untuk slideshow cover, taruh `background-cover1`, `background-cover2`, dst. di
folder yang sama (restart `npm run dev` kalau belum muncul).

E-wallet dan nomor WhatsApp masih kosong di `config.ts`; bagiannya tersembunyi sampai diisi.

### 2. Environment variables (`.env.local`)

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-PUBLIC-ANON-KEY

# Opsional — untuk metadataBase (preview WhatsApp). Di Vercel boleh dikosongkan.
NEXT_PUBLIC_SITE_URL=https://undangan-kamu.vercel.app
```

Dua yang pertama dari **Supabase → Project Settings → API**. Aman di-expose ke
browser — RLS + RPC yang menjaga datanya.

### 3. Set up the database

Jalankan `supabase/migrations/0001_init.sql` di **SQL Editor**, atau `supabase db push`.

**Skema:**

```
guests                     rsvp                        wishes
├─ id           uuid pk    ├─ id          uuid pk      ├─ id         uuid pk
├─ name         text       ├─ created_at  timestamptz  ├─ created_at timestamptz
├─ slug         text uniq  ├─ guest_id    uuid -> guests├─ guest_id   uuid -> guests
├─ category     text       ├─ guest_name  text         ├─ guest_name text
├─ side         text       ├─ status      text         ├─ message    text
├─ phone        text       └─ guest_count int          └─ is_hidden  boolean
├─ max_pax      int
├─ opened_at    timestamptz
├─ rsvp_status  text
├─ rsvp_pax     int
└─ rsvp_at      timestamptz
```

**Pola keamanannya:**

| Tabel | Akses `anon` | Kenapa |
| --- | --- | --- |
| `guests` | ❌ tidak ada | Tamu tidak boleh melihat daftar undangan orang lain |
| `rsvp` | ❌ tidak ada | Data kehadiran tetap privat antar-tamu |
| `wishes` | ✅ SELECT (`is_hidden = false`) | Ini buku tamu publik |

INSERT untuk tamu **bukan** lewat izin tabel, melainkan lewat 3 RPC
`SECURITY DEFINER` yang memvalidasi input di database:

- `get_guest(slug)` → nama + `max_pax` untuk halaman cover
- `mark_guest_opened(slug)` → mengisi `opened_at` sekali saja (tracking link)
- `submit_rsvp(slug, name, status, count, message)` → menulis `rsvp` + `wishes`
  sekaligus, **idempoten per tamu** (submit ulang menimpa, headcount tidak
  ter-hitung dua kali)

`UPDATE`/`DELETE` sengaja tidak punya policy sama sekali — RLS menolaknya.

### 4. Isi daftar tamu

`slug` ter-generate otomatis, jadi kamu cukup INSERT namanya:

```sql
insert into public.guests (name, category, side, phone, max_pax) values
  ('Bapak Budi Santoso & Keluarga', 'keluarga', 'wanita', '0812xxxxxxx', 4),
  ('Rina & Dimas',                  'teman',    'pria',   '0813xxxxxxx', 2),
  ('Tim Kantor SCC',                'kantor',   'pria',   null,          10);
```

Ambil link personalnya:

```sql
select
  g.name,
  'https://domain-kamu.com/?to=' || replace(g.name, ' ', '%20') || '&g=' || g.slug as link
from public.guests g
order by g.name;
```

Hasilnya: `https://domain-kamu.com/?to=Bapak%20Budi%20Santoso%20&%20Keluarga&g=7f3a9c`

> Minimalisir SQL — kamu juga bisa isi daftar tamu lewat **Table Editor →
> Import CSV**. Cukup sediakan kolom `name` (dan `category`/`side`/`phone`/`max_pax`
> kalau mau); `slug` akan dibuat sendiri.

### 5. Lihat rekap kehadiran

Dua view sudah disiapkan (khusus untukmu, sudah di-`REVOKE` dari `anon`):

```sql
select * from public.rsvp_summary;    -- total hadir, total orang, total tidak hadir
select * from public.guest_summary;   -- per tamu: sudah dibuka? sudah RSVP? berapa orang?
```

Untuk menyembunyikan ucapan spam / tidak pantas: set `wishes.is_hidden = true`
lewat dashboard — entri itu langsung hilang dari publik.

### 6. Add your music

Ganti `public/audio/background.wav` dengan lagu kamu (nama file sama, atau ubah
`src` di `src/components/MusicPlayer.tsx`).

---

## 🔗 Sharing per-guest links

Dua bentuk link, keduanya didukung:

| Link | Perilaku |
| --- | --- |
| `/?to=Bapak%20Budi&g=7f3a9c` | Nama muncul **instan** (dari URL), slug dipakai untuk tracking & RSVP. **Rekomendasi.** |
| `/?g=7f3a9c` | Nama & kuota orang diambil dari database. Link paling rapi untuk blast WA. |
| `/?to=Bapak%20Budi` | Tanpa tracking — untuk link umum / story Instagram. |

`URLSearchParams` menerjemahkan `+` maupun `%20` menjadi spasi secara otomatis.

---

## 🌐 Deploy ke Vercel

Setup: **Vercel Hobby** (hosting, gratis) + **Supabase Free** (database, gratis).
Untuk undangan nikahan, pemakaiannya cuma beberapa MB — jauh dari limit.

Langkah lengkapnya ada di **[DEPLOYMENT.md](./DEPLOYMENT.md)** — mulai dari bikin
project Supabase, mengisi daftar tamu, sampai checklist verifikasi setelah live.

**Dirancang supaya tidak perlu diurus selama masa undangan:**

- **Anti-pause otomatis.** `vercel.json` menjadwalkan `/api/health` sekali sehari
  melalui Vercel Cron, sehingga project Supabase Free tidak pernah kena pause
  karena idle — tanpa layanan cron pihak ketiga dan tanpa yang perlu dipantau.
- **Undangan tidak bergantung pada database.** Semua konten statis, jadi walaupun
  backend mati total tamu tetap bisa membuka undangan. Sudah diuji: halaman tetap
  `HTTP 200` saat Supabase tidak bisa dihubungi.
- **Ada jalur cadangan.** Kalau kirim RSVP gagal, tamu ditawari tombol
  **"Kirim via WhatsApp"** dengan isi pesan sudah terisi otomatis.
- **Buku tamu jujur soal error.** Kalau gagal dimuat, muncul pesan yang jelas dan
  tombol "Coba Lagi" — bukan tampil seolah-olah belum ada ucapan.

Satu hal yang tetap paling sering bikin gagal: **variabel `NEXT_PUBLIC_*` ditanam
saat build, bukan runtime.** Kalau kamu menambahkannya setelah deploy pertama,
kamu **harus redeploy** — kalau tidak, buku tamu diam-diam jalan di mode
localStorage.

---

## 🧱 Tech notes

- **App Router**, tapi pengalamannya sengaja client-side (`useSearchParams`,
  scroll lock, audio, lightbox).
- **Google Maps tanpa API key** — embed pakai `?q=…&output=embed`, dan "Buka di
  Google Maps" pakai deep link resmi `maps/search/?api=1`.
- **Calendar links** dibuat dari ISO string ber-timezone, jadi WIB/WITA/WIT benar.
- **Toasts** dari `sonner`.
- **Live update buku tamu:** untuk membuat ucapan baru muncul di semua layar
  secara realtime, aktifkan Realtime pada tabel `wishes` di dashboard
  (Database → Replication) lalu subscribe dengan `supabase.channel('wishes')`.
  Saat ini buku tamu memakai optimistic prepend, yang sudah cukup untuk tamu
  yang baru menulis.
