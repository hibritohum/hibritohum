import type { Metadata } from "next";
import Link from "next/link";
import SayfaBasligi from "@/components/SayfaBasligi";
import { tumYazilar } from "@/lib/yazilar";

export const metadata: Metadata = {
  title: "Ayçiçeği Tarım Rehberi",
  description: "Ayçiçeği tohumu ve hibrit tohum hakkında temel bilgiler ve tarım rehberi yazıları.",
  alternates: { canonical: "/tarim-rehberi/" },
};

export default async function Rehber() {
  const yazilar = await tumYazilar();
  return (
    <>
      <SayfaBasligi baslik="Tarım rehberi" ozet="Ayçiçeği çiftçisi için temel bilgiler." yol={[{ ad: "Tarım Rehberi" }]} />
      <section className="bolum">
        <div className="kap grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {yazilar.map((y) => (
            <Link key={y.slug} href={`/tarim-rehberi/${y.slug}/`} className="rounded-2xl bg-zemin p-5 hover:shadow-md">
              <h2 className="text-xl">{y.baslik}</h2>
              <p className="mt-2 text-sm">{y.meta}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
