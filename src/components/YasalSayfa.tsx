import SayfaBasligi from "./SayfaBasligi";

/** Doğrulanmamış işletme bilgileri uydurulmaz; köşeli parantezli alanlar sahibi tarafından doldurulmalıdır. */
export const Bos = ({ children }: { children: string }) => (
  <mark className="rounded bg-aycicegi/40 px-1">[{children}]</mark>
);

export default function YasalSayfa({ baslik, yol, children }: { baslik: string; yol: string; children: React.ReactNode }) {
  return (
    <>
      <SayfaBasligi baslik={baslik} yol={[{ ad: baslik }]} />
      <section className="bolum">
        <div className="kap max-w-3xl space-y-4">
          <p className="rounded-xl border-l-8 border-aycicegi bg-zemin p-4 text-sm" data-yol={yol}>
            Sarı işaretli alanlar işletme bilgileri tamamlandığında doldurulacaktır. Yayından önce bir hukuk danışmanının gözden geçirmesi önerilir.
          </p>
          {children}
        </div>
      </section>
    </>
  );
}
