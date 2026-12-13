import { URUN } from "@/lib/site";
import { ekUrunOzellikleri } from "@/lib/ayarlar";

export default async function UrunTablosu() {
  const ek = await ekUrunOzellikleri();
  const satirlar = [...URUN.etiket, ...ek];
  return (
    <table className="w-full border-collapse overflow-hidden rounded-xl bg-white text-left shadow">
      <caption className="sr-only">Tip 361 ürün bilgileri</caption>
      <tbody>
        {satirlar.map((r) => (
          <tr key={r.ad} className="border-b border-zemin last:border-0">
            <th scope="row" className="w-1/2 bg-zemin px-4 py-3 font-semibold text-orman">{r.ad}</th>
            <td className="px-4 py-3">{r.deger}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
