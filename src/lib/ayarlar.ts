import { URUN_EK } from "@/data/urun-ek";

export type EkOzellik = { ad: string; deger: string };

export async function ekUrunOzellikleri(): Promise<EkOzellik[]> {
  return URUN_EK.filter((x) => x.ad && x.deger);
}
