import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import QuoteForm from "@/components/QuoteForm";
import SayfaBasligi from "@/components/SayfaBasligi";
import { ilBul, ilceBul } from "@/lib/iller";
import { yayindakiIlceler } from "@/lib/db";
import { ilceIcerik, indexlenebilir } from "@/lib/db";
import { URUN, waIl, waLink } from "@/lib/site";

export const dynamicParams = false;
// İlçe sayfaları yalnızca src/data/il-icerik.ts içine içerik eklenen ilçeler için üretilir.
// Statik dışa aktarımda boş liste hata verdiği için içerik yoksa tek bir yer tutucu üretilir (noindex, 404 değil).
export function generateStaticParams() {
  const liste = yayindakiIlceler().map((x) => ({ il: x.il, ilce: x.ilce }));
  return liste.length ? liste : [{ il: "konya", ilce: "karatay" }];
}

type P = { params: Promise<{ il: string; ilce: string }> };

async function coz(params: P["params"]) {
  const { il: ilSlug, ilce: ilceSlug } = await params;
  const il = ilBul(ilSlug);
  const ilce = il ? ilceBul(il, ilceSlug) : undefined;
  return { il, ilce, ilceSlug };
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { il, ilce, ilceSlug } = await coz(params);
  if (!il || !ilce) return { robots: { index: false } };
  const r = await ilceIcerik(il.slug, ilceSlug);
  return {
    title: r?.baslik || `${ilce}, ${il.name} Ayçiçeği Tohumu`,
    description: r?.meta_aciklama || `${il.name} ${ilce} için HİBRİTOHUM Tip 361 hibrit ayçiçeği tohumu bilgisi.`,
    alternates: { canonical: `/iller/${il.slug}/${ilceSlug}/` },
    robots: { index: indexlenebilir(r), follow: true },
  };
}

export default async function IlcePage({ params }: P) {
  const { il, ilce, ilceSlug } = await coz(params);
  if (!il || !ilce) notFound();
  const r = await ilceIcerik(il.slug, ilceSlug);
  return (
    <>
      <SayfaBasligi
        baslik={`${il.name} ${ilce} ayçiçeği tohumu`}
        yol={[{ ad: "Türkiye Geneli Satış", href: "/iller/" }, { ad: il.name, href: `/iller/${il.slug}/` }, { ad: ilce }]}
      />
      <section className="bolum">
        <div className="kap grid gap-10 lg:grid-cols-[1fr_24rem]">
          <div className="max-w-3xl">
            {r?.ozet && <p className="text-xl">{r.ozet}</p>}
            {r?.govde && r.govde.split(/\n\s*\n/).map((p, i) => <p key={i} className="mt-4">{p}</p>)}
            <h2 className="mt-8 text-2xl">{URUN.ad}</h2>
            <p className="mt-2">
              Tip 361, {il.name} {ilce} dahil Türkiye genelinde telefon ve WhatsApp üzerinden satılır.{" "}
              <Link className="underline" href={URUN.slug}>Ürün bilgileri</Link> · <Link className="underline" href={`/iller/${il.slug}/`}>{il.name} sayfası</Link>
            </p>
            <a href={waLink(waIl(il.name, ilce))} target="_blank" rel="noopener" className="btn btn-wa mt-4">Bilgi ve fiyat al</a>
          </div>
          <aside id="teklif" className="rounded-2xl bg-orman p-4 lg:sticky lg:top-24 lg:self-start">
            <QuoteForm defaultIl={il.slug} defaultIlce={ilce} baslik={`${ilce} için talep`} />
          </aside>
        </div>
      </section>
    </>
  );
}
