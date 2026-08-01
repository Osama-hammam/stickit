import { createClient } from '@/lib/supabase/server'
import ProductCard from './ProductCard'

export default async function BestSellers() {
  const supabase = await createClient()

  const { data: products } = await supabase
    .from('products')
    .select('*, product_images(*), reviews(*)')
    .eq('best_seller', true)
    .order('created_at', { ascending: false })
    .limit(8)

  if (!products?.length) return null

  return (
    <section className="py-20 md:py-28 bg-[#0F0F0F]">
      <div className="container-store">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="section-label mb-3">🔥 Most Popular</p>
            <h2 className="heading-md text-white">Best Sellers</h2>
          </div>
          <a href="/shop?sort=best-seller" className="text-sm text-white/40 hover:text-brand-red transition-colors font-display font-semibold hidden sm:block">
            View All →
          </a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product as any} />
          ))}
        </div>
      </div>
    </section>
  )
}
