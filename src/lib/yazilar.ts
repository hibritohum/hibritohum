import { YAZILAR, type Yazi } from "@/data/yazilar";

/** Yayındaki yazılar (src/data/yazilar.ts dosyasından). */
export async function tumYazilar(): Promise<Yazi[]> {
  return YAZILAR.filter((y) => y.yayinda);
}

export async function yaziGetir(slug: string) {
  return (await tumYazilar()).find((y) => y.slug === slug) ?? null;
}
