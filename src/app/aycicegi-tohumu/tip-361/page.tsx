import Image from "next/image";
import type { Metadata } from "next";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import QuoteForm from "@/components/QuoteForm";
import SayfaBasligi from "@/components/SayfaBasligi";
import UrunTablosu from "@/components/UrunTablosu";
import { SITE_URL, URUN, WA_URUN, waLink, TELEFON_GORUNEN, TELEFON_TEL } from "@/lib/site";
import Link from "next/link";

const YOL = "/aycicegi-tohumu/tip-361/";

export const metadata: Metadata = {
  title: { absolute: "Tip 361 Hibrit Ayçiçeği Tohumu – Sertifikalı, 10 kg | HİBRİTOHUM" },
  description:
    "HİBRİTOHUM Tip 361 sertifikalı hibrit ayçiçeği tohumu: 10 kg ambalaj, parti numaralı, Extra kalibrasyon. Güncel fiyat için WhatsApp’tan yazın.",
  alternates: { canonical: YOL },
  openGraph: { url: YOL, title: "Tip 361 Hibrit Ayçiçeği Tohumu | HİBRİTOHUM", images: ["/images/tip-361-urun-bilgileri.webp"] },
};

const urunLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: URUN.ad,
  description:
    "HİBRİTOHUM markalı, Sertifikalı kategorisinde, 10 kg ambalajda Tip 361 hibrit ayçiçeği tohumu.",
  image: `${SITE_URL}/images/tip-361-urun-bilgileri.webp`,
  brand: { "@type": "Brand", name: "HİBRİTOHUM" },
  category: "Ayçiçeği tohumu",
  additionalProperty: URUN.etiket.map((e) => ({ "@type": "PropertyValue", name: e.ad, value: e.deger })),
};

export default function Tip361() {
  return (
    <>
      <SayfaBasligi
        baslik="HİBRİTOHUM Tip 361 Hibrit Ayçiçeği Tohumu"
        ozet="Sertifikalı kategorisinde, 10 kg ambalajda hibrit ayçiçeği tohumu. Güncel fiyat için bize yazın."
        yol={[{ ad: "Ayçiçeği Tohumu" }, { ad: "Tip 361" }]}
      />

      <section className="bolum">
        <div className="kap grid items-start gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <Image
            src="/images/tip-361-urun-bilgileri.webp"
            alt="HİBRİTOHUM 361 hibrit ayçiçeği tohumu 10 kg ambalaj, ürün bilgileri tablosu ile"
            width={576}
            height={1024}
            priority
            sizes="(max-width: 768px) 90vw, 380px"
            className="mx-auto w-full max-w-sm rounded-2xl shadow-xl"
          />
          <div>
            <h2 className="text-3xl">Ürün tanıtımı</h2>
            <p className="mt-3">
              Tip 361, HİBRİTOHUM markasıyla sunulan hibrit ayçiçeği tohumudur. Ambalaj etiketine göre sertifikalı kategoridedir, 10 kg’lık
              ambalajda, 2026 paketleme yılıyla gelir ve her ambalaj bir parti numarası taşır.
            </p>
            <h2 className="mt-8 text-3xl">Ürün bilgileri</h2>
            <p className="mt-2 text-sm text-metin/70">Aşağıdaki bilgiler ürün ambalajındaki bilgi etiketinden alınmıştır.</p>
            <div className="mt-4"><UrunTablosu /></div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={waLink(WA_URUN)} target="_blank" rel="noopener" className="btn btn-wa">WhatsApp’tan fiyat al</a>
              <a href={TELEFON_TEL} className="btn btn-yesil">{TELEFON_GORUNEN}</a>
            </div>
            <p className="mt-3 text-sm">Fiyat sabit değildir; güncel fiyat için bize WhatsApp veya telefonla ulaşın.</p>
          </div>
        </div>
      </section>

      <section className="bolum bg-zemin">
        <div className="kap grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl">Belgeler ve teknik bilgi</h2>
            <p className="mt-3">
              Etikete göre Tip 361 “Sertifikalı” kategorisinde ve DSTU 6068:2008 standardına göre hazırlanmıştır. Tohumluk belgeleri ve
              ayrıntılı teknik bilgi talepleriniz için bize WhatsApp veya teklif formu ile ulaşabilirsiniz.
            </p>
          </div>
          <div>
            <h2 className="text-3xl">Ekim önerileri</h2>
            <p className="mt-3">
              Ekim zamanı, sıklığı ve gübreleme gibi konular bölgeye, toprağa ve çeşide göre değişir. Bölgeniz için ziraat mühendisine
              danışmanızı öneririz. Genel bilgiler için <Link href="/ekim-rehberi/" className="underline">Ekim Rehberi</Link> sayfasına bakabilirsiniz.
            </p>
          </div>
        </div>
      </section>

      <section className="bolum">
        <div className="kap max-w-3xl">
          <h2 className="text-3xl">Türkiye geneli satış</h2>
          <p className="mt-3">
            Tip 361, Türkiye’nin 81 ilindeki çiftçilere satılır. Siparişler telefon ve WhatsApp üzerinden alınır.{" "}
            <Link href="/iller/" className="underline">İlinizi seçin</Link>.
          </p>
          <h2 className="mt-10 text-3xl">Sık sorulan sorular</h2>
          <div className="mt-4"><Faq /></div>
        </div>
      </section>

      <section id="teklif" className="bolum bg-orman">
        <div className="kap max-w-xl"><QuoteForm baslik="Tip 361 için fiyat ve sipariş talebi" /></div>
      </section>
      <JsonLd data={urunLd} />
    </>
  );
}
