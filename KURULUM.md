# HİBRİTOHUM Web Sitesi – GitHub Pages Kurulumu

Bu proje tamamen **GitHub'da** yayınlanır. Ek sunucu, veritabanı veya aylık ücret yoktur.
Teknoloji: Next.js (statik dışa aktarım) + TypeScript + Tailwind CSS. GitHub Actions siteyi kendisi derleyip yayınlar.

## Sınırlar (dürüstçe)
GitHub Pages yalnızca statik dosya sunduğu için:
- **Yönetim paneli ve veritabanı yoktur.** İçerik, GitHub'ın web arayüzünde dosya düzenlenerek yönetilir (aşağıda).
- **Teklif formu**, doldurulan bilgileri hazır bir **WhatsApp mesajına** çevirip WhatsApp'ı açar. Gönderme işlemini kişi yapar.
  Talepleri ayrıca e-postanıza düşürmek için ücretsiz bir form hizmeti bağlayabilirsiniz (Bölüm 4).
- Güvenlik başlıkları (X-Frame-Options vb.) GitHub Pages'te ayarlanamaz. HTTPS GitHub tarafından sağlanır.

## 1. Dosyaları depoya yükleme
Depo: `github.com/hibritohum/hibritohum`
1. Bu klasörün **içeriğini** (zip'i açın; `node_modules`, `.next`, `out` klasörleri zip'te yoktur) depoya yükleyin.
   Bilgisayardan: depo sayfasında **Add file > Upload files**, klasörleri ve dosyaları sürükleyip bırakın.
   `.github/workflows/pages.yml` dosyasının yüklendiğinden emin olun (gizli klasördür; Windows/Mac'te gizli dosyaları gösterin).
2. Depodaki eski `index.html` ve `logo.png` dosyalarını silin (yeni proje bunların yerini alır).
   `CNAME` dosyası kalabilir; yeni projede `public/CNAME` olarak da vardır.
3. **Commit changes** deyin.

## 2. GitHub Pages ayarı (bir kez)
1. Depoda **Settings > Pages**.
2. **Build and deployment > Source** değerini **GitHub Actions** yapın (eskiden "Deploy from a branch" idi).
3. **Actions** sekmesinde "GitHub Pages yayını" çalışmasını izleyin. Yeşil tik çıkınca site yayındadır (2-4 dakika).
4. Settings > Pages'te **Custom domain** `www.hibritohum.com` olarak kalır; **Enforce HTTPS** işaretli olsun.
Alan adı ve DNS ayarlarına dokunmanız gerekmez.

## 3. İçerik yönetimi (panel yerine dosyalar)
Dosyayı GitHub'da açın > kalem simgesi (Edit) > düzenleyin > **Commit changes**. Site 2-4 dakikada güncellenir.

| Ne | Dosya |
|---|---|
| İl ve ilçe sayfası içerikleri, Google'a açma | `src/data/il-icerik.ts` |
| Blog / rehber yazıları | `src/data/yazilar.ts` |
| Doğrulanmış ek ürün özellikleri | `src/data/urun-ek.ts` |
| Telefon, WhatsApp, menü, sosyal medya, ürün etiketi | `src/lib/site.ts` |
| Sık sorulan sorular | `src/data/sss.ts` |
| Ana sayfa metinleri | `src/app/page.tsx` |
| Ürün sayfası | `src/app/aycicegi-tohumu/tip-361/page.tsx` |
| Ürün fotoğrafları | `public/images/` (aynı adla değiştirin) |

**İl/ilçe sayfaları:** `src/data/il-icerik.ts` içindeki örneğe göre içerik ekleyin. Bir sayfa; `yayinda: true`,
`indexlensin: true` ve özet+içerik **en az 500 karakter** ise Google'a açılır ve sitemap'e girer. Aksi halde `noindex` kalır.
İlçe sayfaları yalnızca o dosyaya eklenen ilçeler için oluşturulur. Yalnızca doğrulanmış, o bölgeye özgü bilgi yazın.

**Yazılar:** `yayinda: false` olan yazılar sitede görünmez. Ziraat mühendisi incelemesinden sonra
`yayinda: true` yapın ve `teknikInceleyen` alanına adını yazın.

## 4. İsteğe bağlı: Talepleri e-postaya düşürme
Form WhatsApp'ı açar. Ek olarak talepleri e-postanıza almak isterseniz:
1. Ücretsiz bir form hizmetinde hesap açın: **Web3Forms** (web3forms.com) veya **Formspree** (formspree.io).
2. Depoda **Settings > Secrets and variables > Actions > Variables** bölümünde şu değişkenleri ekleyin:
   - Formspree: `NEXT_PUBLIC_FORM_ENDPOINT` = Formspree'nin verdiği form adresi.
   - Web3Forms: `NEXT_PUBLIC_FORM_ENDPOINT` = `https://api.web3forms.com/submit` ve `NEXT_PUBLIC_FORM_ACCESS_KEY` = verdikleri anahtar.
3. Actions sekmesinde "GitHub Pages yayını"nı yeniden çalıştırın (Run workflow).
Not: Bu hizmetler form verisini kendi sunucularında işler; KVKK metnindeki ilgili alanı buna göre güncelleyin.

## 5. Google Analytics 4 ve Search Console
- GA4: depo Variables'a `NEXT_PUBLIC_GA_ID` = `G-XXXXXXX` ekleyin ve yayını yeniden çalıştırın. Yalnızca çerez "Kabul et"ten sonra çalışır.
- Search Console: `https://www.hibritohum.com` ekleyin, doğrulayın, `https://www.hibritohum.com/sitemap.xml` adresini gönderin.

## 6. Yayından önce tamamlanması gerekenler
- KVKK, Gizlilik ve Çerez sayfalarındaki **sarı işaretli alanlar** (veri sorumlusu unvanı, adres, e-posta, saklama süresi). Hukuk danışmanı önerilir.
- Gerçek ambalaj fotoğrafı (yüksek çözünürlük) ve ayçiçeği tarlası fotoğrafı.
- Ekim rehberi ve teknik tarım yazıları: ziraat mühendisi incelemesi.
- Hakkımızda sayfasındaki Ukrayna'daki üretici ifadesinin onayı.
- Ambalajdaki ® işareti: marka tescilli değilse kullanmayın.

## Bilgisayarınızda denemek (isteğe bağlı)
```
npm install
npm run dev        # http://localhost:3000
npm run build      # out/ klasörü oluşur
```
