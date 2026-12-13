import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import SayfaBasligi from "@/components/SayfaBasligi";
import { SITE_URL, URUN, WA_GENEL, waLink } from "@/lib/site";
import { tumYazilar, yaziGetir } from "@/lib/yazilar";
import { yayinlananlar } from "@/data/yazilar";
import { slugify } from "@/lib/iller";

export function generateStaticParams() {
  return yayinlananlar().map((y) => ({ slug: y.slug }));
}

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const y = await yaziGetir(slug);
  if (!y) return { robots: { index: false } };
  return {
    title: { absolute: y.seoBaslik },
    description: y.meta,
    alternates: { canonical: `/tarim-rehberi/${y.slug}/` },
    openGraph: { type: "article", url: `/tarim-rehberi/${y.slug}/`, title: y.seoBaslik },
  };
}

export default async function Yazi({ params }: P) {
  const { slug } = await params;
  const y = await yaziGetir(slug);
  if (!y) notFound();
  const tum = await tumYazilar();
  const ilgili = tum.filter((x) => y.ilgili.includes(x.slug));
  const basliklar = y.bolumler.filter((b) => b.baslik);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: y.baslik,
    description: y.meta,
    datePublished: y.tarih,
    inLanguage: "tr-TR",
    author: { "@type": "Organization", name: y.yazar },
    publisher: { "@type": "Organization", name: "HİBRİTOHUM", logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo.webp` } },
    image: `${SITE_URL}/images/tip-361-urun-bilgileri.webp`,
    mainEntityOfPage: `${SITE_URL}/tarim-rehberi/${y.slug}/`,
  };

  return (
    <>
      <SayfaBasligi baslik={y.baslik} yol={[{ ad: "Tarım Rehberi", href: "/tarim-rehberi/" }, { ad: y.baslik }]} />
      <article className="bolum">
        <div className="kap grid gap-10 lg:grid-cols-[1fr_18rem]">
          <div className="max-w-3xl">
            <Image src="/images/tip-361-hero.webp" alt={`${y.baslik} – HİBRİTOHUM`} width={576} height={410} className="mb-6 w-full rounded-2xl" />
            <p className="text-sm text-metin/70">
              Yazar: {y.yazar} · {y.tarih}
              {y.teknikInceleyen ? ` · Teknik inceleme: ${y.teknikInceleyen}` : ""}
            </p>
            {basliklar.length > 1 && (
              <nav aria-label="İçindekiler" className="my-6 rounded-xl bg-zemin p-4">
                <p className="font-bold text-orman">İçindekiler</p>
                <ul className="mt-2 list-disc pl-5">
                  {basliklar.map((b) => (
                    <li key={b.baslik}><a href={`#${slugify(b.baslik)}`} className="underline">{b.baslik}</a></li>
                  ))}
                </ul>
              </nav>
            )}
            {y.bolumler.map((b, i) => (
              <section key={i} className="mt-6">
                {b.baslik && <h2 id={slugify(b.baslik)} className="text-2xl">{b.baslik}</h2>}
                {b.paragraflar.map((p, j) => <p key={j} className="mt-3">{p}</p>)}
              </section>
            ))}
            {!y.teknikInceleyen && (
              <p className="mt-8 rounded-xl border-l-8 border-aycicegi bg-zemin p-4 text-sm">
                Bu yazı genel bilgilendirme amaçlıdır. Bölgenize ve çeşide özel uygulamalar için ziraat mühendisine danışın.
              </p>
            )}
          </div>
          <aside className="grid content-start gap-6">
            <div className="rounded-2xl bg-orman p-5 text-white">
              <p className="font-baslik text-xl font-bold">{URUN.ad}</p>
              <Link href={URUN.slug} className="btn btn-sari mt-3">Ürünü incele</Link>
              <a href={waLink(WA_GENEL)} target="_blank" rel="noopener" className="btn btn-wa mt-2">WhatsApp’tan sor</a>
            </div>
            {ilgili.length > 0 && (
              <div>
                <p className="font-bold text-orman">İlgili yazılar</p>
                <ul className="mt-2 grid gap-2">
                  {ilgili.map((x) => <li key={x.slug}><Link className="underline" href={`/tarim-rehberi/${x.slug}/`}>{x.baslik}</Link></li>)}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </article>
      <JsonLd data={ld} />
    </>
  );
}
