import type { Metadata } from "next";
import YasalSayfa, { Bos } from "@/components/YasalSayfa";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  alternates: { canonical: "/gizlilik-politikasi/" },
  robots: { index: false, follow: true },
};

export default function Gizlilik() {
  return (
    <YasalSayfa baslik="Gizlilik Politikası" yol="/gizlilik-politikasi/">
      <p>Bu site, ziyaretçilerinin gizliliğine önem verir. Teklif formu dışında sizden kişisel veri istemeyiz.</p>
      <h2 className="text-2xl">Topladığımız veriler</h2>
      <p>Teklif formuna yazdığınız bilgiler (ad soyad, telefon, il, ilçe, arazi büyüklüğü, mesaj). Bu bilgiler, WhatsApp mesajı olarak 0 (534) 525 70 14 numarasına gönderilir; site sahibi ayrıca bir form hizmeti (e-posta bildirimi) tanımlamışsa o hizmet üzerinden de iletilir.</p>
      <h2 className="text-2xl">Üçüncü taraf hizmetler</h2>
      <p>Site GitHub Pages üzerinde barındırılır. WhatsApp mesajları Meta’nın WhatsApp hizmeti üzerinden iletilir. İsteğe bağlı analiz hizmeti yalnızca onay verirseniz çalışır.</p>
      <h2 className="text-2xl">İletişim</h2>
      <p>Gizlilikle ilgili sorular için: <Bos>e-posta adresi</Bos>.</p>
    </YasalSayfa>
  );
}
