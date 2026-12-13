import type { Metadata } from "next";
import IlListesi from "@/components/IlListesi";
import SayfaBasligi from "@/components/SayfaBasligi";
import TurkeyMap from "@/components/TurkeyMap";

export const metadata: Metadata = {
  title: "Türkiye Geneli Ayçiçeği Tohumu Satışı – 81 İl",
  description: "HİBRİTOHUM Tip 361 hibrit ayçiçeği tohumu Türkiye’nin 81 ilinde. İlinizi seçin, bilgi ve fiyat için WhatsApp’tan yazın.",
  alternates: { canonical: "/iller/" },
};

export default function Iller() {
  return (
    <>
      <SayfaBasligi baslik="Türkiye geneli satış" ozet="İlinizi haritadan veya listeden seçin." yol={[{ ad: "Türkiye Geneli Satış" }]} />
      <section className="bolum">
        <div className="kap grid items-start gap-8 lg:grid-cols-2">
          <TurkeyMap />
          <div>
            <h2 className="mb-3 text-2xl">81 il</h2>
            <IlListesi />
          </div>
        </div>
      </section>
    </>
  );
}
