import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyContact from "@/components/StickyContact";
import CookieBanner from "@/components/CookieBanner";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, SOSYAL, TELEFON_TEL, MARKA } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HİBRİTOHUM | Tip 361 Hibrit Ayçiçeği Tohumu – Türkiye Geneli",
    template: "%s | HİBRİTOHUM",
  },
  description:
    "HİBRİTOHUM Tip 361 sertifikalı hibrit ayçiçeği tohumu. Türkiye’nin 81 ilinde bilgi ve sipariş için WhatsApp veya telefonla ulaşın.",
  applicationName: MARKA,
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: MARKA,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "HİBRİTOHUM – Daha Yüksek Verim, Daha Güçlü Tarım" }],
  },
  alternates: { canonical: "./" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#174B32", width: "device-width", initialScale: 1 };

const org = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: MARKA,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.webp`,
  telephone: "+905345257014",
  areaServed: { "@type": "Country", name: "Türkiye" },
  sameAs: SOSYAL.map((s) => s.url),
};
const web = { "@context": "https://schema.org", "@type": "WebSite", name: MARKA, url: SITE_URL, inLanguage: "tr-TR" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  void TELEFON_TEL;
  return (
    <html lang="tr">
      <body>
        <a href="#icerik" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">İçeriğe geç</a>
        <Header />
        <main id="icerik">{children}</main>
        <Footer />
        <StickyContact />
        <CookieBanner />
        <JsonLd data={[org, web]} />
      </body>
    </html>
  );
}
