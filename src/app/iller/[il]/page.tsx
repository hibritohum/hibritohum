import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Faq from "@/components/Faq";
import QuoteForm from "@/components/QuoteForm";
import SayfaBasligi from "@/components/SayfaBasligi";
import { ILLER, ilBul, slugify } from "@/lib/iller";
import { ilIcerik, indexlenebilir, indexliIlceler } from "@/lib/db";
import { URUN, waIl, waLink } from "@/lib/site";
import { tumYazilar } from "@/lib/yazilar";

export const dynamicParams = false;
export function generateStaticParams() {
  return ILLER.map((i) => ({ il: i.slug }));
}

type P = { params: Promise<{ il: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { il: ilSlug } = await params;
  const il = ilBul(ilSlug);
  if (!il) return { robots: { index: false } };
  const r = await ilIcerik(il.slug);
  return {
    title: r?.baslik || `${il.name} Ayçiçeği Tohumu – Tip 361 Hibrit Ayçiçeği Tohumu`,
    description:
      r?.meta_aciklama ||
      `${il.name} ve ${il.ilceler.length} ilçesindeki çiftçiler için HİBRİTOHUM Tip 361 hibrit ayçiçeği tohumu bilgisi. Fiyat için WhatsApp’tan yazın.`,
    alternates: { canonical: `/iller/${il.slug}/` },
    robots: { index: indexlenebilir(r), follow: true },
  };
}

export default async function IlSayfasi({ params }: P) {
  const { il: ilSlug } = await params;
  const il = ilBul(ilSlug);
  if (!il) notFound();
  const [r, ilceIdx, yazilar] = await Promise.all([ilIcerik(il.slug), indexliIlceler(il.slug), tumYazilar()]);
  const linkli = new Set(ilceIdx.map((x) => x.ilce_slug));
  const ilSss = [
    { s: `${il.name}’de ayçiçeği tohumu nasıl sipariş edilir?`, c: `Telefon veya WhatsApp üzerinden bize ulaşın ya da teklif formunu doldurun. Sizi arayarak fiyat ve sipariş bilgisi veririz.` },
    { s: "Fiyat nedir?", c: "Güncel fiyat sabit yayınlanmaz. WhatsApp veya telefonla güncel fiyatı öğrenebilirsiniz." },
  ];

  return (
    <>
      <SayfaBasligi
        baslik={`${il.name} ayçiçeği tohumu`}
        ozet={`${il.name} için HİBRİTOHUM Tip 361 hibrit ayçiçeği tohumu bilgi ve sipariş sayfası.`}
        yol={[{ ad: "Türkiye Geneli Satış", href: "/iller/" }, { ad: il.name }]}
      />
      <section className="bolum">
        <div className="kap grid gap-10 lg:grid-cols-[1fr_24rem]">
          <div className="max-w-3xl">
            {r?.ozet && <p className="text-xl">{r.ozet}</p>}
            {r?.govde && r.govde.split(/\n\s*\n/).map((p, i) => <p key={i} className="mt-4">{p}</p>)}

            <h2 className="mt-8 text-2xl">{URUN.ad}</h2>
            <p className="mt-2">
              Sertifikalı kategorisinde, 10 kg ambalajda sunulan Tip 361, {il.name} dahil Türkiye’nin 81 ilindeki çiftçilere satılır.
              Siparişler telefon ve WhatsApp üzerinden alınır. <Link className="underline" href={URUN.slug}>Ürün bilgilerini inceleyin</Link>.
            </p>
            <a href={waLink(waIl(il.name))} target="_blank" rel="noopener" className="btn btn-wa mt-4">{il.name} için bilgi ve fiyat al</a>

            <h2 className="mt-10 text-2xl">{il.name} ilçeleri</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {il.ilceler.map((d) => (
                <li key={d}>
                  {linkli.has(slugify(d)) ? (
                    <Link href={`/iller/${il.slug}/${slugify(d)}/`} className="rounded-full border-2 border-orman px-3 py-1 text-orman">{d}</Link>
                  ) : (
                    <span className="rounded-full bg-zemin px-3 py-1">{d}</span>
                  )}
                </li>
              ))}
            </ul>

            <h2 className="mt-10 text-2xl">İlgili rehber yazıları</h2>
            <ul className="mt-3 grid gap-1">
              {yazilar.slice(0, 3).map((y) => (
                <li key={y.slug}><Link className="underline" href={`/tarim-rehberi/${y.slug}/`}>{y.baslik}</Link></li>
              ))}
            </ul>

            <h2 className="mt-10 text-2xl">Sık sorulan sorular</h2>
            <div className="mt-3"><Faq liste={ilSss} /></div>
          </div>
          <aside id="teklif" className="rounded-2xl bg-orman p-4 lg:sticky lg:top-24 lg:self-start">
            <QuoteForm defaultIl={il.slug} baslik={`${il.name} için talep`} />
          </aside>
        </div>
      </section>
    </>
  );
}
