import { createClient } from '@/lib/supabase/server'
import ProductCard from './ProductCard'

export default async function NewArrivals() {
  try {
    const supabase = await createClient()
    const { data: products } = await supabase
      .from('products')
      .select('*, product_images(*), reviews(*)')
      .eq('new_arrival', true)
      .order('created_at', { ascending: false })
      .limit(8)
    if (!products?.length) return null
    return (
      <section className="py-24">
        <div className="container-store">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="section-label mb-3">JUST DROPPED</p>
              <h2 className="display-lg text-white">NEW ARRIVALS</h2>
            </div>
            <a href="/shop?sort=newest" className="btn-ghost hidden sm:flex">VIEW ALL →</a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {products.map((product) => (<ProductCard key={product.id} product={product as any} />))}
          </div>
        </div>
      </section>
    )
  } catch {
    return null
  }
}
