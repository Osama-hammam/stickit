'use client'

import { useWishlistStore } from '@/lib/store/wishlistStore'
import { formatPrice } from '@/lib/utils'
import { Heart, Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-brand-black flex flex-col items-center justify-center text-center py-24">
        <div className="text-8xl mb-6 opacity-20"><Heart /></div>
        <h1 className="heading-md text-white mb-3">Your wishlist is empty</h1>
        <p className="text-white/35 mb-8">Save stickers you love and come back later</p>
        <Link href="/shop" className="btn-red px-8 py-4">Browse Stickers</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brand-black py-12 md:py-16">
      <div className="container-store">
        <h1 className="heading-md text-white mb-10">Wishlist <span className="text-white/25 text-2xl">({items.length})</span></h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <div key={item.id} className="product-card group">
              <div className="relative aspect-square bg-brand-card overflow-hidden">
                {item.image ? (
                  <Image src={item.image} alt={item.name} fill className="object-cover product-card-image" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-20">🏷️</div>
                )}
                <button
                  onClick={() => removeItem(item.id)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-red-400 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-400/20"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <div className="p-3.5">
                <p className="text-xs text-white/30 mb-1 capitalize">{item.category}</p>
                <Link href={`/product/${item.id}`} className="font-display font-bold text-white text-sm hover:text-brand-red transition-colors line-clamp-1">{item.name}</Link>
                <div className="flex items-center gap-2 mt-2">
                  <span className="font-display font-black text-white">{formatPrice(item.sale_price ?? item.price)}</span>
                  {item.sale_price && <span className="text-xs text-white/25 line-through">{formatPrice(item.price)}</span>}
                </div>
                <Link href={`/product/${item.id}`} className="btn-red w-full text-center text-xs py-2 mt-3 block">Add to Cart</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
