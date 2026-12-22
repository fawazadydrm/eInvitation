# Deploy ke Vercel + Supabase

Panduan dari nol sampai undangan live. Perkirakan sebagian besar waktu habis di
**mengganti konten**, bukan di proses deploy-nya.

Arsitektur: **Vercel** menghosting aplikasi Next.js, **Supabase** menyimpan data
tamu. Keduanya cukup pakai paket gratis.

> Tidak perlu `vercel.json`. Vercel sudah mendeteksi Next.js secara otomatis.

---

## 0. Daftar wajib diganti sebelum live

Semua ada di **`src/lib/config.ts`**. Beberapa masih berisi konten contoh —
kalau tidak diganti, tamu akan melihat data yang salah.

| Status | Yang perlu diisi |
| --- | --- |
| ⚠️ | `couple.groom.parents` / `couple.bride.parents` — masih `"Bapak [nama ayah] & Ibu [nama ibu]"` |
| ⚠️ | `couple.*.fullName` — masih kosong `""`. Isi nama lengkap, atau biarkan kosong kalau tidak perlu |
| ⚠️ | `couple.*.instagram` — masih dikomentari, isi username asli lalu hapus `//` |
| ⚠️ | `bankAccounts[].accountName` & `.accountNumber` — masih contoh |
| ⚠️ | `eWallets[].number` — masih contoh |
| ⚠️ | `giftAddress.address` — masih contoh |
| ⚠️ | `events[].start/end/dateLabel/timeLabel/venue/address/mapsQuery` — masih 20 Juni 2026, Bandung |
| ⚠️ | `cover.background`, `couple.*.photo`, `gallery[]` — masih `picsum.photos` |
| ⚠️ | `loveStory[]` — masih cerita contoh |
| ⚠️ | `public/audio/background.wav` — masih file senyap 3 detik |

**Soal foto:** taruh file di `public/images/`, lalu ubah URL-nya jadi
`/images/foto.jpg`. Setelah tidak ada lagi yang memakai `picsum.photos`, hapus
`images.remotePatterns` di `next.config.mjs` supaya lebih rapi.

Cek cepat masih ada sisa konten contoh atau tidak:

```bash
npm run typecheck && npm run lint && npm run build
```

---

## 1. Siapkan Supabase (produksi)

