'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react'
import { useCartStore } from '@/lib/store/cartStore'
import { useWishlistStore } from '@/lib/store/wishlistStore'
import { formatPrice, getDiscountPercentage, cn } from '@/lib/utils'
import { toast } from 'sonner'
import { Product } from '@/types'
import { useState } from 'react'

interface ProductCardProps {
  product: Product
  className?: string
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const addItem      = useCartStore((s) => s.addItem)
  const toggleItem   = useWishlistStore((s) => s.toggleItem)
  const isInWishlist = useWishlistStore((s) => s.isInWishlist(product.id))
  const [adding, setAdding] = useState(false)

  const primaryImage = product.product_images?.[0]?.image_url ?? ''
  const effectivePrice = product.sale_price ?? product.price
  const discountPct = product.sale_price
    ? getDiscountPercentage(product.price, product.sale_price)
    : null

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    setAdding(true)
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      sale_price: product.sale_price,
      image: primaryImage,
      quantity: 1,
      variant: 'single',
      stock: product.stock,
    })
    toast.success('Added to cart 🔥', {
      description: product.name,
    })
    setTimeout(() => setAdding(false), 800)
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    toggleItem({
      id: product.id,
      name: product.name,
      price: product.price,
      sale_price: product.sale_price,
      image: primaryImage,
      slug: product.slug,
      category: product.category,
    })
    toast.success(isInWishlist ? 'Removed from wishlist' : 'Added to wishlist ❤️')
  }

  return (
    <Link href={`/product/${product.id}`} className={cn('product-card group block', className)}>

      {/* Image */}
      <div className="relative aspect-square bg-brand-card overflow-hidden">
        {primaryImage ? (
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            className="object-cover product-card-image"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-30 select-none">
            🏷️
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {discountPct && <span className="badge-sale">-{discountPct}%</span>}
          {product.new_arrival && <span className="badge-new">New</span>}
          {product.best_seller && <span className="badge-hot">🔥 Hot</span>}
        </div>

        {/* Actions overlay */}
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
          <button
            onClick={handleWishlist}
            className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white hover:bg-brand-red transition-colors"
            aria-label="Add to wishlist"
          >
            <Heart
              size={14}
              strokeWidth={2}
              fill={isInWishlist ? 'currentColor' : 'none'}
              className={isInWishlist ? 'text-brand-red' : ''}
            />
          </button>
          <Link
            href={`/product/${product.id}`}
            onClick={(e) => e.stopPropagation()}
            className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Quick view"
          >
            <Eye size={14} strokeWidth={2} />
          </Link>
        </div>

        {/* Add to cart bottom bar */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
          <button
            onClick={handleAddToCart}
            disabled={adding || product.stock === 0}
            className={cn(
              'w-full py-3 flex items-center justify-center gap-2 text-sm font-display font-bold transition-all',
              adding
                ? 'bg-green-600 text-white'
                : product.stock === 0
                ? 'bg-white/10 text-white/30 cursor-not-allowed'
                : 'bg-brand-red text-white hover:bg-brand-red-dark'
            )}
          >
            <ShoppingBag size={15} strokeWidth={2} />
            {adding ? 'Added!' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-3.5">
        <p className="text-xs text-white/30 uppercase tracking-widest mb-1.5 font-display">
          {product.category.replace('-', ' ')}
        </p>
        <h3 className="text-sm font-display font-bold text-white line-clamp-1 group-hover:text-brand-red transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        {product.reviews && product.reviews.length > 0 && (
          <div className="flex items-center gap-1 mt-1.5">
            {[1,2,3,4,5].map((star) => (
              <Star
                key={star}
                size={10}
                className={star <= 4 ? 'text-brand-red fill-brand-red' : 'text-white/20'}
              />
            ))}
            <span className="text-xs text-white/30 ml-1">({product.reviews.length})</span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-base font-display font-black text-white">
            {formatPrice(effectivePrice)}
          </span>
          {product.sale_price && (
            <span className="text-xs text-white/30 line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
