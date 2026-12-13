"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NAV, waLink, WA_GENEL } from "@/lib/site";

export default function Header() {
  const [acik, setAcik] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b-4 border-aycicegi bg-white/95 backdrop-blur">
      <div className="kap flex items-center justify-between gap-4 py-2">
        <Link href="/" aria-label="HİBRİTOHUM ana sayfa" onClick={() => setAcik(false)}>
          <Image src="/images/logo.webp" alt="HİBRİTOHUM logosu" width={96} height={64} priority className="h-14 w-auto" />
        </Link>

        <nav aria-label="Ana menü" className="hidden items-center gap-5 text-[0.95rem] font-semibold text-orman xl:flex">
          {NAV.slice(1).map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-yaprak">
              {n.ad}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={waLink(WA_GENEL)} target="_blank" rel="noopener" className="btn btn-wa hidden !py-2 sm:inline-flex">
            WhatsApp
          </a>
          <button
            type="button"
            className="rounded-lg border-2 border-orman px-3 py-2 font-bold text-orman xl:hidden"
            aria-expanded={acik}
            aria-controls="mobil-menu"
            onClick={() => setAcik(!acik)}
          >
            {acik ? "Kapat" : "Menü"}
          </button>
        </div>
      </div>

      {acik && (
        <nav id="mobil-menu" aria-label="Mobil menü" className="border-t bg-white xl:hidden">
          <ul className="kap grid py-2">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setAcik(false)} className="block border-b border-zemin py-3 text-lg font-semibold text-orman">
                  {n.ad}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
