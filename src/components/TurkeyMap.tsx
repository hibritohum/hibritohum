import Link from "next/link";
import { HARITA, HARITA_VIEWBOX } from "@/lib/iller";

/** 81 il, her biri gerçek bir bağlantı (SEO + klavye + dokunmatik uyumlu). Sunucuda çizilir, JavaScript gerektirmez. */
export default function TurkeyMap() {
  return (
    <div>
      <svg
        viewBox={HARITA_VIEWBOX}
        role="group"
        aria-label="Türkiye haritası: bir il seçin"
        className="harita h-auto w-full"
      >
        {HARITA.map((i) => (
          <Link key={i.slug} href={`/iller/${i.slug}/`} aria-label={`${i.name} ayçiçeği tohumu bilgisi`}>
            <path d={i.path}>
              <title>{i.name}</title>
            </path>
          </Link>
        ))}
      </svg>
    </div>
  );
}
