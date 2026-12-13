import type { Metadata } from "next";
import YasalSayfa, { Bos } from "@/components/YasalSayfa";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  alternates: { canonical: "/kvkk/" },
  robots: { index: false, follow: true },
};

export default function Kvkk() {
  return (
    <YasalSayfa baslik="KVKK Aydınlatma Metni" yol="/kvkk/">
      <p>6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, kişisel verileriniz aşağıda açıklanan kapsamda işlenmektedir.</p>
      <h2 className="text-2xl">Veri sorumlusu</h2>
      <p><Bos>Veri sorumlusunun unvanı</Bos>, adres: <Bos>açık adres</Bos>, telefon: 0 (534) 525 70 14.</p>
      <h2 className="text-2xl">İşlenen veriler</h2>
      <p>Teklif formunda paylaştığınız ad soyad, telefon numarası, il, ilçe, arazi büyüklüğü ve mesaj içeriği.</p>
      <h2 className="text-2xl">İşleme amacı ve hukuki sebep</h2>
      <p>Bilgi ve fiyat talebinize dönüş yapılması, talebin takibi ve sipariş sürecinin yürütülmesi. Hukuki sebep: açık rızanız ve sözleşmenin kurulması için gerekli olması.</p>
      <h2 className="text-2xl">Aktarım ve saklama</h2>
      <p>Formdaki bilgiler WhatsApp (Meta) üzerinden bize iletilir; isteğe bağlı form hizmeti tanımlanmışsa o hizmet sağlayıcısıyla da paylaşılabilir. Saklama süresi: <Bos>saklama süresi</Bos>.</p>
      <h2 className="text-2xl">Haklarınız</h2>
      <p>KVKK’nın 11. maddesi uyarınca verilerinize erişme, düzeltme, silme ve işlemeye itiraz etme haklarına sahipsiniz. Başvuru: <Bos>başvuru e-posta adresi</Bos>.</p>
    </YasalSayfa>
  );
}
