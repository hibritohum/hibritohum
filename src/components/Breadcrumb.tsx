import Link from "next/link";
import JsonLd from "./JsonLd";
import { SITE_URL } from "@/lib/site";

export type Kirinti = { ad: string; href?: string };

export default function Breadcrumb({ items }: { items: Kirinti[] }) {
  const tum: Kirinti[] = [{ ad: "Ana Sayfa", href: "/" }, ...items];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: tum.map((k, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: k.ad,
      ...(k.href ? { item: SITE_URL + k.href } : {}),
    })),
  };
  return (
    <nav aria-label="Sayfa yolu" className="text-sm text-metin/70">
      <ol className="flex flex-wrap gap-x-2">
        {tum.map((k, i) => (
          <li key={i} className="flex gap-2">
            {k.href && i < tum.length - 1 ? (
              <Link href={k.href} className="underline underline-offset-2 hover:text-orman">
                {k.ad}
              </Link>
            ) : (
              <span aria-current={i === tum.length - 1 ? "page" : undefined}>{k.ad}</span>
            )}
            {i < tum.length - 1 && <span aria-hidden>›</span>}
          </li>
        ))}
      </ol>
      <JsonLd data={ld} />
    </nav>
  );
}
