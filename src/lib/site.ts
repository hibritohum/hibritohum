export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.hibritohum.com";
export const MARKA = "HİBRİTOHUM";
export const SLOGAN = "DAHA YÜKSEK VERİM, DAHA GÜÇLÜ TARIM.";

export const TELEFON_GORUNEN = "0 (534) 525 70 14";
export const TELEFON_TEL = "tel:+905345257014";
export const WA_NUMARA = "905345257014";

export const SOSYAL = [
  { ad: "Instagram", url: "https://www.instagram.com/hibritohum/" },
  { ad: "YouTube", url: "https://www.youtube.com/@Hibritohum" },
  { ad: "TikTok", url: "https://www.tiktok.com/@hibritohum" },
  { ad: "X", url: "https://x.com/hibritohum" },
];

export const NAV = [
  { ad: "Ana Sayfa", href: "/" },
  { ad: "Hakkımızda", href: "/hakkimizda/" },
  { ad: "Ürünümüz", href: "/aycicegi-tohumu/tip-361/" },
  { ad: "Teknik Bilgiler", href: "/teknik-bilgiler/" },
  { ad: "Ekim Rehberi", href: "/ekim-rehberi/" },
  { ad: "Tarım Rehberi", href: "/tarim-rehberi/" },
  { ad: "Türkiye Geneli Satış", href: "/iller/" },
  { ad: "İletişim", href: "/iletisim/" },
];

export function waLink(mesaj: string) {
  return `https://wa.me/${WA_NUMARA}?text=${encodeURIComponent(mesaj)}`;
}

export const WA_GENEL =
  "Merhaba, HİBRİTOHUM Tip 361 Ayçiçeği Hibrit Tohumu hakkında bilgi ve fiyat almak istiyorum.";
export const WA_URUN =
  "Merhaba, Tip 361 Ayçiçeği Hibrit Tohumu için güncel fiyat ve sipariş bilgisi almak istiyorum.";
export const waIl = (il: string, ilce?: string) =>
  `Merhaba, HİBRİTOHUM Tip 361 Ayçiçeği Hibrit Tohumu hakkında bilgi almak istiyorum. İl: ${il}.${
    ilce ? ` İlçe: ${ilce}.` : ""
  }`;

/**
 * Ürün bilgileri: yalnızca ürün ambalajı / ürün bilgi etiketinde yazan değerler.
 * Etikette olmayan hiçbir değer (verim, bitki boyu, olgunlaşma vb.) eklenmemiştir.
 */
export const URUN = {
  ad: "Tip 361 Hibrit Ayçiçeği Tohumu",
  kisa: "Tip 361",
  slug: "/aycicegi-tohumu/tip-361/",
  etiket: [
    { ad: "Ürün", deger: "Ayçiçeği" },
    { ad: "Çeşit", deger: "361" },
    { ad: "Kategori (Generasyon)", deger: "Sertifikalı" },
    { ad: "Parti Numarası", deger: "UA-07-028/4012-24" },
    { ad: "Ambalaj", deger: "10 kg" },
    { ad: "Paketleme Yılı", deger: "2026" },
    { ad: "İlaçlama (Proses)", deger: "Maxim XL" },
    { ad: "Kalibrasyon (Fraksiyon)", deger: "Extra" },
    { ad: "Standart", deger: "DSTU 6068:2008" },
  ],
  // Etikette bulunmayan, yönetim panelinden / üreticiden doğrulanıp eklenecek alanlar
  eksik: [
    "Olgunlaşma süresi",
    "Bitki boyu",
    "Verim potansiyeli",
    "Yağ oranı",
    "Hastalık ve zararlılara dayanıklılık",
    "Önerilen ekim sıklığı",
    "Türkiye tohumluk tescil / sertifika belgesi",
  ],
};
