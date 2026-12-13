import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";
import SayfaBasligi from "@/components/SayfaBasligi";
import { SOSYAL, TELEFON_GORUNEN, TELEFON_TEL, WA_GENEL, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "İletişim",
  description: "HİBRİTOHUM iletişim: telefon, WhatsApp ve teklif formu. Konya / Türkiye.",
  alternates: { canonical: "/iletisim/" },
};

export default function Iletisim() {
  return (
    <>
      <SayfaBasligi baslik="İletişim" yol={[{ ad: "İletişim" }]} />
      <section className="bolum">
        <div className="kap grid gap-10 lg:grid-cols-2">
          <div>
            <p><b>Adres:</b> Konya / Türkiye</p>
            <p className="mt-2"><b>Telefon ve WhatsApp:</b> <a className="underline" href={TELEFON_TEL}>{TELEFON_GORUNEN}</a></p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={waLink(WA_GENEL)} target="_blank" rel="noopener" className="btn btn-wa">WhatsApp’tan yazın</a>
              <a href={TELEFON_TEL} className="btn btn-yesil">Telefon Et</a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2">
              {SOSYAL.map((s) => (
                <li key={s.ad}><a href={s.url} target="_blank" rel="noopener noreferrer me" className="rounded-full border-2 border-orman px-4 py-1.5 font-semibold text-orman">{s.ad}</a></li>
              ))}
            </ul>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
