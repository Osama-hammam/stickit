'use client'

import { useCartStore } from '@/lib/store/cartStore'
import { useSettingsStore } from '@/lib/store/settingsStore'
import { formatPrice } from '@/lib/utils'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal, getTotal, getDiscountAmount, couponCode, discountPercentage } = useCartStore()
  const { getShippingCost, freeShippingThreshold } = useSettingsStore()
  const subtotal = getSubtotal()
  const shipping = getShippingCost(subtotal)

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-brand-black flex flex-col items-center justify-center text-center py-24">
        <div className="text-8xl opacity-20 mb-6">🛒</div>
        <h1 className="heading-md text-white mb-3">Your cart is empty</h1>
        <p className="text-white/35 mb-8">Add some awesome stickers to get started</p>
        <Link href="/shop" className="btn-red px-8 py-4">Browse Stickers</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brand-black py-12 md:py-16">
      <div className="container-store">
        <h1 className="heading-md text-white mb-10">Your Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, idx) => (
              <div key={`${item.id}-${item.variant}-${idx}`} className="glass-card p-5 flex gap-4">
                <div className="relative w-20 h-20 rounded-xl bg-brand-card overflow-hidden shrink-0">
                  {item.image ? <Image src={item.image} alt={item.name} fill className="object-cover" /> : <div className="absolute inset-0 flex items-center justify-center text-3xl opacity-30">🏷️</div>}
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${item.id}`} className="font-display font-bold text-white hover:text-brand-red transition-colors text-sm line-clamp-1">{item.name}</Link>
                  <p className="text-xs text-white/30 mt-0.5 capitalize">{item.variant}</p>
                  <div className="mt-3 flex items-center justify-between flex-wrap gap-2">
                    <span className="font-display font-black text-white">{formatPrice(item.sale_price ?? item.price)}</span>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.id, item.variant, item.quantity - 1)} disabled={item.quantity <= 1} className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-white/50 hover:text-white disabled:opacity-30 transition-colors"><Minus size={12}/></button>
                      <span className="text-sm font-bold text-white w-6 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.variant, item.quantity + 1)} disabled={item.quantity >= item.stock} className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-white/50 hover:text-white disabled:opacity-30 transition-colors"><Plus size={12}/></button>
                      <button onClick={() => removeItem(item.id, item.variant)} className="w-7 h-7 rounded-lg flex items-center justify-center text-white/20 hover:text-red-400 hover:bg-red-400/10 transition-colors ml-1"><Trash2 size={12}/></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="glass-card p-6 h-fit sticky top-24">
            <h2 className="font-display font-bold text-white text-lg mb-5">Order Summary</h2>
            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm"><span className="text-white/50">Subtotal</span><span className="text-white">{formatPrice(subtotal)}</span></div>
              {getDiscountAmount() > 0 && <div className="flex justify-between text-sm text-green-400"><span>Discount ({discountPercentage}%)</span><span>-{formatPrice(getDiscountAmount())}</span></div>}
              <div className="flex justify-between text-sm"><span className="text-white/50">Shipping</span>{shipping === 0 ? <span className="text-green-400">Free 🎉</span> : <span className="text-white">{formatPrice(shipping)}</span>}</div>
              {subtotal < freeShippingThreshold && subtotal > 0 && <p className="text-xs text-white/25">Add {formatPrice(freeShippingThreshold - subtotal)} for free shipping</p>}
              <div className="border-t border-white/5 pt-3 flex justify-between font-display font-black text-lg"><span className="text-white">Total</span><span className="text-white">{formatPrice(getTotal() + shipping)}</span></div>
            </div>
            <Link href="/checkout" className="btn-red w-full flex items-center justify-center gap-2 py-4">
              Proceed to Checkout <ArrowRight size={16}/>
            </Link>
            <Link href="/shop" className="block text-center text-sm text-white/25 hover:text-white/50 mt-3 transition-colors">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
