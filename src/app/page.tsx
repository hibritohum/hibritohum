import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Faq from "@/components/Faq";
import QuoteForm from "@/components/QuoteForm";
import TurkeyMap from "@/components/TurkeyMap";
import IlListesi from "@/components/IlListesi";
import UrunTablosu from "@/components/UrunTablosu";
import { SLOGAN, URUN, WA_GENEL, waLink, TELEFON_GORUNEN, TELEFON_TEL } from "@/lib/site";
import { tumYazilar } from "@/lib/yazilar";


export const metadata: Metadata = {
  title: { absolute: "HİBRİTOHUM | Tip 361 Hibrit Ayçiçeği Tohumu – Türkiye Geneli Satış" },
  description:
    "HİBRİTOHUM Tip 361 sertifikalı hibrit ayçiçeği tohumu, 10 kg ambalaj. Türkiye’nin 81 ilinde bilgi ve fiyat için WhatsApp’tan yazın.",
  alternates: { canonical: "/" },
};

const AVANTAJ = [
  { b: "Sertifikalı kategori", a: "Ambalaj etiketinde kategori (generasyon): Sertifikalı." },
  { b: "Parti numarası ile izlenebilirlik", a: "Her ambalajda parti numarası yazar: UA-07-028/4012-24." },
  { b: "Extra kalibrasyon", a: "Etikette kalibrasyon (fraksiyon) bilgisi: Extra." },
  { b: "Standart belirtilmiş", a: "Etikette uygulanan standart: DSTU 6068:2008." },
  { b: "İşlem bilgisi açık", a: "İlaçlama (proses) bilgisi etikette yazılıdır: Maxim XL." },
  { b: "10 kg ambalaj", a: "Paketleme yılı 2026; ambalaj miktarı 10 kg." },
];

