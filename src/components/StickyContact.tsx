"use client";
import { usePathname } from "next/navigation";
import { ILLER, slugify } from "@/lib/iller";
import { TELEFON_TEL, WA_GENEL, WA_URUN, waIl, waLink } from "@/lib/site";

/** Mesaj, bulunulan sayfaya göre değişir. */
function mesajBul(yol: string): string {
  if (yol.startsWith("/aycicegi-tohumu/tip-361")) return WA_URUN;
  const m = yol.match(/^\/iller\/([^/]+)\/?([^/]+)?/);
  if (m) {
    const il = ILLER.find((i) => i.slug === m[1]);
    if (il) {
      const ilce = m[2] ? il.ilceler.find((d) => slugify(d) === m[2]) : undefined;
      return waIl(il.name, ilce);
    }
  }
  return WA_GENEL;
}

export default function StickyContact() {
  const yol = usePathname() || "/";
  const wa = waLink(mesajBul(yol));
  const fiyat = waLink(WA_URUN);
  return (
    <>
      {/* Masaüstü: sağ alt sabit WhatsApp butonu */}
      <a
        href={wa}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp ile yazın"
        className="btn btn-wa fixed right-5 bottom-5 z-40 hidden shadow-lg md:inline-flex"
      >
        WhatsApp
      </a>
      {/* Mobil: sabit alt iletişim çubuğu */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t-4 border-aycicegi bg-orman text-center text-sm font-bold text-white md:hidden">
        <a href={TELEFON_TEL} className="py-3.5">Telefon Et</a>
        <a href={wa} target="_blank" rel="noopener" className="bg-[#1fa855] py-3.5">WhatsApp</a>
        <a href={fiyat} target="_blank" rel="noopener" className="py-3.5 text-aycicegi">Fiyat Al</a>
      </div>
    </>
  );
}
