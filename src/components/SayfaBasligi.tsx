import Breadcrumb, { type Kirinti } from "./Breadcrumb";

export default function SayfaBasligi({ baslik, ozet, yol }: { baslik: string; ozet?: string; yol: Kirinti[] }) {
  return (
    <section className="bg-zemin">
      <div className="kap py-8 md:py-12">
        <Breadcrumb items={yol} />
        <h1 className="mt-4 text-3xl sm:text-5xl">{baslik}</h1>
        {ozet && <p className="mt-3 max-w-3xl text-lg">{ozet}</p>}
      </div>
    </section>
  );
}