export default async function Anasayfa() {
  const yazilar = (await tumYazilar()).slice(0, 3);
  return (
    <>
      {/* HERO */}
      <section className="bg-gradient-to-br from-orman via-orman to-yaprak text-white">
        <div className="kap grid items-center gap-10 py-14 md:grid-cols-[1.2fr_0.8fr] md:py-20">
          <div>
            <p className="font-bold tracking-widest text-aycicegi">HİBRİT AYÇİÇEĞİ TOHUMU · TİP 361</p>
            <h1 className="mt-3 !text-white text-4xl uppercase sm:text-5xl lg:text-6xl">{SLOGAN}</h1>
            <p className="mt-5 max-w-xl text-xl text-white/90">
              HİBRİTOHUM Tip 361 Hibrit Ayçiçeği Tohumu ile ürününüz hakkında bilgi alın.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/aycicegi-tohumu/tip-361/" className="btn btn-sari">Ürünü İncele</Link>
              <a href={waLink(WA_GENEL)} target="_blank" rel="noopener" className="btn btn-wa">WhatsApp’tan Bilgi Al</a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[19rem]">
            <Image
              src="/images/tip-361-urun-bilgileri.webp"
              alt="HİBRİTOHUM 361 hibrit ayçiçeği tohumu 10 kg ambalaj ve ürün bilgileri"
              width={576}
              height={1024}
              priority
              sizes="(max-width: 768px) 80vw, 300px"
              className="rounded-2xl shadow-2xl ring-4 ring-aycicegi"
            />
          </div>
        </div>
      </section>

      {/* MARKA */}
      <section className="bolum bg-zemin">
        <div className="kap grid gap-8 md:grid-cols-3">
          <div className="md:col-span-1">
            <h2 className="text-3xl sm:text-4xl">Tek ürün, net bilgi</h2>
          </div>
          <div className="space-y-4 md:col-span-2">
            <p>
              HİBRİTOHUM, ayçiçeği çiftçisine tek bir ürüne odaklanarak hizmet verir: Tip 361 Hibrit Ayçiçeği Tohumu.
              Amacımız, ürününüzü seçmeden önce ihtiyaç duyduğunuz bilgiye kolayca ulaşmanızı sağlamaktır.
            </p>
            <p>
              Ambalaj etiketindeki bilgileri olduğu gibi paylaşıyoruz. Fiyat ve sipariş için telefon veya WhatsApp
              üzerinden doğrudan bizimle konuşabilirsiniz.
            </p>
          </div>
        </div>
      </section>

      {/* ÜRÜN */}
      <section className="bolum">
        <div className="kap grid items-start gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl sm:text-4xl">{URUN.ad}</h2>
            <p className="mt-4">Ambalaj etiketinde yazan ürün bilgileri aşağıdadır.</p>
            <div className="mt-6"><UrunTablosu /></div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/aycicegi-tohumu/tip-361/" className="btn btn-yesil">Ürün sayfasına git</Link>
              <a href={waLink(WA_GENEL)} target="_blank" rel="noopener" className="btn btn-wa">Fiyat Al</a>
            </div>
          </div>
          <div>
            <Image
              src="/images/tip-361-ambalaj.webp"
              alt="HİBRİTOHUM 361 hibrit ayçiçeği tohumu 10 kg ambalajı"
              width={288}
              height={430}
              sizes="(max-width: 768px) 70vw, 340px"
              className="mx-auto rounded-2xl shadow-xl"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* AVANTAJ */}
      <section className="bolum bg-zemin">
        <div className="kap">
          <h2 className="text-3xl sm:text-4xl">Ürünün etikette doğrulanan özellikleri</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AVANTAJ.map((a) => (
              <div key={a.b} className="rounded-2xl border-l-8 border-aycicegi bg-white p-5 shadow-sm">
                <h3 className="text-xl">{a.b}</h3>
                <p className="mt-1">{a.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TÜRKİYE */}
      <section className="bolum">
        <div className="kap">
          <h2 className="text-3xl sm:text-4xl">Türkiye’nin 81 ilinde satış</h2>
          <p className="mt-3 max-w-2xl">
            İlinizi seçin, ilinize özel bilgiye ulaşın. Siparişler telefon ve WhatsApp üzerinden alınır.
          </p>
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
            <TurkeyMap />
            <div>
              <h3 className="mb-3 text-xl">İl listesi</h3>
              <IlListesi />
            </div>
          </div>
        </div>
      </section>

      {/* REHBER */}
      {yazilar.length > 0 && (
        <section className="bolum bg-zemin">
          <div className="kap">
            <h2 className="text-3xl sm:text-4xl">Tarım rehberi</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {yazilar.map((y) => (
                <Link key={y.slug} href={`/tarim-rehberi/${y.slug}/`} className="rounded-2xl bg-white p-5 shadow-sm hover:shadow-md">
                  <h3 className="text-xl">{y.baslik}</h3>
                  <p className="mt-2 text-sm">{y.meta}</p>
                  <span className="mt-3 inline-block font-bold text-yaprak">Devamını oku →</span>
                </Link>
              ))}
            </div>
            <Link href="/tarim-rehberi/" className="btn btn-yesil mt-6">Tüm yazılar</Link>
          </div>
        </section>
      )}

      {/* SSS */}
      <section className="bolum">
        <div className="kap max-w-3xl">
          <h2 className="text-3xl sm:text-4xl">Sık sorulan sorular</h2>
          <div className="mt-6"><Faq /></div>
        </div>
      </section>

      {/* İLETİŞİM */}
      <section id="teklif" className="bolum bg-orman text-white">
        <div className="kap grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="!text-white text-3xl sm:text-4xl">Fiyat ve sipariş için bize ulaşın</h2>
            <p className="mt-4 text-lg text-white/90">Formu doldurun, sizi arayalım. Ya da doğrudan yazın:</p>
            <p className="mt-4"><a href={TELEFON_TEL} className="text-2xl font-bold text-aycicegi">{TELEFON_GORUNEN}</a></p>
            <a href={waLink(WA_GENEL)} target="_blank" rel="noopener" className="btn btn-wa mt-5">WhatsApp’tan yazın</a>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
