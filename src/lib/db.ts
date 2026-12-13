import { IL_ICERIK, ILCE_ICERIK, type IcerikSatiri } from "@/data/il-icerik";
import { MIN_ICERIK_KARAKTER } from "./iller";

export type { IcerikSatiri };

/** Dosyadan okunur (src/data/il-icerik.ts). Yayında olmayan içerik gösterilmez. */
export async function ilIcerik(ilSlug: string): Promise<IcerikSatiri | null> {
  const r = IL_ICERIK[ilSlug];
  return r?.yayinda ? r : null;
}

export async function ilceIcerik(ilSlug: string, ilceSlug: string): Promise<IcerikSatiri | null> {
  const r = ILCE_ICERIK[`${ilSlug}/${ilceSlug}`];
  return r?.yayinda ? r : null;
}

/** Sayfa, yalnızca yeterli özgün içerik varsa ve izin verildiyse indekslenir. */
export function indexlenebilir(r: IcerikSatiri | null): boolean {
  if (!r || !r.yayinda || !r.indexlensin) return false;
  return (r.ozet?.length ?? 0) + (r.govde?.length ?? 0) >= MIN_ICERIK_KARAKTER;
}

export async function indexliIlSlugleri(): Promise<string[]> {
  return Object.entries(IL_ICERIK).filter(([, r]) => indexlenebilir(r)).map(([k]) => k);
}

export async function indexliIlceler(ilSlug?: string): Promise<{ il_slug: string; ilce_slug: string }[]> {
  return Object.entries(ILCE_ICERIK)
    .filter(([, r]) => indexlenebilir(r))
    .map(([k]) => {
      const [il_slug, ilce_slug] = k.split("/");
      return { il_slug, ilce_slug };
    })
    .filter((x) => !ilSlug || x.il_slug === ilSlug);
}

/** İçeriği olan (yayında) ilçeler: statik sayfaları bunlar için üretilir. */
export function yayindakiIlceler(): { il: string; ilce: string }[] {
  return Object.entries(ILCE_ICERIK)
    .filter(([, r]) => r.yayinda)
    .map(([k]) => {
      const [il, ilce] = k.split("/");
      return { il, ilce };
    });
}
