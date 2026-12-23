import { coverPhotos, galleryPhotos, mempelai } from "./assets";
import type {
  BankAccount,
  EWallet,
  GalleryItem,
  Person,
  StoryMilestone,
  WeddingEvent,
} from "./types";

/**
 * ===========================================================================
 *  EDIT THIS FILE to personalise the invitation.
 * ===========================================================================
 *  Every piece of copy shown on the site lives here, so you never have to
 *  touch the components just to change a name, a date or an account number.
 *
 *  Foto diambil dari folder `assets gambar/` (lihat `./assets.ts`).
 *  Data acara & mempelai mengikuti `assets gambar/informasi.txt`.
 */

export const couple = {
  groom: {
    role: "Mempelai Pria",
    fullName: "Hendi",
    nickname: "Hendi",
    childOrder: "Putra ke-5 dari",
    father: "Alm Bapak Tjho Thiam Hock",
    mother: "Ibu Lim Apo",
    // instagram: { handle: "@...", url: "https://instagram.com/..." },
  } satisfies Person,

  bride: {
    role: "Mempelai Wanita",
    fullName: "Dina Lerianti",
    nickname: "Dina",
    childOrder: "Putri pertama dari",
    father: "Bapak Dase Iyus Supardi",
    mother: "Ibu Yeti Nurhayati",
    // instagram: { handle: "@...", url: "https://instagram.com/..." },
  } satisfies Person,
};

/** Satu foto berdua untuk bagian mempelai. */
export const couplePhoto = mempelai;

/** Cover / hero imagery and the opening quote. */
export const cover = {
  /** Foto pertama; dipakai juga oleh hero. */
  background: coverPhotos[0],
  /** Semua foto slideshow cover. */
  slides: coverPhotos,
  quote:
    '"Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri supaya kamu dapat ketenangan hati."',
  quoteSource: "QS. Ar-Rum: 21",
};

/** The two ceremonies. `start`/`end` MUST include a timezone offset (+07:00 = WIB). */
export const events: WeddingEvent[] = [
  {
    id: "akad",
    title: "Akad Nikah",
    start: "2026-11-13T08:00:00+07:00",
    // Jam selesai belum ditentukan; dipakai hanya untuk "Tambah ke Kalender".
    end: "2026-11-13T10:00:00+07:00",
    dateLabel: "Jumat, 13 November 2026",
    timeLabel: "08.00 - selesai",
    timezone: "WIB",
    venue: "Kp. Cimangkok",
    address:
      "Kp. Cimangkok RT 02 RW 04, Cimangkok, Kec. Sukalarang, Sukabumi, Jawa Barat",
    mapsQuery: "Kp. Cimangkok RT 02 RW 04, Cimangkok, Sukalarang, Sukabumi",
  },
  {
    id: "resepsi",
    title: "Resepsi",
    start: "2027-01-10T09:00:00+07:00",
    // Jam selesai belum ditentukan; dipakai hanya untuk "Tambah ke Kalender".
    end: "2027-01-10T13:00:00+07:00",
    dateLabel: "Minggu, 10 Januari 2027",
    timeLabel: "09.00 - selesai",
    timezone: "WIB",
    venue: "Bumi Anwari",
    address:
      "Jl. Benteng Kidul No.99, Dayeuhluhur, Kec. Warudoyong, Kota Sukabumi, Jawa Barat 43291",
    mapsQuery: "Bumi Anwari, Jl. Benteng Kidul No.99, Warudoyong, Sukabumi",
  },
];

/** Acara utama: dipakai countdown, tanggal di cover, dan preview link. */
export const mainEvent = events.find((e) => e.id === "resepsi") ?? events[0];
export const countdownTarget = mainEvent.start;

/**
 * Bagian di bawah ini SENGAJA KOSONG karena datanya belum ada.
 * Selama kosong, bagiannya tidak ditampilkan ke tamu.
 */

/** Kalimat pembuka (di bawah judul) dan penutup (di bawah timeline). */
export const loveStoryIntro =
  "Who would have thought that a story we once refused to begin would turn into a lifetime we choose to share?";

export const loveStoryOutro = {
  reflection:
    "Ternyata, seseorang yang dulu tak pernah kami bayangkan justru menjadi seseorang yang paling kami syukuri kehadirannya.",
  closing: "From two hearts that once said no, to two hearts choosing forever. 🤍",
};

export const loveStory: StoryMilestone[] = [
  {
    year: "2024",
    title: "Sempat Menolak",
    description:
      "Lucunya, sejak 2024 seorang teman sudah berusaha memperkenalkan kami, tetapi berkali-kali kami sama-sama menolak.",
  },
  {
    year: "Januari 2026",
    title: "Pertemuan Pertama",
    description:
      "Kami pertama kali dipertemukan di RS Mitra Keluarga, dalam keadaan yang tak pernah kami bayangkan. Until destiny brought us together. Dari pertemuan sederhana, tumbuh rasa nyaman yang perlahan berubah menjadi cinta.",
  },
  {
    year: "Juni 2026",
    title: "Lamaran",
    description:
      "Kami memutuskan untuk melangkah lebih serius melalui sebuah lamaran.",
  },
  {
    year: "Januari 2027",
    title: "Pernikahan",
    description:
      "Tepat satu tahun sejak pertemuan pertama, kami memilih untuk mengikat janji dalam pernikahan.",
  },
];

export const gallery: GalleryItem[] = galleryPhotos;

/** `accountName` sebaiknya sama persis dengan nama di rekening. */
export const bankAccounts: BankAccount[] = [
  { id: "bca-hendi", bank: "BCA", accountNumber: "4880015431", accountName: "Hendi" },
  { id: "bri-hendi", bank: "BRI", accountNumber: "065801015491506", accountName: "Hendi" },
  { id: "bca-dina", bank: "BCA", accountNumber: "3770402416", accountName: "Dina Lerianti" },
];

// Contoh: { id: "dana", provider: "DANA", number: "...", accountName: "..." }
export const eWallets: EWallet[] = [];

/** Alamat kirim hadiah; isi `address` untuk menampilkannya. */
export const giftAddress = {
  recipient: "Hendi & Dina",
  address:
    "Cluster Zen Parkview Boulevard No 86, Perumahan Park Serpong, Kelurahan Curug Wetan, Curug, Kab. Tangerang, Banten, ID 15810",
};

/**
 * Nomor WhatsApp cadangan kalau database bermasalah.
 * Format internasional tanpa "+", mis. 62812xxxxxxxx. Kosong = tombol disembunyikan.
 */
export const contact = {
  whatsapp: "",
  whatsappName: "Hendi",
};

export const footer = {
  quote:
    "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.",
  credit: "Dibuat dengan cinta menggunakan Next.js & Supabase",
};
