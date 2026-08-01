'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ShoppingCart, Heart, Eye, Star } from 'lucide-react'
import { useCartStore } from '@/lib/store/cartStore'
import { useWishlistStore } from '@/lib/store/wishlistStore'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/types'
import { toast } from 'sonner'

interface Props { product: Product }

export default function ProductCard({ product }: Props) {
  const [hovered, setHovered] = useState(false)
  const addToCart     = useCartStore((s) => s.addItem)
  const toggleWish    = useWishlistStore((s) => s.toggleItem)
  const inWishlist    = useWishlistStore((s) => s.items.some((i) => i.id === product.id))

  const image   = product.product_images?.[0]?.image_url
  const image2  = product.product_images?.[1]?.image_url
  const avgRating = product.reviews?.length
    ? product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length
    : null

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault()
    addToCart({ 
      id: product.id,
      name: product.name,
      price: product.price,
      sale_price: product.sale_price,
      stock: product.stock,
      image: image || '',
      quantity: 1, 
      variant: 'single' 
    })
    window.dispatchEvent(new CustomEvent('toggleCart', { detail: { open: true } }))
    toast.success('Added to cart!')
  }

  function handleWishlist(e: React.MouseEvent) {
    e.preventDefault()
    toggleWish({
      id: product.id,
      name: product.name,
      price: product.price,
      sale_price: product.sale_price,
      image: image || '',
      slug: product.slug,
      category: product.category
    })
    toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist!')
  }

  return (
    <Link href={`/product/${product.id}`} className="block group">
      <div
        className="product-card"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Image */}
        <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden">
          {image ? (
            <>
              <Image
                src={image}
                alt={product.name}
                fill
                className="object-cover product-card-img"
              />
              {image2 && (
                <Image
                  src={image2}
                  alt={product.name}
                  fill
                  className="object-cover absolute inset-0 product-card-img"
                  style={{ opacity: hovered ? 1 : 0, transition: 'opacity 0.2s ease' }}
                />
              )}
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200">
              <span style={{ fontSize: 56, opacity: 0.3 }}>🏷️</span>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
            {product.sale_price && <span className="badge badge-sale">SALE</span>}
            {product.new_arrival && <span className="badge badge-new">NEW</span>}
            {product.best_seller && <span className="badge badge-hot">HOT</span>}
          </div>

          {/* Actions overlay */}
          <div
            className="absolute inset-0 flex items-end justify-between p-3 z-20"
            style={{
              opacity: hovered ? 1 : 0,
              transition: 'opacity 0.15s ease',
              background: 'linear-gradient(to top, rgba(255,21,0,0.8) 0%, transparent 50%)',
            }}
          >
            <button
              onClick={handleAddToCart}
              id={`add-to-cart-${product.id}`}
              className="flex items-center gap-2 px-4 py-2 bg-black border-2 border-black rounded-none font-display text-white text-lg hover:bg-[#FFEA00] hover:text-black shadow-[4px_4px_0px_#000] transition-all"
              style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.05em' }}
            >
              <ShoppingCart size={18} /> ADD
            </button>
            <div className="flex gap-2">
              <button
                onClick={handleWishlist}
                id={`wishlist-${product.id}`}
                className="btn-icon w-10 h-10"
              >
                <Heart size={18} strokeWidth={3} className={inWishlist ? 'fill-red text-red' : ''} />
              </button>
              <button
                onClick={(e) => { e.preventDefault(); window.location.href = `/product/${product.id}` }}
                className="btn-icon w-10 h-10"
              >
                <Eye size={18} strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="p-4 bg-white border-t-4 border-black flex-1 flex flex-col">
          <p className="text-black/60 font-bold label-xs mb-1">{product.category?.toUpperCase()}</p>
          <h3 className="text-black font-body font-extrabold text-lg leading-snug mb-3 line-clamp-1 group-hover:text-red transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          {avgRating && (
            <div className="flex items-center gap-1 mb-3">
              {[1,2,3,4,5].map((s) => (
                <Star
                  key={s}
                  size={14}
                  className={s <= Math.round(avgRating) ? 'text-black fill-[#FFEA00]' : 'text-gray-300'}
                  strokeWidth={2}
                />
              ))}
              <span className="text-black font-bold text-xs ml-2">({product.reviews?.length})</span>
            </div>
          )}

          <div className="mt-auto"></div>

          {/* Price */}
          <div className="flex items-center gap-3 mt-2">
            {product.sale_price ? (
              <>
                <span className="font-display text-red text-2xl drop-shadow-[2px_2px_0px_#000]">
                  {formatPrice(product.sale_price)}
                </span>
                <span className="text-black/50 font-bold text-sm line-through">{formatPrice(product.price)}</span>
              </>
            ) : (
              <span className="font-display text-black text-2xl drop-shadow-[2px_2px_0px_#FF1500]">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
