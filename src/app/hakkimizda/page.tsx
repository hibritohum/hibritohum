import type { Metadata } from "next";
import SayfaBasligi from "@/components/SayfaBasligi";
import { SLOGAN } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "HİBRİTOHUM markası, ürün odağı ve çiftçilere yaklaşımı. Tip 361 hibrit ayçiçeği tohumu.",
  alternates: { canonical: "/hakkimizda/" },
};

export default function Hakkimizda() {
  return (
    <>
      <SayfaBasligi baslik="Hakkımızda" yol={[{ ad: "Hakkımızda" }]} />
      <section className="bolum">
        <div className="kap max-w-3xl space-y-4">
          <p className="font-baslik text-2xl font-bold text-yaprak">{SLOGAN}</p>
          <p>
            HİBRİTOHUM, Türkiye’deki ayçiçeği çiftçilerine hibrit ayçiçeği tohumu sunmak için kurulmuş bir markadır. Şu an tek bir ürünle
            çalışıyoruz: Tip 361 Hibrit Ayçiçeği Tohumu.
          </p>
          <p>
            Yaklaşımımız basit: çiftçinin tohumu seçmeden önce ihtiyaç duyduğu bilgiye hızlıca ulaşması. Bu yüzden ürün bilgilerini
            ambalaj etiketinde yazdığı şekliyle paylaşıyor, fiyat ve sipariş için telefon ve WhatsApp üzerinden doğrudan iletişim kuruyoruz.
          </p>
          <p>Ürünlerimiz Ukrayna’daki üretici ortağımız tarafından üretilir ve Türkiye’deki müşterilerimize sunulur.</p>
        </div>
      </section>
    </>
  );
}
