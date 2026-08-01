'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCartStore } from '@/lib/store/cartStore'
import { useSettingsStore } from '@/lib/store/settingsStore'
import { createOrder } from '@/app/actions/checkout'
import { formatPrice } from '@/lib/utils'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { ShoppingBag, MapPin, User, Phone, CheckCircle } from 'lucide-react'

const schema = z.object({
  customer_name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'Valid phone number required'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  notes: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export default function CheckoutPage() {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const { items, getTotal, getSubtotal, getDiscountAmount, couponCode, clearCart } = useCartStore()
  const { getShippingCost } = useSettingsStore()
  const subtotal = getSubtotal()
  const shipping = getShippingCost(subtotal)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  if (items.length === 0 && !success) {
    return (
      <div className="min-h-screen bg-brand-black flex flex-col items-center justify-center text-center py-24">
        <div className="text-6xl mb-4 opacity-20">🛒</div>
        <h1 className="heading-md text-white mb-3">Nothing to checkout</h1>
        <a href="/shop" className="btn-red px-8 py-4 mt-2">Shop Now</a>
      </div>
    )
  }

  if (success) {
    return (
      <div className="min-h-screen bg-brand-black flex flex-col items-center justify-center text-center py-24">
        <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mb-6">
          <CheckCircle size={40} className="text-green-400" />
        </div>
        <h1 className="heading-md text-white mb-3">Order Placed! 🎉</h1>
        <p className="text-white/40 mb-8 max-w-sm">Your stickers are on their way. We'll send you an update soon.</p>
        <a href="/shop" className="btn-red px-8 py-4">Keep Shopping</a>
      </div>
    )
  }

  const onSubmit = async (data: FormData) => {
    setSubmitting(true)
    try {
      await createOrder({
        ...data,
        total: getTotal() + shipping,
        coupon_code: couponCode,
        discount_amount: getDiscountAmount(),
        items: items.map((item) => ({
          product_id: item.id,
          quantity: item.quantity,
          price: item.sale_price ?? item.price,
          variant: item.variant,
        })),
      })
      clearCart()
      setSuccess(true)
    } catch {
      toast.error('Failed to place order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-brand-black py-12 md:py-16">
      <div className="container-store">
        <h1 className="heading-md text-white mb-10">Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-2 space-y-5">
            <div className="glass-card p-6">
              <h2 className="font-display font-bold text-white mb-5 flex items-center gap-2"><User size={16} className="text-brand-red"/>Delivery Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Full Name</label>
                  <input {...register('customer_name')} placeholder="Your name" className="input-base" />
                  {errors.customer_name && <p className="text-xs text-red-400 mt-1">{errors.customer_name.message}</p>}
                </div>
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Phone</label>
                  <input {...register('phone')} placeholder="+20 10 0000 0000" className="input-base" />
                  {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone.message}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Address</label>
                  <input {...register('address')} placeholder="Street, building, apartment" className="input-base" />
                  {errors.address && <p className="text-xs text-red-400 mt-1">{errors.address.message}</p>}
                </div>
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">City</label>
                  <input {...register('city')} placeholder="Cairo" className="input-base" />
                  {errors.city && <p className="text-xs text-red-400 mt-1">{errors.city.message}</p>}
                </div>
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider mb-1.5 block">Notes (Optional)</label>
                  <input {...register('notes')} placeholder="Any special instructions" className="input-base" />
                </div>
              </div>
            </div>

            <button type="submit" disabled={submitting} className="btn-red w-full py-4 text-base">
              {submitting ? 'Placing Order...' : `Place Order — ${formatPrice(getTotal() + shipping)}`}
            </button>
          </form>

          {/* Summary */}
          <div className="glass-card p-6 h-fit">
            <h2 className="font-display font-bold text-white mb-5 flex items-center gap-2"><ShoppingBag size={16} className="text-brand-red"/>Your Order</h2>
            <div className="space-y-3 mb-5">
              {items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-white/50 truncate max-w-[160px]">{item.name} × {item.quantity}</span>
                  <span className="text-white shrink-0">{formatPrice((item.sale_price ?? item.price) * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/5 pt-4 space-y-2">
              <div className="flex justify-between text-sm"><span className="text-white/50">Subtotal</span><span className="text-white">{formatPrice(subtotal)}</span></div>
              {getDiscountAmount() > 0 && <div className="flex justify-between text-sm text-green-400"><span>Discount</span><span>-{formatPrice(getDiscountAmount())}</span></div>}
              <div className="flex justify-between text-sm"><span className="text-white/50">Shipping</span>{shipping === 0 ? <span className="text-green-400">Free</span> : <span className="text-white">{formatPrice(shipping)}</span>}</div>
              <div className="flex justify-between font-display font-black text-lg pt-2 border-t border-white/5"><span className="text-white">Total</span><span className="text-white">{formatPrice(getTotal() + shipping)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
