"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ILLER } from "@/lib/iller";
import { WA_NUMARA } from "@/lib/site";

/**
 * GitHub Pages sunucu çalıştırmaz. Bu form iki şekilde çalışır:
 *  1) Varsayılan: doldurulan bilgiler hazır bir WhatsApp mesajına dönüşür ve WhatsApp açılır.
 *  2) İsteğe bağlı: NEXT_PUBLIC_FORM_ENDPOINT tanımlıysa (Formspree / Web3Forms) talep ayrıca e-postanıza gönderilir.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
const ACCESS_KEY = process.env.NEXT_PUBLIC_FORM_ACCESS_KEY; // Web3Forms herkese açık anahtarı

type Props = { defaultIl?: string; defaultIlce?: string; baslik?: string };

export default function QuoteForm({ defaultIl = "", defaultIlce = "", baslik = "Teklif ve bilgi talebi" }: Props) {
  const [il, setIl] = useState(defaultIl);
  const [durum, setDurum] = useState<"bos" | "gonderiliyor" | "ok" | "hata">("bos");
  const [hata, setHata] = useState("");
  const [waUrl, setWaUrl] = useState("");
  const ilceler = useMemo(() => ILLER.find((i) => i.slug === il)?.ilceler ?? [], [il]);

  async function gonder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("web")) return; // bot tuzağı
    const ilAd = ILLER.find((i) => i.slug === il)?.name ?? "";
    const ad = String(f.get("ad") || "").trim();
    const tel = String(f.get("telefon") || "").trim();
    const ilce = String(f.get("ilce") || "");
    const donum = String(f.get("donum") || "");
    const mesaj = String(f.get("mesaj") || "").trim();

    const satirlar = [
      "Merhaba, HİBRİTOHUM Tip 361 Ayçiçeği Hibrit Tohumu için fiyat ve sipariş bilgisi almak istiyorum.",
      `Ad Soyad: ${ad}`,
      `Telefon: ${tel}`,
      `İl: ${ilAd}${ilce ? ` / ${ilce}` : ""}`,
      donum ? `Arazi: ${donum} dönüm` : "",
      mesaj ? `Mesaj: ${mesaj}` : "",
    ].filter(Boolean);
    const url = `https://wa.me/${WA_NUMARA}?text=${encodeURIComponent(satirlar.join("\n"))}`;
    setWaUrl(url);
    setDurum("gonderiliyor");
    setHata("");

    // İsteğe bağlı: harici form hizmetine kayıt (e-posta bildirimi)
    if (ENDPOINT) {
      try {
        const r = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            ...(ACCESS_KEY ? { access_key: ACCESS_KEY, subject: "HİBRİTOHUM yeni teklif talebi" } : {}),
            ad, telefon: tel, il: ilAd, ilce, donum, mesaj,
            kvkk_onay: "evet", sayfa: window.location.pathname,
          }),
        });
        if (!r.ok) throw new Error();
      } catch {
        setHata("Talep e-postaya iletilemedi. Lütfen aşağıdaki WhatsApp düğmesiyle gönderin.");
        setDurum("hata");
        return;
      }
    }
    setDurum("ok");
    window.open(url, "_blank", "noopener");
  }

  if (durum === "ok") {
    return (
      <div role="status" className="rounded-2xl border-2 border-yaprak bg-white p-6 text-metin">
        <h3 className="text-2xl">Mesajınız hazırlandı</h3>
        <p className="mt-2">
          {ENDPOINT ? "Talebiniz bize iletildi. " : ""}WhatsApp açıldı. Mesajı <b>göndermeyi unutmayın</b>; WhatsApp açılmadıysa aşağıdaki düğmeye basın.
        </p>
        <a href={waUrl} target="_blank" rel="noopener" className="btn btn-wa mt-4">WhatsApp’ta mesajı aç</a>
      </div>
    );
  }

  const alan = "mt-1 w-full rounded-lg border-2 border-orman/30 bg-white px-3 py-2.5 focus:border-orman";
  return (
    <form onSubmit={gonder} className="relative grid gap-4 rounded-2xl bg-white p-6 text-metin shadow-lg">
      <h3 className="text-2xl">{baslik}</h3>

      <label className="font-semibold">Ad Soyad
        <input name="ad" required minLength={3} maxLength={80} autoComplete="name" className={alan} />
      </label>
      <label className="font-semibold">Telefon
        <input name="telefon" type="tel" required inputMode="tel" autoComplete="tel" placeholder="05xx xxx xx xx" pattern="[0-9 +]{10,18}" title="Örnek: 0532 555 11 22" className={alan} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="font-semibold">İl
          <select name="il" required value={il} onChange={(e) => setIl(e.target.value)} className={alan}>
            <option value="">İl seçin</option>
            {ILLER.map((i) => <option key={i.slug} value={i.slug}>{i.name}</option>)}
          </select>
        </label>
        <label className="font-semibold">İlçe
          <select name="ilce" defaultValue={defaultIlce} key={il} className={alan} disabled={!il}>
            <option value="">{il ? "İlçe seçin" : "Önce il seçin"}</option>
            {ilceler.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </label>
      </div>
      <label className="font-semibold">Arazi büyüklüğü (dönüm)
        <input name="donum" type="number" min={0} max={1000000} inputMode="decimal" className={alan} />
      </label>
      <label className="font-semibold">Mesaj
        <textarea name="mesaj" rows={3} maxLength={1000} className={alan} />
      </label>

      {/* Bot tuzağı: insanlar görmez */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Web siteniz<input name="web" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <label className="flex gap-3 text-sm">
        <input name="kvkk" type="checkbox" required className="mt-1 h-5 w-5 shrink-0" />
        <span>
          <Link href="/kvkk/" className="underline" target="_blank">KVKK Aydınlatma Metni</Link>’ni okudum; verilerimin talebime dönüş yapılması amacıyla işlenmesini kabul ediyorum.
        </span>
      </label>

      {durum === "hata" && (
        <div role="alert" className="rounded-lg bg-red-50 p-3 font-semibold text-red-800">
          {hata}
          <a href={waUrl} target="_blank" rel="noopener" className="btn btn-wa mt-3">WhatsApp ile gönder</a>
        </div>
      )}

      <button type="submit" disabled={durum === "gonderiliyor"} className="btn btn-wa disabled:opacity-60">
        {durum === "gonderiliyor" ? "Hazırlanıyor…" : "WhatsApp ile gönder"}
      </button>
      <p className="text-xs text-metin/70">Bilgileriniz WhatsApp mesajı olarak 0 (534) 525 70 14 numarasına gönderilir.</p>
    </form>
  );
}
