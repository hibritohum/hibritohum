import Image from "next/image";
import Link from "next/link";
import { NAV, SOSYAL, TELEFON_GORUNEN, TELEFON_TEL, SLOGAN, waLink, WA_GENEL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-orman text-white">
      <div className="kap grid gap-10 py-12 md:grid-cols-3">
        <div>
          <div className="inline-block rounded-xl bg-white p-2">
            <Image src="/images/logo.webp" alt="HİBRİTOHUM" width={120} height={80} className="h-16 w-auto" />
          </div>
          <p className="mt-4 font-baslik text-lg font-bold text-aycicegi">{SLOGAN}</p>
          <p className="mt-2 text-white/80">Türkiye genelinde ayçiçeği hibrit tohumu bilgi ve sipariş hattı.</p>
        </div>

        <div>
          <h2 className="!text-white text-xl">Bağlantılar</h2>
          <ul className="mt-3 grid gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-white/85 hover:text-aycicegi">{n.ad}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="!text-white text-xl">İletişim</h2>
          <p className="mt-3">
            <a href={TELEFON_TEL} className="font-bold text-aycicegi">{TELEFON_GORUNEN}</a>
          </p>
          <p className="mt-1">Konya / Türkiye</p>
          <a href={waLink(WA_GENEL)} target="_blank" rel="noopener" className="btn btn-wa mt-4">WhatsApp’tan yazın</a>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Sosyal medya">
            {SOSYAL.map((s) => (
              <li key={s.ad}>
                <a href={s.url} target="_blank" rel="noopener noreferrer me" className="rounded-full border border-aycicegi px-3 py-1 text-sm hover:bg-aycicegi hover:text-orman">
                  {s.ad}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/20">
        <div className="kap flex flex-wrap justify-between gap-3 py-4 text-sm text-white/75">
          <span>© {new Date().getFullYear()} HİBRİTOHUM</span>
          <span className="flex flex-wrap gap-4">
            <Link href="/kvkk/">KVKK Aydınlatma Metni</Link>
            <Link href="/gizlilik-politikasi/">Gizlilik Politikası</Link>
            <Link href="/cerez-politikasi/">Çerez Politikası</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
