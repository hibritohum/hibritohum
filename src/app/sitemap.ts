import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { indexliIlSlugleri, indexliIlceler } from "@/lib/db";
import { tumYazilar } from "@/lib/yazilar";


/** Yalnızca indekslenebilir sayfalar: içeriği yetersiz il/ilçe sayfaları sitemap'te yer almaz. */
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const u = (p: string) => `${SITE_URL}${p}`;
  const sabit = ["/", "/aycicegi-tohumu/tip-361/", "/hakkimizda/", "/teknik-bilgiler/", "/tarim-rehberi/", "/iller/", "/iletisim/"];
  const [yazilar, iller, ilceler] = await Promise.all([tumYazilar(), indexliIlSlugleri(), indexliIlceler()]);
  const ekimVar = yazilar.some((y) => y.kategori === "ekim");
  return [
    ...sabit.map((p) => ({ url: u(p), changeFrequency: "weekly" as const, priority: p === "/" || p.includes("tip-361") ? 1 : 0.7 })),
    ...(ekimVar ? [{ url: u("/ekim-rehberi/"), priority: 0.6 }] : []),
    ...yazilar.map((y) => ({ url: u(`/tarim-rehberi/${y.slug}/`), lastModified: y.tarih, priority: 0.6 })),
    ...iller.map((s) => ({ url: u(`/iller/${s}/`), priority: 0.5 })),
    ...ilceler.map((x) => ({ url: u(`/iller/${x.il_slug}/${x.ilce_slug}/`), priority: 0.4 })),
  ];
}
