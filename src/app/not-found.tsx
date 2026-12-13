import Link from "next/link";

export const metadata = { title: "Sayfa bulunamadı", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="bolum">
      <div className="kap max-w-xl text-center">
        <h1 className="text-5xl">404</h1>
        <p className="mt-3 text-xl">Aradığınız sayfa bulunamadı.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-yesil">Ana sayfa</Link>
          <Link href="/aycicegi-tohumu/tip-361/" className="btn btn-sari">Ürünü incele</Link>
        </div>
      </div>
    </section>
  );
}