1. Buat project baru di [supabase.com](https://supabase.com) → **New project**.
   - **Region: Singapore** — paling dekat, paling cepat diakses dari Indonesia.
   - Simpan **Database Password** yang diberikan.
2. Buka **SQL Editor** → **New query**.
3. Copy-paste seluruh isi `supabase/migrations/0001_init.sql` → **Run**.
   Harus selesai tanpa error. Ini membuat tabel `guests`, `rsvp`, `wishes`,
   dua view rekap, tiga fungsi RPC, dan policy RLS-nya.
4. Buka **Project Settings → API**, catat dua nilai:
   - `Project URL` → untuk `NEXT_PUBLIC_SUPABASE_URL`
   https://dqwqxewpksmongofqpzd.supabase.co
   - `anon` `public` key → untuk `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRxd3F4ZXdwa3Ntb25nb2ZxcHpkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI5OTAyMjYsImV4cCI6MjEwODU2NjIyNn0.DgLGNnpJUPzjJDNxbiGkgyFWazYruEutUgPgBLhbLFE

> `anon key` memang untuk publik. Yang menjaga data adalah RLS + RPC, bukan
> kerahasiaan key ini.

---

## 2. Isi daftar tamu

Di **SQL Editor**, masukkan daftar tamu. `slug` ter-generate otomatis, jadi
cukup nama:

```sql
insert into public.guests (name, category, side, phone, max_pax) values
  ('Bapak Budi Santoso & Keluarga', 'keluarga', 'wanita', '0812xxxxxxx', 4),
  ('Rina & Dimas',                  'teman',    'pria',   '0813xxxxxxx', 2),
  ('Tim Kantor',                    'kantor',   'pria',   null,          10);
```

Atau lewat **Table Editor → guests → Import CSV** (cukup sediakan kolom `name`).

Ambil semua link personal untuk diblast:

```sql
select
  g.name,
  'https://DOMAIN-KAMU/?to=' || replace(g.name, ' ', '%20') || '&g=' || g.slug as link
from public.guests g
order by g.name;
```

Ganti `DOMAIN-KAMU` dengan domain Vercel kamu (lihat langkah 4). Hasilnya bagus
disalin ke WhatsApp / spreadsheet untuk kirim satu per satu.

---

## 3. Push ke GitHub

```bash
git init
git add .
git commit -m "Undangan pernikahan Hendi & Dina"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

Pastikan `.env.local` **tidak** ikut ter-commit — sudah ada di `.gitignore`.

---

## 4. Import di Vercel

1. [vercel.com](https://vercel.com) → **Add New → Project** → import repo GitHub.
2. Framework preset terdeteksi otomatis sebagai **Next.js**. Biarkan default.
3. Buka **Environment Variables**, tambahkan tiga baris:

   | Name | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | Project URL dari langkah 1 |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon public key dari langkah 1 |
   | `NEXT_PUBLIC_SITE_URL` | `https://domain-kamu.vercel.app` (atau domain sendiri) |

4. **Deploy.**

> ⚠️ **Penting:** variabel `NEXT_PUBLIC_*` ditanam ke dalam bundle **saat build**,
> bukan saat runtime. Kalau kamu menambah/mengubahnya **setelah** deploy, kamu
> **harus redeploy** (Deployments → ⋯ → Redeploy) supaya berlaku. Kalau tidak,
> buku tamu akan jalan di mode localStorage dan tidak menyentuh database.

5. (Opsional) **Settings → Domains** untuk memasang domain sendiri. Setelah
   domain aktif, update `NEXT_PUBLIC_SITE_URL` lalu redeploy.

---

## 5. Verifikasi setelah live

Jalankan berurutan, jangan skip:

- [ ] Buka `https://domain-kamu/` → cover muncul, musik bisa diputar manual.
- [ ] Buka `https://domain-kamu/?to=Test&g=SLUG_SALAH_SATU_TAMU` → nama tamu
      muncul **dan** langsung tampil tanpa berkedip.
- [ ] Coba `https://domain-kamu/?g=SLUG` (tanpa `?to=`) → nama tetap benar
      (ini berarti RPC `get_guest` jalan).
- [ ] Isi form RSVP → muncul toast sukses, ucapan langsung nongol di daftar.
- [ ] Cek di Supabase: `select * from public.rsvp_summary;` → angka bertambah.
- [ ] Cek `select * from public.guest_summary;` → tamu tadi `sudah_dibuka = true`
      dan `rsvp_status` terisi.
- [ ] Submit RSVP **dua kali** dengan tamu yang sama → `total_orang` **tidak**
      dobel (uji idempotensi).
- [ ] Klik "Tambah ke Kalender" → judul event menampilkan nama yang benar.
- [ ] Klik peta & "Buka di Google Maps" → titik lokasi benar.
- [ ] Tombol salin rekening → toast "Nomor rekening berhasil disalin!".
- [ ] **Tes di HP asli** (Android dan iPhone): audio baru bunyi setelah tap
      "Buka Undangan" — ini perilaku normal browser, bukan bug.
- [ ] Preview link di WhatsApp → judul & deskripsi muncul benar.

---

## 6. Ketahanan: anti-pause & jalur cadangan

Bagian ini sudah disiapkan di kode — kamu **tidak perlu mengerjakan apa pun**.
Tujuannya: selama masa undangan, backend tidak perlu diurus sama sekali.

### 6a. Anti-pause (otomatis)

Project Supabase Free di-pause setelah ±7 hari tanpa aktivitas, dan kalau sudah
paused harus di-restore manual. Supaya itu tidak pernah terjadi:

- `src/app/api/health/route.ts` melakukan query kecil ke database.
- `vercel.json` menjadwalkan endpoint itu **sekali sehari** lewat Vercel Cron.

Jadi project selalu dianggap aktif. Tidak ada layanan cron pihak ketiga, tidak
ada akun tambahan, tidak ada yang perlu dipantau. Cukup deploy.

Cek kapan saja dengan membuka:

```
https://domain-kamu/api/health
```

| Respons | Arti |
| --- | --- |
| `{"ok":true, ...}` | Database sehat |
| `{"ok":false,"reason":"supabase-not-configured"}` | Env var belum diisi |
| `503 {"ok":false,"error":"..."}` | Database tidak bisa dihubungi |

> Kalau muncul 503 **terus-menerus** selama beberapa jam, baru perlu tindakan:
> cek dashboard Supabase (kemungkinan paused atau ada insiden).

### 6b. Kalau backend tetap mati, undangan tidak rusak

Yang penting: **undangan itu sendiri 100% statis**, jadi tamu tetap bisa membuka,
melihat jadwal, peta, galeri, dan nomor rekening walaupun database mati total.
Sudah diuji: halaman tetap `HTTP 200` saat backend tidak bisa dihubungi.

Yang terpengaruh hanya buku tamu, dan itu pun sudah ditangani:

| Kejadian | Yang dilihat tamu |
| --- | --- |
| Daftar ucapan gagal dimuat | Pesan jelas *"Daftar ucapan tidak bisa dimuat — bukan berarti belum ada ucapan"* + tombol **Coba Lagi** |
| Kirim RSVP gagal | Pesan *"Ucapan Anda belum terkirim"* + tombol **Kirim via WhatsApp** dengan isi pesan sudah terisi otomatis |
| Nama tamu dari `?g=` gagal | Jatuh ke nama dari `?to=`, atau "Tamu Undangan" |

Jadi tidak ada ucapan tamu yang hilang, dan tidak ada yang terlihat seperti
undangan rusak.

**Yang perlu kamu isi:** nomor WhatsApp di `src/lib/config.ts` → `contact.whatsapp`
(format `62812...`, tanpa `+`). Itu nomor tujuan tombol cadangan tadi.

---

## 7. Setelah acara selesai

1. **Export data** dulu dari dashboard: Table Editor → `rsvp` / `wishes` →
   Export as CSV. Simpan sebagai kenang-kenangan sebelum apa pun dimatikan.
2. Batalkan / turunkan paket Supabase kalau sebelumnya upgrade ke Pro.
3. Vercel boleh dibiarkan hidup (masih gratis) atau dihapus.

---

## 8. Troubleshooting

**RSVP gagal terus, atau buku tamu balik ke data lokal**
→ Env var `NEXT_PUBLIC_*` belum terbaca. Cek di Vercel → Settings →
Environment Variables, lalu **redeploy** (lihat peringatan di langkah 4).

**Nama tamu tidak muncul dari `?g=`**
→ Slug salah ketik, atau tujuannya di luar `anon`. Tes di SQL Editor:
`select * from public.get_guest('slug-kamu');` — harus mengembalikan 1 baris.

**Error "function public.get_guest(text) does not exist"**
→ Migration belum dijalankan, atau dijalankan di project Supabase yang berbeda
dari yang dipakai Vercel (cek `NEXT_PUBLIC_SUPABASE_URL`).

**Cron `/api/health` tidak jalan**
→ Pastikan `vercel.json` ikut ter-commit dan ter-deploy. Di Vercel, cek
**Settings → Cron Jobs**. Ingat: paket Hobby membatasi cron ke **sekali sehari**,
dan itu sudah cukup (ambang pause 7 hari).

**Undangan tiba-tiba error setelah beberapa hari tidak ada yang buka**
→ Project Supabase Free sedang di-pause (±7 hari idle). Dengan cron di bagian 6,
ini seharusnya tidak terjadi lagi. Kalau tetap terjadi: buka dashboard Supabase →
**Restore**, lalu cek `https://domain-kamu/api/health` dan **Settings → Cron
Jobs** di Vercel untuk memastikan cron-nya aktif. Untuk kepastian penuh (tanpa
bergantung pada cron), upgrade Supabase ke Pro selama masa acara.

**Ada ucapan spam / tidak pantas**
→ Di Table Editor → `wishes`, set `is_hidden = true`. Entri itu langsung hilang
dari publik, tapi tetap tersimpan.

**Gambar tidak muncul (pecah)**
→ Kalau kamu pakai domain gambar luar, tambahkan hostname-nya ke
`images.remotePatterns` di `next.config.mjs`. Kalau pakai `/images/...` pastikan
file-nya benar-benar ada di `public/images/`.
