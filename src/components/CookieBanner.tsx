"use client";
import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

const GA = process.env.NEXT_PUBLIC_GA_ID;
const ANAHTAR = "hibritohum-cerez";

/** Analitik yalnızca kullanıcı kabul ederse yüklenir. Zorunlu çerez dışında çerez kullanılmaz. */
export default function CookieBanner() {
  const [durum, setDurum] = useState<"?" | "evet" | "hayir">("?");
  const [hazir, setHazir] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem(ANAHTAR);
      if (v === "evet" || v === "hayir") setDurum(v);
    } catch {}
    setHazir(true);
  }, []);

  function ver(v: "evet" | "hayir") {
    try {
      localStorage.setItem(ANAHTAR, v);
    } catch {}
    setDurum(v);
  }

  return (
    <>
      {GA && durum === "evet" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}',{anonymize_ip:true});`}</Script>
        </>
      )}
      {hazir && durum === "?" && (
        <div role="dialog" aria-label="Çerez tercihi" className="fixed inset-x-3 bottom-20 z-50 rounded-xl border-2 border-orman bg-white p-4 shadow-xl md:right-auto md:bottom-5 md:left-5 md:max-w-md">
          <p className="text-sm">
            Sitemizi geliştirmek için isteğe bağlı analiz çerezleri kullanabiliriz. Zorunlu olmayan çerezler yalnızca onayınızla çalışır.{" "}
            <Link href="/cerez-politikasi/" className="underline">Çerez Politikası</Link>
          </p>
          <div className="mt-3 flex gap-2">
            <button className="btn btn-yesil !py-2" onClick={() => ver("evet")}>Kabul et</button>
            <button className="btn !py-2 border-2 border-orman text-orman" onClick={() => ver("hayir")}>Reddet</button>
          </div>
        </div>
      )}
    </>
  );
}
