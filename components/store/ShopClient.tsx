'use client'

import { useEffect, useState, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { SlidersHorizontal, X, Search } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import ProductCard from '@/components/store/ProductCard'
import { Product, SortOption } from '@/types'
import { cn } from '@/lib/utils'

const CATEGORIES = [
  { value: '', label: 'All' },
  { value: 'laptop', label: 'Laptop' },
  { value: 'gaming', label: 'Gaming' },
  { value: 'anime', label: 'Anime' },
  { value: 'cars', label: 'Cars' },
  { value: 'cute', label: 'Cute' },
  { value: 'packs', label: 'Packs' },
  { value: 'limited-edition', label: 'Limited Edition' },
  { value: 'streetwear', label: 'Streetwear' },
]

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest',     label: 'Newest First'   },
  { value: 'price-asc',  label: 'Price: Low→High' },
  { value: 'price-desc', label: 'Price: High→Low' },
  { value: 'best-seller',label: 'Best Sellers'    },
]

interface ShopClientProps {
  defaultCategory?: string
  pageTitle?: string
  pageEmoji?: string
  pageDesc?: string
}

export default function ShopClient({ defaultCategory = '', pageTitle = 'All Stickers', pageEmoji, pageDesc }: ShopClientProps) {
  const searchParams = useSearchParams()
  const router       = useRouter()

  const [products, setProducts]   = useState<Product[]>([])
  const [loading, setLoading]     = useState(true)
  const [category, setCategory]   = useState(defaultCategory || (searchParams.get('cat') ?? ''))
  const [sort, setSort]           = useState<SortOption>((searchParams.get('sort') as SortOption) ?? 'newest')
  const [query, setQuery]         = useState(searchParams.get('q') ?? '')
  const [filterOpen, setFilterOpen] = useState(false)

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    const supabase = createClient()
    let q = supabase
      .from('products')
      .select('*, product_images(*), reviews(*)')

    if (category) q = q.eq('category', category)
    if (query)    q = q.ilike('name', `%${query}%`)

    switch (sort) {
      case 'price-asc':  q = q.order('price', { ascending: true });  break
      case 'price-desc': q = q.order('price', { ascending: false }); break
      case 'best-seller': q = q.eq('best_seller', true);              break
      default:           q = q.order('created_at', { ascending: false })
    }

    const { data } = await q.limit(40)
    setProducts((data as Product[]) ?? [])
    setLoading(false)
  }, [category, sort, query])

  useEffect(() => { fetchProducts() }, [fetchProducts])

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Page header */}
      <div
        className="relative py-16 md:py-24 border-b border-white/5 overflow-hidden"
        style={{ background: 'radial-gradient(ellipse 60% 80% at 50% 0%, rgba(185,28,28,0.15), transparent), #0A0A0A' }}
      >
        <div className="container-store text-center">
          <p className="section-label mb-3">{pageEmoji ? `${pageEmoji} ` : ''}Explore</p>
          <h1 className="heading-lg text-white mb-4">{pageTitle}</h1>
          <p className="text-white/40 text-sm">{pageDesc ?? '10,000+ designs. Find your vibe.'}</p>
        </div>
      </div>

      <div className="container-store py-10">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stickers..."
              className="input-base pl-11"
            />
          </div>
          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="input-base w-auto min-w-[180px] bg-brand-card cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value} className="bg-brand-card">{o.label}</option>
            ))}
          </select>
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className={cn('btn-ghost border border-white/8 px-4 py-3', filterOpen && 'border-brand-red/40 text-brand-red')}
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={cn(
                'px-4 py-1.5 rounded-full text-sm font-display font-semibold border transition-all duration-200',
                category === cat.value
                  ? 'bg-brand-red border-brand-red text-white'
                  : 'border-white/10 text-white/50 hover:text-white hover:border-white/25'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {Array(10).fill(null).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="skeleton aspect-square rounded-xl mb-3" />
                <div className="skeleton h-3 w-1/3 mb-2" />
                <div className="skeleton h-4 w-3/4" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4 opacity-20">🔍</div>
            <p className="font-display font-bold text-white text-xl mb-2">No stickers found</p>
            <p className="text-white/30 text-sm mb-6">Try a different search or category</p>
            <button
              onClick={() => { setQuery(''); setCategory(''); }}
              className="btn-outline text-sm px-6 py-3"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs text-white/25 mb-5">{products.length} results</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
