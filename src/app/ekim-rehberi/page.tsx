import type { Metadata } from "next";
import Link from "next/link";
import SayfaBasligi from "@/components/SayfaBasligi";
import { tumYazilar } from "@/lib/yazilar";
import { WA_GENEL, waLink } from "@/lib/site";


export async function generateMetadata(): Promise<Metadata> {
  const var_ = (await tumYazilar()).some((y) => y.kategori === "ekim");
  return {
    title: "Ayçiçeği Ekim Rehberi",
    description: "Ayçiçeği ekimi, ekim zamanı ve toprak hazırlığı hakkında rehber yazıları.",
    alternates: { canonical: "/ekim-rehberi/" },
    robots: { index: var_, follow: true }, // içerik yayınlanana kadar indekslenmez
  };
}

export default async function EkimRehberi() {
  const yazilar = (await tumYazilar()).filter((y) => y.kategori === "ekim");
  return (
    <>
      <SayfaBasligi baslik="Ekim rehberi" yol={[{ ad: "Ekim Rehberi" }]} />
      <section className="bolum">
        <div className="kap max-w-3xl">
          {yazilar.length > 0 ? (
            <ul className="grid gap-3">
              {yazilar.map((y) => (
                <li key={y.slug}><Link className="text-xl font-bold text-orman underline" href={`/tarim-rehberi/${y.slug}/`}>{y.baslik}</Link></li>
              ))}
            </ul>
          ) : (
            <>
              <p>
                Ekim zamanı, ekim sıklığı ve toprak hazırlığı yazılarımız ziraat mühendisi incelemesinden sonra yayınlanacaktır. Yanlış
                teknik bilgi vermemek için yazıları bu aşama tamamlanmadan yayına almıyoruz.
              </p>
              <p className="mt-3">Bu arada ekimle ilgili sorularınız için bize yazabilirsiniz.</p>
              <a href={waLink(WA_GENEL)} target="_blank" rel="noopener" className="btn btn-wa mt-4">WhatsApp’tan sorun</a>
              <p className="mt-6"><Link href="/tarim-rehberi/" className="underline">Tarım rehberindeki yazılar</Link></p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
