'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag, Star, Package, Shield, Truck, ChevronLeft } from 'lucide-react'
import { useCartStore } from '@/lib/store/cartStore'
import { useWishlistStore } from '@/lib/store/wishlistStore'
import { formatPrice, getDiscountPercentage } from '@/lib/utils'
import { toast } from 'sonner'
import { Product } from '@/types'
import ProductCard from './ProductCard'
import { cn } from '@/lib/utils'

const VARIANTS = [
  { value: 'single',   label: 'Single',   desc: '1 sticker'   },
  { value: 'pack-5',   label: '5-Pack',   desc: '5 stickers'  },
  { value: 'pack-10',  label: '10-Pack',  desc: '10 stickers' },
  { value: 'pack-25',  label: '25-Pack',  desc: '25 stickers' },
]

interface Props {
  product: Product & { product_images: any[]; product_variants: any[]; reviews: any[] }
  related: Product[]
}

export default function ProductDetailClient({ product, related }: Props) {
  const [activeImg, setActiveImg]   = useState(0)
  const [variant, setVariant]       = useState('single')
  const [quantity, setQuantity]     = useState(1)
  const [adding, setAdding]         = useState(false)

  const addItem      = useCartStore((s) => s.addItem)
  const toggleItem   = useWishlistStore((s) => s.toggleItem)
  const isInWishlist = useWishlistStore((s) => s.isInWishlist(product.id))

  const images = product.product_images ?? []
  const primaryImage = images[activeImg]?.image_url ?? ''
  const effectivePrice = product.sale_price ?? product.price
  const discountPct = product.sale_price ? getDiscountPercentage(product.price, product.sale_price) : null
  const avgRating = product.reviews?.length
    ? Math.round(product.reviews.reduce((s: number, r: any) => s + r.rating, 0) / product.reviews.length)
    : null

  const handleAddToCart = () => {
    setAdding(true)
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      sale_price: product.sale_price,
      image: primaryImage,
      quantity,
      variant,
      stock: product.stock,
    })
    toast.success('Added to cart 🔥', { description: product.name })
    setTimeout(() => setAdding(false), 800)
    window.dispatchEvent(new CustomEvent('toggleCart'))
  }

  return (
    <div className="min-h-screen bg-brand-black">
      <div className="container-store py-8 md:py-14">
        {/* Back */}
        <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-white/35 hover:text-white transition-colors mb-8 group">
          <ChevronLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
          Back to Shop
        </Link>

        {/* Product layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

          {/* Images */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-square rounded-2xl bg-brand-card overflow-hidden border border-white/5">
              {primaryImage ? (
                <Image src={primaryImage} alt={product.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" priority />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-20">🏷️</div>
              )}
              {discountPct && (
                <div className="absolute top-4 left-4 badge-sale">{discountPct}% OFF</div>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img: any, i: number) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={cn(
                      'relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors shrink-0',
                      activeImg === i ? 'border-brand-red' : 'border-white/10 hover:border-white/30'
                    )}
                  >
                    <Image src={img.image_url} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="section-label mb-2">{product.category.replace('-', ' ')}</p>
              <h1 className="font-display font-black text-white text-3xl md:text-4xl leading-tight mb-3">
                {product.name}
              </h1>

              {/* Rating */}
              {avgRating && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} size={14} className={s <= avgRating ? 'text-brand-red fill-brand-red' : 'text-white/15'} />
                    ))}
                  </div>
                  <span className="text-sm text-white/40">({product.reviews.length} reviews)</span>
                </div>
              )}

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="font-display font-black text-white text-3xl">
                  {formatPrice(effectivePrice)}
                </span>
                {product.sale_price && (
                  <span className="text-lg text-white/25 line-through">{formatPrice(product.price)}</span>
                )}
              </div>
            </div>

            {/* Description */}
            {product.description && (
              <p className="text-white/50 text-sm leading-relaxed">{product.description}</p>
            )}

            {/* Variant selector */}
            <div>
              <p className="text-sm font-display font-bold text-white mb-3">Pack Size</p>
              <div className="grid grid-cols-2 gap-2">
                {VARIANTS.map((v) => (
                  <button
                    key={v.value}
                    onClick={() => setVariant(v.value)}
                    className={cn(
                      'p-3 rounded-xl border text-left transition-all duration-200',
                      variant === v.value
                        ? 'border-brand-red bg-brand-red/10 text-white'
                        : 'border-white/10 text-white/50 hover:border-white/25 hover:text-white'
                    )}
                  >
                    <p className="font-display font-bold text-sm">{v.label}</p>
                    <p className="text-xs opacity-60">{v.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <p className="text-sm font-display font-bold text-white mb-3">Quantity</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-white/50 hover:text-white transition-colors w-6 text-center"
                  >−</button>
                  <span className="font-display font-bold text-white w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="text-white/50 hover:text-white transition-colors w-6 text-center"
                  >+</button>
                </div>
                <span className="text-xs text-white/25">{product.stock} in stock</span>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                disabled={adding || product.stock === 0}
                className={cn('btn-red flex-1 text-base py-4', adding && 'bg-green-600')}
              >
                <ShoppingBag size={18} />
                {adding ? 'Added!' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button
                onClick={() => {
                  toggleItem({ id: product.id, name: product.name, price: product.price, sale_price: product.sale_price, image: primaryImage, slug: product.slug, category: product.category })
                  toast.success(isInWishlist ? 'Removed from wishlist' : 'Added to wishlist ❤️')
                }}
                className={cn(
                  'w-14 h-14 rounded-2xl border flex items-center justify-center transition-all duration-200',
                  isInWishlist ? 'border-brand-red bg-brand-red/10 text-brand-red' : 'border-white/10 text-white/50 hover:border-white/25 hover:text-white'
                )}
                aria-label="Wishlist"
              >
                <Heart size={20} fill={isInWishlist ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Perks */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: Truck,   label: 'Fast Shipping'    },
                { icon: Shield,  label: 'Waterproof'       },
                { icon: Package, label: 'Secure Packaging' },
              ].map((p, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5 text-center p-3 rounded-xl bg-white/[0.03]">
                  <p.icon size={16} className="text-brand-red" />
                  <span className="text-xs text-white/40 font-display font-semibold">{p.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews */}
        {product.reviews?.length > 0 && (
          <div className="mt-20">
            <h2 className="heading-md text-white mb-8">Customer Reviews</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {product.reviews.map((review: any) => (
                <div key={review.id} className="glass-card p-5">
                  <div className="flex gap-0.5 mb-3">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} size={12} className={s <= review.rating ? 'text-brand-red fill-brand-red' : 'text-white/10'} />
                    ))}
                  </div>
                  {review.comment && <p className="text-sm text-white/55 leading-relaxed mb-3">&ldquo;{review.comment}&rdquo;</p>}
                  <p className="text-xs text-white/25 font-display font-semibold">
                    {review.profile?.full_name ?? 'Anonymous'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="heading-md text-white mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
