import data from "@/data/iller.json";
import harita from "@/data/harita.json";

export type Il = { slug: string; plate: number; name: string; ilceler: string[] };
export type HaritaIl = { slug: string; plate: number; name: string; path: string };

export const ILLER = data as Il[];
export const HARITA = harita as HaritaIl[];
export const HARITA_VIEWBOX = "20 142 1012 448";

export const ilBul = (slug: string) => ILLER.find((i) => i.slug === slug);

export const slugify = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .replace(/â/g, "a")
    .replace(/î/g, "i")
    .replace(/û/g, "u")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const ilceBul = (il: Il, ilceSlug: string) =>
  il.ilceler.find((d) => slugify(d) === ilceSlug);

/** İçerik elle girilmeden önce il sayfaları noindex'tir. */
export const MIN_ICERIK_KARAKTER = 500;
