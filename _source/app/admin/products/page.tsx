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
        <h1 className="heading-md text-white">Products</h1>
        <span className="badge-hot">{products?.length ?? 0} total</span>
      </div>
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-white/5">
              <tr>
                {['Product', 'Category', 'Price', 'Stock', 'Flags', ''].map((h) => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs text-white/30 uppercase tracking-wider font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {products?.map((p) => (
                <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-lg bg-brand-card overflow-hidden shrink-0">
                        {p.product_images?.[0]?.image_url
                          ? <Image src={p.product_images[0].image_url} alt={p.name} fill className="object-cover" />
                          : <span className="absolute inset-0 flex items-center justify-center text-lg opacity-30">🏷️</span>
                        }
                      </div>
                      <div>
                        <p className="font-display font-bold text-white text-sm">{p.name}</p>
                        <p className="text-xs text-white/30">{p.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-white/50 capitalize">{p.category}</td>
                  <td className="px-5 py-4">
                    <div>
                      <span className="font-display font-bold text-white">{formatPrice(p.sale_price ?? p.price)}</span>
                      {p.sale_price && <span className="text-xs text-white/25 line-through ml-2">{formatPrice(p.price)}</span>}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`font-bold ${p.stock > 10 ? 'text-green-400' : p.stock > 0 ? 'text-yellow-400' : 'text-red-400'}`}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-1.5 flex-wrap">
                      {p.featured    && <span className="badge-hot text-[10px]">Featured</span>}
                      {p.best_seller && <span className="badge-hot text-[10px]">Hot</span>}
                      {p.new_arrival && <span className="badge-new text-[10px]">New</span>}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <Link href={`/product/${p.id}`} className="text-xs text-white/30 hover:text-brand-red transition-colors">View →</Link>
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
