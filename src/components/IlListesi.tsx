import Link from "next/link";
import { ILLER } from "@/lib/iller";

export default function IlListesi() {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3 lg:grid-cols-4">
      {ILLER.map((i) => (
        <li key={i.slug}>
          <Link href={`/iller/${i.slug}/`} className="block rounded py-1.5 text-orman underline-offset-2 hover:underline">
            {i.name} ayçiçeği tohumu
          </Link>
        </li>
      ))}
    </ul>
  );
}
