import type { Metadata } from "next";
import Link from "next/link";
import SayfaBasligi from "@/components/SayfaBasligi";
import UrunTablosu from "@/components/UrunTablosu";
import { WA_URUN, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Teknik Bilgiler – Tip 361 Ayçiçeği Tohumu",
  description: "Tip 361 hibrit ayçiçeği tohumunun ambalaj etiketindeki teknik bilgileri: kategori, parti numarası, ambalaj, işlem, kalibrasyon ve standart.",
  alternates: { canonical: "/teknik-bilgiler/" },
};

export default function Teknik() {
  return (
    <>
      <SayfaBasligi baslik="Teknik bilgiler" ozet="Tip 361 ürün ambalajındaki bilgi etiketi." yol={[{ ad: "Teknik Bilgiler" }]} />
      <section className="bolum">
        <div className="kap max-w-3xl">
          <UrunTablosu />
          <h2 className="mt-10 text-2xl">Etiketteki terimler ne anlama gelir?</h2>
          <dl className="mt-4 grid gap-4">
            <div><dt className="font-bold text-orman">Kategori (Generasyon)</dt><dd>Tohumun üretim basamağını ve sınıfını gösterir. Bu üründe “Sertifikalı”.</dd></div>
            <div><dt className="font-bold text-orman">Parti numarası</dt><dd>Ambalajın hangi partiden geldiğini izlemenizi sağlar.</dd></div>
            <div><dt className="font-bold text-orman">İlaçlama (Proses)</dt><dd>Tohuma uygulanan işlemi gösterir. Bu üründe “Maxim XL”.</dd></div>
            <div><dt className="font-bold text-orman">Kalibrasyon (Fraksiyon)</dt><dd>Tohumun boyutlara göre ayrılmasını gösterir. Bu üründe “Extra”.</dd></div>
          </dl>
          <p className="mt-8">
            Verim, olgunlaşma süresi ve hastalık dayanıklılığı gibi bilgiler için bize yazın; doğrulanmamış bilgi yayınlamıyoruz.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={waLink(WA_URUN)} target="_blank" rel="noopener" className="btn btn-wa">WhatsApp’tan sor</a>
            <Link href="/aycicegi-tohumu/tip-361/" className="btn btn-yesil">Ürün sayfası</Link>
          </div>
        </div>
      </section>
    </>
  );
}
