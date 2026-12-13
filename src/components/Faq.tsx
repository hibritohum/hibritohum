import { SSS } from "@/data/sss";

export default function Faq({ liste = SSS }: { liste?: { s: string; c: string }[] }) {
  return (
    <div className="grid gap-3">
      {liste.map((x) => (
        <details key={x.s} className="group rounded-xl border-2 border-orman/15 bg-white p-4 open:border-yaprak">
          <summary className="cursor-pointer list-none font-baslik text-lg font-bold text-orman">
            <span className="mr-2 inline-block transition group-open:rotate-90">›</span>
            {x.s}
          </summary>
          <p className="mt-2 pl-5">{x.c}</p>
        </details>
      ))}
    </div>
  );
}
