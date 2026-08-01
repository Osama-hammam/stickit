'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { X, Plus, Minus, ShoppingBag, Trash2, Tag, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/lib/store/cartStore'
import { useSettingsStore } from '@/lib/store/settingsStore'
import { createClient } from '@/lib/supabase/client'
import { formatPrice } from '@/lib/utils'
import { toast } from 'sonner'

export default function CartDrawer() {
  const [open, setOpen]                   = useState(false)
  const [couponInput, setCouponInput]     = useState('')
  const [applyingCoupon, setApplyingCoupon] = useState(false)

  const {
    items,
    removeItem,
    updateQuantity,
    getSubtotal,
    getTotal,
    getDiscountAmount,
    couponCode,
    discountPercentage,
    applyCoupon,
    removeCoupon,
  } = useCartStore()

  const { getShippingCost, freeShippingThreshold } = useSettingsStore()

  useEffect(() => {
    const toggle = () => setOpen((prev) => !prev)
    window.addEventListener('toggleCart', toggle)
    return () => window.removeEventListener('toggleCart', toggle)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return
    setApplyingCoupon(true)
    try {
      const supabase = createClient()
      const { data } = await supabase
        .from('coupons')
        .select('*')
        .eq('code', couponInput.trim().toUpperCase())
        .eq('active', true)
        .single()

      if (!data) {
        toast.error('Invalid or expired coupon code')
        return
      }
      applyCoupon(data.code, data.discount_percentage)
      toast.success(`🎉 ${data.discount_percentage}% off applied!`)
      setCouponInput('')
    } catch {
      toast.error('Failed to apply coupon')
    } finally {
      setApplyingCoupon(false)
    }
  }

  const shipping = getShippingCost(getSubtotal())
  const subtotal = getSubtotal()

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm animate-fade-in"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-[#111111] z-50 flex flex-col border-l border-white/5 transition-transform duration-400 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-red/10 flex items-center justify-center">
              <ShoppingBag size={16} className="text-brand-red" />
            </div>
            <span className="font-display text-lg font-bold text-white">Your Cart</span>
            {items.length > 0 && (
              <span className="text-xs text-white/30 font-medium">{items.length} item{items.length !== 1 ? 's' : ''}</span>
            )}
          </div>
          <button
            id="cart-close"
            onClick={() => setOpen(false)}
            className="w-8 h-8 rounded-lg glass-card flex items-center justify-center text-white/50 hover:text-white transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Free shipping progress */}
        {items.length > 0 && subtotal < freeShippingThreshold && (
          <div className="px-6 py-3 border-b border-white/5 bg-white/[0.02]">
            <div className="flex justify-between text-xs text-white/50 mb-1.5">
              <span>Add {formatPrice(freeShippingThreshold - subtotal)} for free shipping</span>
              <span>{Math.round((subtotal / freeShippingThreshold) * 100)}%</span>
            </div>
            <div className="h-1 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-brand-red to-brand-orange rounded-full transition-all duration-500"
                style={{ width: `${Math.min((subtotal / freeShippingThreshold) * 100, 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-5 text-center">
              <div className="text-7xl opacity-20 select-none">🏷️</div>
              <div>
                <p className="font-display text-xl font-bold text-white mb-1">Cart is empty</p>
                <p className="text-sm text-white/30">Find something you love</p>
              </div>
              <Link
                href="/shop"
                onClick={() => setOpen(false)}
                className="btn-red mt-2 text-sm px-6 py-3"
              >
                Browse Stickers
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {items.map((item, idx) => (
                <div key={`${item.id}-${item.variant}-${idx}`} className="flex gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="relative w-16 h-16 rounded-lg bg-brand-card overflow-hidden shrink-0">
                    {item.image ? (
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-2xl opacity-40">🏷️</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/product/${item.id}`}
                      onClick={() => setOpen(false)}
                      className="font-display font-bold text-sm text-white hover:text-brand-red transition-colors line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-white/30 mt-0.5 capitalize">{item.variant}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-display font-black text-sm text-white">
                        {formatPrice(item.sale_price ?? item.price)}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateQuantity(item.id, item.variant, item.quantity - 1)}
                          className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-30"
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={11} />
                        </button>
                        <span className="text-xs font-bold text-white w-5 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.variant, item.quantity + 1)}
                          className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-30"
                          disabled={item.quantity >= item.stock}
                        >
                          <Plus size={11} />
                        </button>
                        <button
                          onClick={() => removeItem(item.id, item.variant)}
                          className="w-6 h-6 rounded-md flex items-center justify-center text-white/20 hover:text-red-400 hover:bg-red-400/10 transition-colors ml-1"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-white/5 px-6 py-5 space-y-4">
            {/* Coupon */}
            <div>
              {couponCode ? (
                <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-brand-red/10 border border-brand-red/20">
                  <div className="flex items-center gap-2 text-sm">
                    <Tag size={13} className="text-brand-red" />
                    <span className="font-bold text-white">{couponCode}</span>
                    <span className="text-brand-red">({discountPercentage}% off)</span>
                  </div>
                  <button onClick={removeCoupon} className="text-white/30 hover:text-white transition-colors">
                    <X size={13} />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon code"
                    className="flex-1 px-3 py-2 text-sm bg-white/5 border border-white/8 text-white placeholder-white/20 rounded-lg focus:outline-none focus:border-brand-red transition-colors"
                    onKeyDown={(e) => e.key === 'Enter' && handleApplyCoupon()}
                  />
                  <button
                    onClick={handleApplyCoupon}
                    disabled={applyingCoupon}
                    className="px-4 py-2 bg-brand-red text-white text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-brand-red-dark transition-colors disabled:opacity-50"
                  >
                    Apply
                  </button>
                </div>
              )}
            </div>

            {/* Totals */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-white/50">
                <span>Subtotal</span>
                <span className="text-white">{formatPrice(subtotal)}</span>
              </div>
              {getDiscountAmount() > 0 && (
                <div className="flex justify-between text-sm text-green-400">
                  <span>Discount</span>
                  <span>-{formatPrice(getDiscountAmount())}</span>
                </div>
              )}
              <div className="flex justify-between text-sm text-white/50">
                <span>Shipping</span>
                {shipping === 0 ? (
                  <span className="text-green-400">Free 🎉</span>
                ) : (
                  <span className="text-white">{formatPrice(shipping)}</span>
                )}
              </div>
              <div className="flex justify-between font-display font-black text-lg pt-3 border-t border-white/5">
                <span className="text-white">Total</span>
                <span className="text-white">{formatPrice(getTotal() + shipping)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              onClick={() => setOpen(false)}
              className="btn-red w-full text-center flex items-center justify-center gap-2 text-base py-4"
            >
              Checkout
              <ArrowRight size={16} />
            </Link>
            <button
              onClick={() => setOpen(false)}
              className="w-full text-center text-sm text-white/25 hover:text-white/50 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  )
}
