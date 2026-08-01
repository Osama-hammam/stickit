import { createClient } from '@/lib/supabase/server'
import ProductCard from './ProductCard'

export default async function FeaturedProducts() {
  try {
    const supabase = await createClient()
    const { data: products } = await supabase
      .from('products')
      .select('*, product_images(*), reviews(*)')
      .eq('featured', true)
      .order('created_at', { ascending: false })
      .limit(8)
    if (!products?.length) return null
    return (
      <section className="py-24 border-b-4 border-black bg-white">
        <div className="container-store">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div>
              <p className="section-label mb-3">HANDPICKED</p>
              <h2 className="display-lg text-black drop-shadow-[4px_4px_0px_#FF1500]">FEATURED DROPS</h2>
            </div>
            <a href="/shop" className="btn-outline hidden sm:flex bg-[#FFEA00]">VIEW ALL →</a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product as any} />
            ))}
          </div>
        </div>
      </section>
    )
  } catch {
    return null
  }
}
