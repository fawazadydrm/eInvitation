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
 *  NOTE ON IMAGES: the demo points at https://picsum.photos placeholders so
 *  the layout renders out of the box. Drop your real photos into
 *  `public/images/` and swap the URLs for `/images/your-photo.jpg`.
 */

export const couple = {
  groom: {
    role: "Mempelai Pria",
    // Kosongkan kalau tidak perlu baris nama lengkap di kartu mempelai.
    fullName: "",
    nickname: "Hendi",
    bio: "Putra sulung yang tumbuh besar di Bandung, pencinta kopi dan senja.",
    photo: "https://picsum.photos/seed/groom-portrait/900/1100",
    childOrder: "Putra pertama dari",
    // ⚠️ GANTI dengan nama orang tua yang sebenarnya sebelum deploy.
    parents: "Bapak [nama ayah] & Ibu [nama ibu]",
    // ⚠️ Isi username Instagram Hendi, lalu hapus komentar ini.
    // instagram: {
    //   handle: "@hendi",
    //   url: "https://instagram.com/hendi",
    // },
  } satisfies Person,

  bride: {
    role: "Mempelai Wanita",
    fullName: "",
    nickname: "Dina",
    bio: "Anak bungsu yang mencintai buku, bunga, dan percakapan panjang.",
    photo: "https://picsum.photos/seed/bride-portrait/900/1100",
    childOrder: "Putri kedua dari",
    // ⚠️ GANTI dengan nama orang tua yang sebenarnya sebelum deploy.
    parents: "Bapak [nama ayah] & Ibu [nama ibu]",
    // ⚠️ Isi username Instagram Dina, lalu hapus komentar ini.
    // instagram: {
    //   handle: "@dina",
    //   url: "https://instagram.com/dina",
    // },
  } satisfies Person,
};

/** Cover / hero imagery and the opening quote. */
export const cover = {
  background: "https://picsum.photos/seed/wedding-cover/1400/1800",
  quote:
    '"Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri supaya kamu dapat ketenangan hati."',
  quoteSource: "QS. Ar-Rum: 21",
};

/** The two ceremonies. `start`/`end` MUST include a timezone offset (+07:00 = WIB). */
export const events: WeddingEvent[] = [
  {
    id: "akad",
    title: "Akad Nikah",
    start: "2026-06-20T09:00:00+07:00",
    end: "2026-06-20T11:00:00+07:00",
    dateLabel: "Sabtu, 20 Juni 2026",
    timeLabel: "09.00 - 11.00",
    timezone: "WIB",
    venue: "Masjid Al-Ikhlas",
    address: "Jl. Merdeka No. 45, Bandung, Jawa Barat 40115",
    mapsQuery: "Masjid Al-Ikhlas Jl. Merdeka No. 45 Bandung",
  },
  {
    id: "resepsi",
    title: "Resepsi",
    start: "2026-06-20T11:00:00+07:00",
    end: "2026-06-20T14:00:00+07:00",
    dateLabel: "Sabtu, 20 Juni 2026",
    timeLabel: "11.00 - 14.00",
    timezone: "WIB",
    venue: "Gedung Graha Asri",
    address: "Jl. Sudirman No. 12, Bandung, Jawa Barat 40115",
    mapsQuery: "Gedung Graha Asri Jl. Sudirman No. 12 Bandung",
  },
];

/**
 * The countdown targets the first ceremony.
 * Fall back to a fixed date if the list is ever empty.
 */
export const countdownTarget = events[0]?.start ?? "2026-06-20T09:00:00+07:00";

export const loveStory: StoryMilestone[] = [
  {
    year: "2019",
    title: "Pertemuan Pertama",
    description:
      "Kami dipertemukan di sebuah acara kampus. Obrolan singkat tentang buku ternyata menjadi awal dari segalanya.",
  },
  {
    year: "2021",
    title: "Mulai Menjalin",
    description:
      "Setelah dua tahun berteman, kami memutuskan untuk saling mengenal lebih serius dan menguatkan satu sama lain.",
  },
  {
    year: "2023",
    title: "Lamaran",
    description:
      "Di hadapan kedua keluarga, kami mengikat janji untuk melanjutkan perjalanan ini menuju pernikahan.",
  },
  {
    year: "2026",
    title: "Menuju Halal",
    description:
      "Dengan menyebut nama Allah, kami melangkah ke babak baru sebagai suami dan istri.",
  },
];

export const gallery: GalleryItem[] = [
  { src: "https://picsum.photos/seed/g1/900/1200", width: 900, height: 1200, alt: "Momen 1" },
  { src: "https://picsum.photos/seed/g2/900/700", width: 900, height: 700, alt: "Momen 2" },
  { src: "https://picsum.photos/seed/g3/900/1100", width: 900, height: 1100, alt: "Momen 3" },
  { src: "https://picsum.photos/seed/g4/900/900", width: 900, height: 900, alt: "Momen 4" },
  { src: "https://picsum.photos/seed/g5/900/1300", width: 900, height: 1300, alt: "Momen 5" },
  { src: "https://picsum.photos/seed/g6/900/800", width: 900, height: 800, alt: "Momen 6" },
];

/**
 * Rekening & e-wallet untuk angpao digital.
 * ⚠️ `accountName` harus SAMA PERSIS dengan nama pemilik rekening, karena tamu
 * akan melihatnya saat transfer. Nomor di bawah masih contoh.
 */
export const bankAccounts: BankAccount[] = [
  {
    id: "bca",
    bank: "BCA",
    accountNumber: "1234567890",
    accountName: "Hendi",
  },
  {
    id: "mandiri",
    bank: "Mandiri",
    accountNumber: "9876543210",
    accountName: "Dina",
  },
];

export const eWallets: EWallet[] = [
  {
    id: "gopay",
    provider: "GoPay",
    number: "0812-3456-7890",
    accountName: "Hendi",
  },
  {
    id: "dana",
    provider: "DANA",
    number: "0856-7890-1234",
    accountName: "Dina",
  },
];

/** Physical gift delivery address. */
export const giftAddress = {
  recipient: "Hendi & Dina",
  address: "Jl. Kenanga No. 8, RT 04 / RW 02, Kec. Coblong, Bandung, Jawa Barat 40132",
};

/**
 * Kontak untuk jalur cadangan kalau database sedang bermasalah.
 * Tamu yang gagal mengirim RSVP akan ditawari tombol "Kirim via WhatsApp"
 * yang mengarah ke nomor ini (bukan link WhatsApp pribadi tamu).
 *
 * ⚠️ Format internasional TANPA "+" dan tanpa spasi, mis. 6281234567890.
 */
export const contact = {
  whatsapp: "6281234567890",
  whatsappName: "Hendi",
};

export const footer = {
  quote:
    "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.",
  credit: "Dibuat dengan cinta menggunakan Next.js & Supabase",
};
