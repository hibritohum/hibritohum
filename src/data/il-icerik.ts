/**
 * İL VE İLÇE İÇERİKLERİ (GitHub'da bu dosyayı düzenleyip kaydedin; site 1-2 dakikada güncellenir)
 *
 * Kurallar:
 *  - Yalnızca doğrulanmış, o ile/ilçeye özgü bilgi yazın. Kopya metin ve tahmini bilgi yazmayın.
 *  - Bir sayfa, `yayinda: true` + `indexlensin: true` + özet ve içerik toplamı en az 500 karakter
 *    olduğunda Google'a açılır ve sitemap'e girer. Aksi halde `noindex` kalır.
 *  - İlçe sayfaları yalnızca buraya eklenen ilçeler için oluşturulur.
 *  - Anahtarlar: il için "konya", ilçe için "konya/karatay" (küçük harf, Türkçe karakter yok).
 *  - govde: paragrafları boş satırla ayırın.
 *
 * Örnek (açıklamayı kaldırıp doldurun):
 *
 * konya: {
 *   baslik: "Konya Ayçiçeği Tohumu – Tip 361 Hibrit Ayçiçeği Tohumu",
 *   meta_aciklama: "Konya'daki çiftçiler için ...",
 *   ozet: "Kısa giriş paragrafı...",
 *   govde: "Birinci paragraf...\n\nİkinci paragraf...",
 *   yayinda: true,
 *   indexlensin: true,
 * },
 */
export type IcerikSatiri = {
  baslik?: string;
  meta_aciklama?: string;
  ozet?: string;
  govde?: string;
  yayinda: boolean;
  indexlensin: boolean;
};

export const IL_ICERIK: Record<string, IcerikSatiri> = {};

export const ILCE_ICERIK: Record<string, IcerikSatiri> = {};
