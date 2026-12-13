import type { Metadata } from "next";
import YasalSayfa from "@/components/YasalSayfa";

export const metadata: Metadata = {
  title: "Çerez Politikası",
  alternates: { canonical: "/cerez-politikasi/" },
  robots: { index: false, follow: true },
};

export default function Cerez() {
  return (
    <YasalSayfa baslik="Çerez Politikası" yol="/cerez-politikasi/">
      <p>Site, çalışması için zorunlu olmayan çerezleri yalnızca sizin onayınızla kullanır.</p>
      <h2 className="text-2xl">Zorunlu depolama</h2>
      <p>Çerez tercihiniz, tarayıcınızın yerel depolama alanında saklanır.</p>
      <h2 className="text-2xl">Analiz çerezleri (isteğe bağlı)</h2>
      <p>Google Analytics 4 tanımlanırsa yalnızca “Kabul et” seçeneğini işaretlediğinizde yüklenir. Reddederseniz hiçbir analiz çerezi çalışmaz.</p>
      <p>Tercihinizi değiştirmek için tarayıcınızın site verilerini temizleyip sayfayı yenileyin.</p>
    </YasalSayfa>
  );
}
