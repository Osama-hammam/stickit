import { createClient } from '@/lib/supabase/server'
import { formatPrice } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Admin — Products' }

export default async function AdminProductsPage() {
  const supabase = await createClient()
  const { data: products } = await supabase
    .from('products')
    .select('*, product_images(*)')
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-4xl text-black drop-shadow-[2px_2px_0px_#FF0000] uppercase">Products</h1>
        <span className="badge badge-sale shadow-none bg-red text-white text-sm py-2 px-4">{products?.length ?? 0} TOTAL</span>
      </div>
      <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b-4 border-black bg-[#FFEA00]">
              <tr>
                {['Product', 'Category', 'Price', 'Stock', 'Flags', ''].map((h) => (
                  <th key={h} className="text-left px-5 py-4 text-sm text-black uppercase tracking-wider font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black/10">
              {products?.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-4">
                      <div className="relative w-12 h-12 border-2 border-black shadow-[2px_2px_0px_#000] bg-gray-100 overflow-hidden shrink-0">
                        {p.product_images?.[0]?.image_url
                          ? <Image src={p.product_images[0].image_url} alt={p.name} fill className="object-cover" />
                          : <span className="absolute inset-0 flex items-center justify-center text-lg opacity-30">🏷️</span>
                        }
                      </div>
                      <div>
                        <p className="font-body font-bold text-black text-sm">{p.name}</p>
                        <p className="text-xs text-black/50 font-bold font-mono">{p.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-black/70 font-bold uppercase tracking-wider text-xs">{p.category}</td>
                  <td className="px-5 py-4">
                    <div>
                      <span className="font-display font-bold text-xl text-black">{formatPrice(p.sale_price ?? p.price)}</span>
                      {p.sale_price && <span className="text-xs text-red line-through ml-2 font-bold">{formatPrice(p.price)}</span>}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`font-black text-sm border-2 border-black px-2 py-1 shadow-[2px_2px_0px_#000] ${p.stock > 10 ? 'bg-[#00FF88] text-black' : p.stock > 0 ? 'bg-[#FFEA00] text-black' : 'bg-red text-white'}`}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2 flex-wrap">
                      {p.featured    && <span className="badge shadow-none border-2 border-black bg-blue-400 text-white text-[10px]">Featured</span>}
                      {p.best_seller && <span className="badge shadow-none border-2 border-black bg-red text-white text-[10px]">Hot</span>}
                      {p.new_arrival && <span className="badge shadow-none border-2 border-black bg-[#FFEA00] text-black text-[10px]">New</span>}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <Link href={`/product/${p.id}`} className="text-xs font-bold text-black border-2 border-black bg-white px-3 py-1.5 shadow-[2px_2px_0px_#000] hover:bg-[#FFEA00] hover:-translate-y-0.5 transition-all">VIEW →</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
