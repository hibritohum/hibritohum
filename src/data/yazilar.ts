export type Yazi = {
  slug: string;
  baslik: string;
  seoBaslik: string;
  meta: string;
  kategori: "tarim" | "ekim";
  /** Yalnızca teknik inceleme yapılmış yazılar yayınlanır. */
  yayinda: boolean;
  tarih: string;
  yazar: string;
  teknikInceleyen: string | null;
  bolumler: { baslik: string; paragraflar: string[] }[];
  ilgili: string[];
};

const YAZAR = "HİBRİTOHUM Editör";

/**
 * Başlangıç içerikleri. Tarımsal teknik içerikli yazılar (ekim, gübreleme, sulama, hasat vb.)
 * ziraat mühendisi incelemesinden geçmeden yayınlanmaz: yayinda=false.
 * Yönetim panelinden (yazilar tablosu) düzenlenip yayına alınabilir.
 */
export const YAZILAR: Yazi[] = [
  {
    slug: "aycicegi-tohumu-nedir",
    baslik: "Ayçiçeği tohumu nedir?",
    seoBaslik: "Ayçiçeği Tohumu Nedir? Tohumluk ve Çerezlik Farkı | HİBRİTOHUM",
    meta: "Ayçiçeği tohumu nedir, ekim için kullanılan tohumluk ile çerezlik ve yağlık ayçiçeği arasındaki fark nedir? Kısa ve anlaşılır bilgi.",
    kategori: "tarim",
    yayinda: true,
    tarih: "2026-12-13",
    yazar: YAZAR,
    teknikInceleyen: null,
    bolumler: [
      {
        baslik: "Kısaca ayçiçeği tohumu",
        paragraflar: [
          "Ayçiçeği tohumu, ayçiçeği bitkisinin (Helianthus annuus) tabla adı verilen çiçek başında oluşan meyvesidir. Aynı ürün üç farklı amaçla karşımıza çıkar: yağ üretimi, çerez olarak tüketim ve ekim için tohumluk.",
        ],
      },
      {
        baslik: "Tohumluk ile çerezlik aynı şey değildir",
        paragraflar: [
          "Ekimde kullanılacak ayçiçeği tohumu, tohumluk olarak üretilir. Boylanır, temizlenir, kalibre edilir ve çoğu zaman ekim öncesi işlemden geçirilir. Markette çerez olarak satılan ya da yağ fabrikasına giden ürün ekim için üretilmemiştir; çimlenme gücü ve saflığı bilinmez.",
          "Bu nedenle ekim için tohum alırken ambalaj üzerindeki ürün bilgilerine, parti numarasına ve kategori (generasyon) bilgisine bakmak önemlidir.",
        ],
      },
    ],
    ilgili: ["hibrit-aycicegi-tohumu-nedir", "aycicegi-tohumu-secerken-dikkat"],
  },
  {
    slug: "hibrit-aycicegi-tohumu-nedir",
    baslik: "Hibrit ayçiçeği tohumu nedir?",
    seoBaslik: "Hibrit Ayçiçeği Tohumu Nedir? | HİBRİTOHUM",
    meta: "Hibrit ayçiçeği tohumu iki ebeveyn hattının melezlenmesiyle elde edilir. Hibritin ne olduğunu ve neden her yıl yeniden tohum alınması gerektiğini öğrenin.",
    kategori: "tarim",
    yayinda: true,
    tarih: "2026-12-13",
    yazar: YAZAR,
    teknikInceleyen: null,
    bolumler: [
      {
        baslik: "Hibrit ne demek?",
        paragraflar: [
          "Hibrit tohum, genetik olarak birbirinden farklı iki ebeveyn hattının kontrollü şekilde melezlenmesiyle elde edilen birinci nesil (F1) tohumdur. Amaç, iki ebeveynin iyi yönlerini tek bitkide toplamaktır.",
        ],
      },
      {
        baslik: "Hibritin kendi tohumu neden ekilmez?",
        paragraflar: [
          "Hibrit bitkiden elde edilen tohum ekildiğinde, sonraki nesilde özellikler ayrışır. Tarladaki bitkiler birbirinden farklı gelişebilir. Bu yüzden hibrit tohum her ekim sezonu için yeniden temin edilir.",
        ],
      },
    ],
    ilgili: ["aycicegi-tohumu-nedir", "aycicegi-tohumu-secerken-dikkat"],
  },
  {
    slug: "aycicegi-tohumu-secerken-dikkat",
    baslik: "Ayçiçeği tohumu seçerken nelere dikkat edilmeli?",
    seoBaslik: "Ayçiçeği Tohumu Seçerken Nelere Dikkat Edilmeli? | HİBRİTOHUM",
    meta: "Ekim için ayçiçeği tohumu alırken ambalaj bilgileri, parti numarası, kategori ve işlem bilgisi gibi kontrol edilmesi gereken noktalar.",
    kategori: "tarim",
    yayinda: true,
    tarih: "2026-12-13",
    yazar: YAZAR,
    teknikInceleyen: null,
    bolumler: [
      {
        baslik: "Ambalaj üzerindeki bilgileri kontrol edin",
        paragraflar: [
          "Düzgün etiketlenmiş bir tohumluk ambalajında en az şu bilgiler bulunur: ürün ve çeşit adı, kategori (generasyon), parti numarası, ambalaj miktarı, paketleme yılı, uygulanan işlem (ilaçlama) ve kalibrasyon bilgisi.",
          "Parti numarası, aldığınız tohumun hangi partiden geldiğini izlemenizi sağlar. Bir sorun yaşarsanız üreticiye ya da satıcıya bu numarayla başvurabilirsiniz.",
        ],
      },
      {
        baslik: "Kategori ve standart bilgisi",
        paragraflar: [
          "Ambalajda tohumun hangi kategoride (örneğin sertifikalı) olduğu ve hangi standarda göre hazırlandığı yazmalıdır. Bu bilgiler yoksa satıcıdan yazılı bilgi isteyin.",
        ],
      },
      {
        baslik: "Satıcıya sorulacak sorular",
        paragraflar: [
          "Tohumun hangi bölgede ekilmeye uygun olduğunu, önerilen ekim sıklığını ve tohumlukla ilgili belgeleri sorun. Çeşit, bölgeniz ve toprağınız için ziraat mühendisine danışmak her zaman en doğru yoldur.",
        ],
      },
    ],
    ilgili: ["aycicegi-tohumu-nedir", "hibrit-aycicegi-tohumu-nedir"],
  },
  // ---- Taslaklar: teknik inceleme sonrası yayınlanacak ----
  ...(
    [
      ["aycicegi-ekimi-nasil-yapilir", "Ayçiçeği ekimi nasıl yapılır?", "ekim"],
      ["aycicegi-ekim-zamani", "Ayçiçeği ekim zamanı", "ekim"],
      ["aycicegi-yetistiriciligi", "Ayçiçeği yetiştiriciliği", "tarim"],
      ["aycicegi-toprak-hazirligi", "Ayçiçeğinde toprak hazırlığı", "ekim"],
      ["aycicegi-gubreleme", "Ayçiçeğinde gübreleme", "tarim"],
      ["aycicegi-sulama", "Ayçiçeğinde sulama", "tarim"],
      ["aycicegi-hasat", "Ayçiçeğinde hasat", "tarim"],
    ] as const
  ).map(
    ([slug, baslik, kategori]): Yazi => ({
      slug,
      baslik,
      seoBaslik: `${baslik} | HİBRİTOHUM`,
      meta: `${baslik} hakkında bölgeye ve çeşide göre değişen önemli noktalar.`,
      kategori,
      yayinda: false,
      tarih: "2026-12-13",
      yazar: YAZAR,
      teknikInceleyen: null,
      bolumler: [
        {
          baslik: "Taslak",
          paragraflar: [
            "Bu yazı ziraat mühendisi incelemesi ve güvenilir kaynak kontrolünden sonra yazılacak ve yayınlanacaktır.",
          ],
        },
      ],
      ilgili: [],
    })
  ),
];

export const yayinlananlar = () => YAZILAR.filter((y) => y.yayinda);
export const yaziBul = (slug: string) => YAZILAR.find((y) => y.slug === slug && y.yayinda);
