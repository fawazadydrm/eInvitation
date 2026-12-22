/**
 * Semua foto diambil dari folder `assets gambar/` di root project
 * (alias `@assets`). Untuk mengganti foto, timpa file di folder itu dengan
 * nama yang sama, atau ubah import di bawah.
 */
import mempelai from "@assets/mempelai.jpeg";
import kolase1 from "@assets/kolase-1.jpeg";
import kolase2 from "@assets/kolase-2.jpeg";
import kolase3 from "@assets/kolase-3.jpeg";
import kolase4 from "@assets/kolase-4.jpeg";
import kolase5 from "@assets/kolase-5.jpeg";
import kolase6 from "@assets/kolase-6.jpeg";
import kolase7 from "@assets/kolase-7.jpeg";
import kolase8 from "@assets/kolase-8.jpeg";
import kolase9 from "@assets/kolase-9.jpeg";
import kolase10 from "@assets/kolase-10.jpeg";
import kolase11 from "@assets/kolase-11.jpeg";
import kolase12 from "@assets/kolase-12.jpeg";
import kolase13 from "@assets/kolase-13.jpeg";
import kolase14 from "@assets/kolase-14.jpeg";

import type { StaticImageData } from "next/image";
import type { GalleryItem } from "./types";

export { mempelai };

/**
 * Foto slideshow cover: semua file `background-cover`, `background-cover1`,
 * `background-cover2`, dst. (jpg/jpeg/png/webp) di folder `assets gambar/`
 * otomatis ikut, berurutan menurut angkanya. Tidak perlu mengubah kode.
 */
type AssetContext = {
  keys(): string[];
  (key: string): { default: StaticImageData };
};
declare const require: {
  context(dir: string, recursive: boolean, filter: RegExp): AssetContext;
};

const covers = require.context(
  "../../assets gambar",
  false,
  /^\.\/background-cover\d*\.(jpe?g|png|webp)$/i,
);
const coverNumber = (key: string) => Number(key.match(/(\d*)\.\w+$/)?.[1] || 0);

export const coverPhotos: StaticImageData[] = covers
  .keys()
  .sort((x, y) => coverNumber(x) - coverNumber(y))
  .map((key) => covers(key).default);

/** Urutan tampil di galeri. */
export const galleryPhotos: GalleryItem[] = [
  { src: kolase3, alt: "Berpelukan di padang bunga" },
  { src: kolase1, alt: "Memamerkan cincin" },
  { src: kolase11, alt: "Pelukan hangat" },
  { src: kolase4, alt: "Menikmati cahaya sore" },
  { src: kolase14, alt: "Tersenyum bersama buket bunga" },
  { src: kolase6, alt: "Tertawa di teras kayu" },
  { src: kolase13, alt: "Saling menatap" },
  { src: kolase2, alt: "Berdua di bawah pohon saat senja" },
  { src: kolase9, alt: "Dina dengan buket bunga" },
  { src: kolase8, alt: "Duduk di depan rumah kayu" },
  { src: kolase10, alt: "Memasangkan cincin" },
  { src: kolase12, alt: "Bercanda di padang bunga" },
  { src: kolase7, alt: "Santai berdua" },
  { src: kolase5, alt: "Di bukit saat senja" },
];
